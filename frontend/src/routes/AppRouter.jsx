import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AboutPage from '../pages/About/AboutPage';
import HomePage from '../pages/Home/HomePage';
import NotFoundPage from '../pages/NotFound/NotFoundPage';

function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const behavior = prefersReducedMotion ? 'auto' : 'smooth';

    const frameId = requestAnimationFrame(() => {
      if (hash && hash !== '#top') {
        const targetEl = document.getElementById(hash.slice(1));
        if (targetEl) {
          targetEl.scrollIntoView({ behavior });
          return;
        }
      }

      window.scrollTo({ top: 0, behavior });
    });

    return () => cancelAnimationFrame(frameId);
  }, [pathname, hash, key]);

  return null;
}

export default function AppRouter() {
  return (
    <HashRouter>
      <ScrollManager />
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="ve-chung-toi" element={<AboutPage />} />
          {/* Thêm các route trang con mới tại đây, ví dụ:
          <Route path="dich-vu" element={<ServicesPage />} />
          <Route path="tin-tuc" element={<NewsPage />} />
          */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
