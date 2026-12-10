import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import logoLight from '../../assets/images/logo-mk.png';
import { useAppContext } from '../../context/AppContext';

let cachedDarkLogoSrc = null;

export default function BrandLogo({ variant = 'header', onClick }) {
  const isFooter = variant === 'footer';
  const { theme } = useAppContext();
  const [darkLogoSrc, setDarkLogoSrc] = useState(cachedDarkLogoSrc);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (cachedDarkLogoSrc) {
      return undefined;
    }

    let isCancelled = false;
    const img = new Image();

    img.onload = () => {
      if (isCancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const width = img.naturalWidth || img.width;
      const height = img.naturalHeight || img.height;
      if (!width || !height) return;

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, width, height);
      const imageData = ctx.getImageData(0, 0, width, height);
      const { data } = imageData;

      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] === 0) continue;

        const r = data[i];
        const b = data[i + 2];
        const isWarmGold = r - b > 50 && r > 100;

        if (!isWarmGold) {
          data[i] = 220;
          data[i + 1] = 242;
          data[i + 2] = 230;
        }
      }

      ctx.putImageData(imageData, 0, 0);
      const dataUrl = canvas.toDataURL('image/png');
      cachedDarkLogoSrc = dataUrl;

      if (!isCancelled) {
        setDarkLogoSrc(dataUrl);
      }
    };

    img.src = logoLight;

    return () => {
      isCancelled = true;
    };
  }, []);

  const handleClick = (event) => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });

    onClick?.(event);
  };

  return (
    <Link
      to="/"
      onClick={handleClick}
      aria-label="MK Kế toán & Tư vấn Thuế - Về trang chủ"
      className={`inline-flex shrink-0 items-center transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
        isFooter
          ? 'rounded-md bg-bg-paper px-3 py-1.5 shadow-sm focus-visible:ring-focus-ring-inverse focus-visible:ring-offset-bg-footer dark:bg-transparent dark:p-0 dark:shadow-none'
          : 'rounded-sm focus-visible:ring-focus-ring dark:focus-visible:ring-offset-bg-cream'
      }`}
    >
      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />
      <img
        src={theme === 'dark' && darkLogoSrc ? darkLogoSrc : logoLight}
        alt="Logo MK Kế toán & Tư vấn Thuế"
        className={`w-auto object-contain ${
          isFooter ? 'h-14 sm:h-16' : 'h-12 sm:h-14 lg:h-[60px]'
        }`}
      />
    </Link>
  );
}
