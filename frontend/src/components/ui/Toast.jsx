export default function Toast({ isVisible, title, message, onClose }) {
  return (
    <div
      id="toastNotification"
      className={`fixed top-24 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-start gap-3 rounded-md border border-border-strong bg-bg-paper py-4 pr-[44px] pl-4 shadow-lg transition-[opacity,visibility,transform] duration-[250ms] ease-out ${
        isVisible
          ? 'visible pointer-events-auto translate-y-0 opacity-100'
          : 'invisible pointer-events-none -translate-y-3 opacity-0'
      }`}
      role="status"
      aria-live="polite"
    >
      {isVisible && (
        <>
          <div className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-full bg-bg-tint text-sm font-extrabold text-success">
            ✓
          </div>
          <div>
            <strong
              id="toastTitle"
              className="block text-sm font-bold leading-[1.4] text-brand-primary dark:text-brand-lime"
            >
              {title}
            </strong>
            <p
              id="toastMessage"
              className="mt-1 mb-0 text-sm leading-[1.55] text-text-secondary"
            >
              {message}
            </p>
          </div>
          <button
            type="button"
            className="absolute top-[10px] right-3 grid h-7 w-7 cursor-pointer place-items-center rounded-sm border-0 bg-transparent text-xl leading-none text-text-muted transition-colors duration-200 hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring"
            id="toastCloseBtn"
            aria-label="Đóng thông báo"
            onClick={onClose}
          >
            &times;
          </button>
        </>
      )}
    </div>
  );
}
