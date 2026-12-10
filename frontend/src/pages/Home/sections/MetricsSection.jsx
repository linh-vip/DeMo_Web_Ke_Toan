import { useEffect, useRef, useState } from 'react';
import { METRICS_DATA } from '../../../data/metricsData';

function MetricCounter({ target, suffix }) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window));

  const [displayValue, setDisplayValue] = useState(
    prefersReducedMotion || target === 0 ? target : 0
  );
  const elRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion || target === 0) {
      return undefined;
    }

    let frameId = null;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const durationMs = 1400;
          const startTime = performance.now();

          const step = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.round(eased * target));

            if (progress < 1) {
              frameId = requestAnimationFrame(step);
            } else {
              setDisplayValue(target);
            }
          };

          frameId = requestAnimationFrame(step);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );

    if (elRef.current) {
      observer.observe(elRef.current);
    }

    return () => {
      observer.disconnect();
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [target]);

  return (
    <span ref={elRef}>
      {displayValue}
      {suffix}
    </span>
  );
}

export default function MetricsSection() {
  return (
    <section
      className="relative z-[2] -mt-[39px] max-[620px]:-mt-[22px]"
      id="nang-luc"
      aria-label="Chỉ số uy tín và năng lực"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-52px))] max-[900px]:w-[min(calc(100%-42px),720px)] max-[620px]:w-[calc(100%-36px)]">
        <div className="grid grid-cols-4 overflow-hidden rounded-md border border-border-subtle bg-bg-paper shadow-lg max-[900px]:grid-cols-2 max-[620px]:grid-cols-1">
          {METRICS_DATA.map((metric, index) => (
            <div
              key={metric.id}
              className={`reveal relative min-h-[150px] px-5 pt-6 pb-5 text-center max-[620px]:min-h-[120px] max-[620px]:px-4 max-[620px]:py-5 ${
                index > 0
                  ? "before:absolute before:top-[25px] before:bottom-[25px] before:left-0 before:w-px before:bg-border-subtle before:content-[''] max-[620px]:border-t max-[620px]:border-border-subtle max-[620px]:before:hidden"
                  : ''
              } ${index === 2 ? 'max-[900px]:before:hidden' : ''} ${
                index >= 2
                  ? 'max-[900px]:border-t max-[900px]:border-border-subtle'
                  : ''
              }`}
            >
              <div className="font-heading text-4xl font-extrabold leading-[1.1] tracking-[-0.015em] tabular-nums text-brand-primary dark:text-brand-lime max-[620px]:text-3xl">
                <MetricCounter target={metric.target} suffix={metric.suffix} />
              </div>
              <div className="mt-2 text-sm font-bold leading-[1.4] text-text-primary">
                {metric.label}
              </div>
              <p className="mx-auto mt-1.5 mb-0 max-w-[220px] text-xs leading-[1.6] text-text-muted">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
