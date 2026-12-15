import Link from "next/link";
import { MapPin, Phone, Mail, Globe, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS, SITE } from "@/lib/site";

/** lucide-react v1 không còn icon thương hiệu, dùng SVG riêng cho Facebook */
function FacebookIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      id="lien-he"
      className="relative mt-auto overflow-hidden bg-navy text-slate-300"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-medical via-accent to-medical"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-medical/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 sm:pb-12 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Thương hiệu */}
          <div className="lg:col-span-4">
            <Logo inverted />
            <p className="mt-5 font-heading text-lg font-bold text-white">
              {SITE.fullName}
            </p>
            <p className="mt-1 font-heading text-base font-semibold text-accent italic">
              “{SITE.slogan}”
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Đào tạo tiếng Anh chuyên ngành Y khoa và luyện thi chứng chỉ
              B1/B2 VSTEP, TOEIC cho sinh viên và nhân viên y tế khu vực Đồng
              bằng sông Cửu Long.
            </p>
            <a
              href={SITE.fanpageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex max-w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/5 py-2.5 pr-4 pl-2.5 text-sm transition-colors hover:border-medical hover:bg-medical/15"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1877F2] text-white">
                <FacebookIcon className="h-5 w-5" />
              </span>
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="text-xs text-slate-400">Fanpage</span>
                <span className="font-semibold text-white">
                  {SITE.fanpageName}
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Liên kết nhanh */}
          <div className="lg:col-span-3 lg:pl-8">
            <h2 className="text-sm font-bold tracking-wider text-white uppercase">
              Khám phá
            </h2>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  href="/"
                  className="group inline-flex items-center gap-2 text-sm transition-colors hover:text-accent"
                >
                  <span className="h-1 w-1 rounded-full bg-medical transition-all group-hover:w-3 group-hover:bg-accent" />
                  Trang chủ
                </Link>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm transition-colors hover:text-accent"
                  >
                    <span className="h-1 w-1 rounded-full bg-medical transition-all group-hover:w-3 group-hover:bg-accent" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Liên hệ */}
          <div className="md:col-span-2 lg:col-span-5">
            <h2 className="text-sm font-bold tracking-wider text-white uppercase">
              Thông tin liên hệ
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-medical/20 text-medical">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="leading-relaxed">
                  <span className="block font-semibold text-white">
                    {SITE.address}
                  </span>
                  <span className="text-slate-400">
                    Phục vụ học viên {SITE.serviceArea}
                  </span>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/20 text-accent">
                  <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="leading-relaxed">
                  <span className="block text-slate-400">Hotline / Zalo</span>
                  <a
                    href={`tel:${SITE.hotlineRaw}`}
                    className="font-heading text-lg font-bold text-white transition-colors hover:text-accent"
                  >
                    {SITE.hotline}
                  </a>
                  <a
                    href={`https://zalo.me/${SITE.hotlineRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-3 inline-flex items-center rounded-md bg-[#0068FF] px-2 py-0.5 text-xs font-bold text-white align-middle transition-opacity hover:opacity-85"
                  >
                    Chat Zalo
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-medical/20 text-medical">
                  <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="leading-relaxed">
                  <span className="block text-slate-400">Email</span>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-semibold break-all text-white transition-colors hover:text-accent"
                  >
                    {SITE.email}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2 pt-1 text-slate-400">
                <Globe className="h-4 w-4 text-accent" aria-hidden="true" />
                Học trực tiếp tại trung tâm & Online
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-slate-300 sm:flex-row">
          <p>
            © 2026 {SITE.fullName}. Bảo lưu mọi quyền.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/admin"
              className="text-slate-400 underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              Cổng quản trị (Admin)
            </Link>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <p className="font-semibold text-slate-200">
              Wiser <span className="text-accent">Everyday!</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
