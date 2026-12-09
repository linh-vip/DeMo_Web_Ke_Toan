import { SITE_CONFIG } from '../../data/siteConfig';
import './FloatingZalo.css';

export default function FloatingZalo() {
  return (
    <a
      href={SITE_CONFIG.zaloUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="zalo-float"
      aria-label="Chat Zalo tư vấn ngay với MK"
    >
      <span className="zalo-tooltip">Chat Zalo tư vấn ngay</span>
      <span className="zalo-btn-circle" aria-hidden="true">
        <span className="zalo-text-badge">Zalo</span>
      </span>
    </a>
  );
}
