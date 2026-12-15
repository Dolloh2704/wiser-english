import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Clock, User } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ArticleDownloadButton from "@/components/ArticleDownloadButton";
import { ARTICLES, getArticleBySlug } from "@/lib/articles";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Không tìm thấy bài viết" };
  }
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <>
      <PageHeader
        badge={article.tag}
        title={article.title}
        description={article.excerpt}
        breadcrumbLabel={article.tag}
        parentBreadcrumb={{ label: "Tài liệu", href: "/tai-lieu" }}
      />

      <article className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Thông tin bài viết */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6 text-sm text-slate-600">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5 font-semibold text-navy">
                <User className="h-4 w-4 text-medical" aria-hidden="true" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-medical" aria-hidden="true" />
                {article.readTime} · {article.publishedAt}
              </span>
            </div>

            <Link
              href="/tai-lieu"
              className="inline-flex items-center gap-1.5 font-bold text-medical hover:text-medical-dark"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Quay lại Góc tài liệu
            </Link>
          </div>

          {/* Ảnh minh họa */}
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-lg">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              preload
              sizes="(min-width: 896px) 896px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Tóm tắt điểm cốt lõi */}
          <div className="mt-10 rounded-3xl border border-medical/20 bg-medical-light/40 p-6 sm:p-8">
            <h2 className="font-heading text-lg font-extrabold text-navy">
              Điểm cốt lõi cần nắm trong tài liệu này
            </h2>
            <ul className="mt-4 space-y-3">
              {article.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 sm:text-base"
                >
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-medical"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Nội dung chính */}
          <div className="mt-10 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-heading text-xl font-extrabold text-navy sm:text-2xl">
                  {section.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-700">
                  {section.content}
                </p>
              </section>
            ))}
          </div>

          {/* Hộp CTA tải trọn bộ PDF */}
          <div className="mt-12 rounded-3xl bg-linear-to-r from-navy via-navy-light to-medical-dark p-7 text-white shadow-xl sm:p-9">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold tracking-wider text-accent uppercase">
                  Quà tặng học viên Wiser English
                </p>
                <h2 className="mt-2 font-heading text-xl font-extrabold sm:text-2xl">
                  Nhận trọn bộ {article.pdfName}
                </h2>
                <p className="mt-2 text-sm text-slate-200">
                  Để lại Zalo để đội ngũ Wiser English gửi bản PDF đầy đủ kèm bộ
                  bài tập thực hành hoàn toàn miễn phí.
                </p>
              </div>
              <ArticleDownloadButton
                pdfName={article.pdfName}
                className="shrink-0"
              />
            </div>
          </div>

          {/* Bài viết liên quan */}
          <div className="mt-14 border-t border-slate-200 pt-10">
            <h2 className="font-heading text-xl font-extrabold text-navy">
              Tài liệu liên quan khác
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/tai-lieu/${item.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-all hover:-translate-y-0.5 hover:border-medical/40 hover:bg-white hover:shadow-md"
                >
                  <span className="inline-block rounded-full bg-medical-light px-3 py-1 text-xs font-bold text-medical-dark">
                    {item.tag}
                  </span>
                  <h3 className="mt-3 font-heading text-base leading-snug font-bold text-navy group-hover:text-medical">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-500">{item.readTime}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
