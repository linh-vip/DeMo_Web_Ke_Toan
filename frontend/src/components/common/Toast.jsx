import './Toast.css';

export default function Toast({ isVisible, title, message, onClose }) {
  return (
    <div
      id="toastNotification"
      className={`toast${isVisible ? ' is-visible' : ''}`}
      role="status"
      aria-live="polite"
    >
      {isVisible && (
        <>
          <div className="toast-icon" aria-hidden="true">
            ✓
          </div>
          <div className="toast-body">
            <strong id="toastTitle">{title}</strong>
            <p id="toastMessage">{message}</p>
          </div>
          <button
            type="button"
            className="toast-close"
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
