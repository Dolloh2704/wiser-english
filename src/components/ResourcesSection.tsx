"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BookMarked,
  Clock,
  Download,
  ArrowRight,
  X,
  Check,
  FileDown,
  Eye,
} from "lucide-react";
import {
  ARTICLES,
  ARTICLE_CATEGORIES,
  type Article,
  type ArticleCategory,
} from "@/lib/articles";
import { selectCourseAndScroll } from "@/lib/registration";

export default function ResourcesSection() {
  const [activeCategory, setActiveCategory] = useState<
    "all" | ArticleCategory
  >("all");
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  const filteredArticles =
    activeCategory === "all"
      ? ARTICLES
      : ARTICLES.filter((article) => article.category === activeCategory);

  useEffect(() => {
    if (!activeArticle) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArticle(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeArticle]);

  const handleDownloadPdf = (article: Article) => {
    setActiveArticle(null);
    selectCourseAndScroll({
      course: "Nhận tài liệu Y khoa / VSTEP miễn phí",
      note: `Đăng ký tải trọn bộ: ${article.pdfName}`,
      source: "blog-pdf",
    });
  };

  return (
    <section id="tai-lieu" className="bg-slate-50/80 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bộ lọc chuyên mục */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 text-sm font-bold text-navy">
            <BookMarked className="h-4.5 w-4.5 text-medical" aria-hidden="true" />
            <span>Chọn chuyên mục tài liệu ({filteredArticles.length} bài)</span>
          </div>

          <div
            role="group"
            aria-label="Lọc tài liệu theo chuyên mục"
            className="flex flex-wrap justify-center gap-2"
          >
            {ARTICLE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    isActive
                      ? "bg-medical-dark text-white shadow-sm"
                      : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-medical-light/60 hover:text-medical-dark"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Danh sách thẻ bài viết chuẩn SEO */}
        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-medical/40 hover:shadow-xl hover:shadow-navy/10"
            >
              <Link
                href={`/tai-lieu/${article.slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-100"
              >
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-medical-dark shadow-sm backdrop-blur">
                  {article.tag}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Clock
                    className="h-3.5 w-3.5 text-medical"
                    aria-hidden="true"
                  />
                  {article.readTime} · {article.publishedAt}
                </div>

                <h2 className="mt-3 font-heading text-lg leading-snug font-bold text-navy transition-colors group-hover:text-medical">
                  <Link href={`/tai-lieu/${article.slug}`}>
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {article.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/tai-lieu/${article.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-bold text-medical transition-colors hover:text-accent-dark"
                    >
                      Đọc chi tiết
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-slate-500 transition-colors hover:text-navy"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      Xem nhanh
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDownloadPdf(article)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-accent-light px-3 py-1.5 text-xs font-bold text-accent-dark transition-colors hover:bg-accent hover:text-navy"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    PDF miễn phí
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal xem nhanh bài viết & tải PDF */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setActiveArticle(null)}
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
          />

          <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="relative h-48 w-full shrink-0 sm:h-56">
              <Image
                src={activeArticle.image}
                alt={activeArticle.imageAlt}
                fill
                sizes="(min-width: 640px) 672px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/40 to-transparent" />

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Đóng bài viết"
                className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-navy/60 text-white backdrop-blur transition-colors hover:bg-navy"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="absolute inset-x-6 bottom-5 text-white">
                <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-navy">
                  {activeArticle.tag}
                </span>
                <h3
                  id="article-modal-title"
                  className="mt-2 font-heading text-lg leading-snug font-extrabold sm:text-xl"
                >
                  {activeArticle.title}
                </h3>
              </div>
            </div>

            <div className="overflow-y-auto px-6 py-6 sm:px-7">
              <div className="rounded-2xl border border-medical/20 bg-medical-light/40 p-5">
                <h4 className="text-xs font-extrabold tracking-wider text-medical-dark uppercase sm:text-sm">
                  Điểm cốt lõi cần nắm
                </h4>
                <ul className="mt-3 space-y-2">
                  {activeArticle.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-medical"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-5">
                {activeArticle.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h4 className="font-heading text-base font-bold text-navy">
                      {sec.heading}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      {sec.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <Link
                href={`/tai-lieu/${activeArticle.slug}`}
                onClick={() => setActiveArticle(null)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Mở trang bài viết đầy đủ
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => handleDownloadPdf(activeArticle)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-extrabold text-navy shadow-md shadow-accent/30 transition-colors hover:bg-accent-dark hover:text-white"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                Tải trọn bộ PDF miễn phí
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
