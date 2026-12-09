import './SkipLink.css';

export default function SkipLink() {
  const handleClick = () => {
    const mainEl = document.getElementById('main');
    if (mainEl) {
      mainEl.focus();
    }
  };

  return (
    <a href="#main" className="skip-link" onClick={handleClick}>
      Bỏ qua điều hướng
    </a>
  );
}
