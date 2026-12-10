import { SITE_CONFIG } from '../../data/siteConfig';

export default function FloatingZalo() {
  return (
    <a
      href={SITE_CONFIG.zaloUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-[22px] right-[22px] z-40 flex items-center gap-[10px] max-[620px]:bottom-[14px] max-[620px]:right-[14px]"
      aria-label="Chat Zalo tư vấn ngay với MK"
    >
      <span className="translate-x-[6px] rounded-sm border border-border-subtle bg-bg-paper px-3 py-2 text-xs font-bold leading-[1.4] text-text-primary opacity-0 shadow-md transition-[opacity,transform] duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 max-[620px]:hidden">
        Chat Zalo tư vấn ngay
      </span>
      <span
        className="grid h-[50px] w-[50px] place-items-center rounded-full border-[3px] border-text-inverse/92 bg-brand-zalo shadow-[0_8px_22px_rgba(0,75,173,0.3)] transition-transform duration-200 ease-out group-hover:-translate-y-[3px] group-hover:scale-[1.04] max-[620px]:h-[46px] max-[620px]:w-[46px]"
        aria-hidden="true"
      >
        <span className="font-heading text-xs font-extrabold leading-none tracking-[-0.04em] text-text-inverse">
          Zalo
        </span>
      </span>
    </a>
  );
}
