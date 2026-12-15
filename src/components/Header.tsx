"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Phone, CalendarCheck } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS, REGISTER_HREF, SITE } from "@/lib/site";
import { NAVIGATE_EVENT } from "@/lib/registration";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActivePath = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Lắng nghe sự kiện điều hướng nội bộ từ các nút đăng ký ở trang con
  useEffect(() => {
    const onNavigate = (event: Event) => {
      const href = (event as CustomEvent<string>).detail;
      if (href) router.push(href);
    };
    window.addEventListener(NAVIGATE_EVENT, onNavigate);
    return () => window.removeEventListener(NAVIGATE_EVENT, onNavigate);
  }, [router]);

  // Đổ bóng header khi cuộn trang
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Khóa cuộn nền & đóng menu bằng phím Esc khi mở menu mobile
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
          scrolled
            ? "border-slate-200 bg-white/90 shadow-lg shadow-slate-900/5 backdrop-blur-md"
            : "border-transparent bg-white"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label={SITE.fullName} onClick={close}>
            <Logo />
          </Link>

          {/* Menu desktop */}
          <nav aria-label="Điều hướng chính" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActivePath(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative rounded-lg px-3 py-2 text-[15px] transition-colors ${
                        active
                          ? "font-bold text-medical"
                          : "font-medium text-slate-700 hover:text-medical"
                      }`}
                    >
                      {link.label}
                      <span
                        className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full transition-transform duration-300 ${
                          active
                            ? "scale-x-100 bg-medical"
                            : "scale-x-0 bg-accent group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={REGISTER_HREF}
              className="hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-navy shadow-md shadow-accent/30 transition-all hover:-translate-y-0.5 hover:bg-accent-dark hover:text-white hover:shadow-lg sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Đăng ký học thử
            </Link>

            {/* Nút Hamburger */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Đóng menu" : "Mở menu"}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-navy transition-colors hover:border-medical hover:bg-medical-light hover:text-medical xl:hidden"
            >
              {open ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile tách khỏi header để không bị backdrop-blur khóa containing block của position: fixed */}
      <div
        aria-hidden={!open}
        className={`fixed inset-x-0 top-18 bottom-0 z-40 xl:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          onClick={close}
          className={`absolute inset-0 bg-navy/40 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <nav
          id="mobile-menu"
          aria-label="Điều hướng di động"
          className={`relative max-h-full overflow-y-auto border-t border-slate-100 bg-white px-4 pt-4 pb-6 shadow-xl transition-all duration-300 sm:px-6 ${
            open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
          }`}
        >
          <ul className="space-y-1">
            <li>
              <Link
                href="/"
                onClick={close}
                tabIndex={open ? 0 : -1}
                aria-current={pathname === "/" ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                  pathname === "/"
                    ? "bg-medical-light text-medical-dark"
                    : "text-slate-700 hover:bg-medical-light hover:text-medical"
                }`}
              >
                Trang chủ
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    pathname === "/" ? "bg-medical" : "bg-accent"
                  }`}
                />
              </Link>
            </li>
            {NAV_LINKS.map((link) => {
              const active = isActivePath(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={close}
                    tabIndex={open ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      active
                        ? "bg-medical-light text-medical-dark"
                        : "text-slate-700 hover:bg-medical-light hover:text-medical"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        active ? "bg-medical" : "bg-accent"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 grid gap-3 border-t border-slate-100 pt-5">
            <Link
              href={REGISTER_HREF}
              onClick={close}
              tabIndex={open ? 0 : -1}
              className="flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-base font-bold text-navy shadow-md shadow-accent/30"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              Đăng ký học thử
            </Link>
            <a
              href={`tel:${SITE.hotlineRaw}`}
              tabIndex={open ? 0 : -1}
              className="flex items-center justify-center gap-2 rounded-full border-2 border-medical px-5 py-3 text-base font-bold text-medical"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Hotline: {SITE.hotline}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
