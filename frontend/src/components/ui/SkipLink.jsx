export default function SkipLink() {
  const handleClick = (event) => {
    event.preventDefault();
    const mainEl = document.getElementById('main');
    if (!mainEl) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    mainEl.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    mainEl.focus({ preventScroll: true });
  };

  return (
    <a
      href="#main"
      className="fixed top-3 left-3 z-[60] -translate-y-[160%] rounded-sm bg-brand-lime px-4 py-2.5 text-sm font-bold leading-[1.4] text-brand-deep transition-transform duration-200 ease-out focus:translate-y-0 focus-visible:translate-y-0"
      onClick={handleClick}
    >
      Bỏ qua điều hướng
    </a>
  );
}
