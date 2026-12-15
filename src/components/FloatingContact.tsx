import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";

function MessengerIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.48 2 2 6.14 2 11.26c0 2.91 1.45 5.5 3.72 7.2V22l3.4-1.87c.9.25 1.87.39 2.88.39 5.52 0 10-4.14 10-9.26S17.52 2 12 2zm1.06 12.46-2.55-2.72-4.97 2.72 5.47-5.8 2.61 2.72 4.91-2.72-5.47 5.8z" />
    </svg>
  );
}

export default function FloatingContact() {
  return (
    <div
      aria-label="Liên hệ nhanh"
      className="fixed right-2.5 bottom-3 z-40 flex flex-col items-end gap-2 sm:right-5 sm:bottom-6 sm:gap-3"
    >
      {/* Messenger Fanpage */}
      <a
        href={SITE.fanpageUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn tin Messenger Fanpage Wiser English"
        className="group flex h-11 items-center rounded-full bg-linear-to-r from-[#0084FF] to-[#0066CC] p-2.5 text-white shadow-lg shadow-blue-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:h-13 sm:p-3.5"
      >
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold transition-all duration-300 group-hover:mr-2 group-hover:max-w-36 sm:inline">
          Messenger Fanpage
        </span>
        <MessengerIcon className="h-6 w-6 shrink-0" />
      </a>

      {/* Chat Zalo nhanh */}
      <a
        href={`https://zalo.me/${SITE.hotlineRaw}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat Zalo Wiser English (${SITE.hotline})`}
        className="group flex h-11 items-center rounded-full bg-[#0068FF] p-2.5 text-white shadow-lg shadow-[#0068FF]/35 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:h-13 sm:p-3.5"
      >
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold transition-all duration-300 group-hover:mr-2 group-hover:max-w-32 sm:inline">
          Chat Zalo ngay
        </span>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center font-heading text-xs font-black tracking-tight">
          Zalo
        </span>
      </a>

      {/* Gọi Hotline trực tiếp */}
      <a
        href={`tel:${SITE.hotlineRaw}`}
        aria-label={`Gọi Hotline ${SITE.hotline}`}
        className="group relative flex h-11 items-center rounded-full bg-accent p-2.5 text-navy shadow-lg shadow-accent/40 ring-2 ring-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-dark hover:text-white hover:shadow-xl sm:h-13 sm:p-3.5"
      >
        <span className="hidden max-w-0 overflow-hidden whitespace-nowrap font-heading text-sm font-extrabold transition-all duration-300 group-hover:mr-2.5 group-hover:max-w-36 sm:inline">
          {SITE.hotline}
        </span>
        <Phone className="h-5.5 w-5.5 shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
}
