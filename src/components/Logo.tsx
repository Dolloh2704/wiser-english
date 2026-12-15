type LogoProps = {
  /** Dùng trên nền tối (footer) */
  inverted?: boolean;
  className?: string;
};

export default function Logo({ inverted = false, className = "" }: LogoProps) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      {/* Khung vuông bo góc "WE" xanh/vàng */}
      <span
        aria-hidden="true"
        className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-medical to-medical-dark shadow-md shadow-medical/30 ring-2 ring-accent"
      >
        <span className="absolute -right-3 -bottom-3 h-7 w-7 rotate-45 bg-accent" />
        <span className="relative font-heading text-lg font-extrabold tracking-tighter text-white">
          W<span className="text-accent-light">E</span>
        </span>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-base font-extrabold tracking-wide sm:text-lg ${
            inverted ? "text-white" : "text-navy"
          }`}
        >
          WISER <span className="text-medical">ENGLISH</span>
        </span>
        <span
          className={`mt-1 text-[11px] font-semibold tracking-wider uppercase sm:text-xs ${
            inverted ? "text-accent" : "text-accent-dark"
          }`}
        >
          Anh Văn Y Khoa
        </span>
      </span>
    </span>
  );
}
