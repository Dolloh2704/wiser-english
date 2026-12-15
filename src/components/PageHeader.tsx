import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

type PageHeaderProps = {
  badge: string;
  title: string;
  highlight?: string;
  description: string;
  breadcrumbLabel: string;
  parentBreadcrumb?: { label: string; href: string };
};

export default function PageHeader({
  badge,
  title,
  highlight,
  description,
  breadcrumbLabel,
  parentBreadcrumb,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-navy via-navy-light to-medical-dark py-14 text-white sm:py-18">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-medical/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Đường dẫn trang" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300 sm:text-sm">
            <li>
              <Link
                href="/"
                className="inline-flex items-center gap-1 transition-colors hover:text-accent"
              >
                <Home className="h-3.5 w-3.5" aria-hidden="true" />
                Trang chủ
              </Link>
            </li>
            {parentBreadcrumb && (
              <>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                </li>
                <li>
                  <Link
                    href={parentBreadcrumb.href}
                    className="transition-colors hover:text-accent"
                  >
                    {parentBreadcrumb.label}
                  </Link>
                </li>
              </>
            )}
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            </li>
            <li aria-current="page" className="font-semibold text-accent">
              {breadcrumbLabel}
            </li>
          </ol>
        </nav>

        <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold tracking-wider text-accent-light uppercase">
          {badge}
        </span>

        <h1 className="mt-3 max-w-4xl font-heading text-3xl leading-tight font-extrabold sm:text-4xl lg:text-5xl">
          {title}{" "}
          {highlight && <span className="text-accent">{highlight}</span>}
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base lg:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
