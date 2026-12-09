export default function LogoMK({ className = '', rectFill = '#E6F7ED' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        width="36"
        height="36"
        rx="9"
        fill={rectFill}
        stroke="#86EFAC"
        strokeWidth="1.5"
      />
      <path
        d="M9 24V13L15 18L21 11L27 16V24"
        stroke="#16A34A"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 26.5H27"
        stroke="#0F3D2E"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
