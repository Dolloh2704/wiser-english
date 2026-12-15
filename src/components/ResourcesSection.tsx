"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  BookMarked,
  Clock,
  Download,
  ArrowRight,
  X,
  Check,
  FileDown,
} from "lucide-react";
import { selectCourseAndScroll } from "@/lib/registration";

type Article = {
  id: string;
  tag: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  pdfName: string;
  keyTakeaways: string[];
  sections: { heading: string; content: string }[];
};

const ARTICLES: Article[] = [
  {
    id: "300-thuat-ngu-y-khoa",
    tag: "Thuật ngữ Y Khoa",
    readTime: "6 phút đọc",
    title:
      "Tổng hợp 300+ Thuật ngữ Tiếng Anh Chuyên ngành Y Khoa theo từng chuyên khoa (Nội - Ngoại - Sản - Nhi)",
    excerpt:
      "Hệ thống hóa từ vựng lâm sàng cốt lõi theo 4 chuyên khoa lớn kèm phiên âm và mẹo ghép gốc từ Latin – Hy Lạp giúp nhớ nhanh gấp 3 lần.",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Ống nghe y tế và máy tính học thuật ngữ tiếng Anh y khoa",
    pdfName: "PDF 300+ Thuật ngữ Y Khoa (Nội - Ngoại - Sản - Nhi)",
    keyTakeaways: [
      "Nội khoa (Internal Medicine): hypertension, arrhythmia, dyspnea, edema, gastritis...",
      "Ngoại khoa (Surgery): appendectomy, laparoscopy, suture, hemorrhage, anesthesia...",
      "Sản phụ khoa (OB/GYN): prenatal, cesarean section, eclampsia, placenta previa...",
      "Nhi khoa (Pediatrics): febrile seizure, immunization, jaundice, bronchiolitis...",
    ],
    sections: [
      {
        heading: "1. Quy tắc 3 thành phần giúp giải mã 80% thuật ngữ Y khoa",
        content:
          "Thay vì học vẹt từng từ rời rạc, hãy tách từ thành Tiền tố (Prefix – chỉ vị trí/mức độ như hyper-, brady-, dys-), Gốc từ (Root – chỉ cơ quan như cardi-, nephr-, hepat-) và Hậu tố (Suffix – chỉ bệnh lý/thủ thuật như -itis, -ectomy, -scopy).",
      },
      {
        heading: "2. Cách ôn thuật ngữ gắn liền với đi lâm sàng",
        content:
          "Mỗi ngày đi buồng chỉ cần chọn 5 triệu chứng hoặc chẩn đoán gặp trên bệnh án thật, tra cụm tiếng Anh tương ứng và đặt 1 câu giao tiếp ngắn. Sau 1 học kỳ bạn sẽ làm chủ trọn bộ 300+ thuật ngữ trọng tâm.",
      },
    ],
  },
  {
    id: "lo-trinh-vstep-4-tuan",
    tag: "Luyện thi VSTEP",
    readTime: "5 phút đọc",
    title:
      "Lộ trình ôn thi đậu B1 - B2 VSTEP trong 4 tuần dành cho sinh viên Y Dược bận đi lâm sàng",
    excerpt:
      "Chiến lược phân bổ 45 phút mỗi tối sau giờ trực viện để tối ưu điểm số 4 kỹ năng Nghe – Nói – Đọc – Viết và chốt chứng chỉ đúng hạn xét tốt nghiệp.",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Lớp học luyện thi chứng chỉ B1 B2 VSTEP",
    pdfName: "PDF Lộ trình & Bộ đề mẫu B1-B2 VSTEP 4 tuần",
    keyTakeaways: [
      "Tuần 1: Nắm cấu trúc đề & công thức viết thư (Task 1) + dàn ý bài luận (Task 2).",
      "Tuần 2: Luyện Speaking 3 phần theo khung trả lời chuẩn, dễ áp dụng mọi chủ đề.",
      "Tuần 3: Chiến lược Skimming – Scanning bài Đọc và bắt từ khóa bài Nghe.",
      "Tuần 4: Giải 4 đề Full Test bấm giờ chuẩn như thi thật trên máy tính.",
    ],
    sections: [
      {
        heading: "1. Tập trung vào 2 kỹ năng kéo điểm nhanh nhất: Viết & Nói",
        content:
          "Sinh viên Y Dược thường có tư duy logic tốt nhưng ít thời gian ôn. Việc nắm chắc bộ khung câu mở bài, phát triển ý và từ nối học thuật cho Writing & Speaking giúp bạn tăng 1.5–2.0 điểm chỉ sau 2 tuần.",
      },
      {
        heading: "2. Quản lý thời gian phòng thi hiệu quả",
        content:
          "VSTEP tính điểm trung bình cộng 4 kỹ năng (đạt B1 từ 4.0/10, B2 từ 6.0/10). Do đó đừng sa đà quá lâu vào một câu Reading khó; hãy giữ nhịp ổn định để hoàn thành trọn vẹn bài thi.",
      },
    ],
  },
  {
    id: "cau-truc-viet-abstract",
    tag: "Nghiên cứu khoa học",
    readTime: "7 phút đọc",
    title:
      "Cấu trúc viết Abstract báo cáo nghiên cứu khoa học bằng tiếng Anh chuẩn tạp chí quốc tế",
    excerpt:
      "Hướng dẫn từng bước viết phần Tóm tắt (Abstract) chuẩn IMRaD súc tích 200–300 từ, tránh các lỗi diễn đạt Việt – Anh thường gặp của bác sĩ trẻ.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Bác sĩ phân tích dữ liệu hình ảnh phục vụ báo cáo nghiên cứu y khoa",
    pdfName: "PDF Mẫu câu & Checklist viết Abstract chuẩn quốc tế",
    keyTakeaways: [
      "Background / Objective (1–2 câu): Nêu khoảng trống nghiên cứu và mục tiêu rõ ràng.",
      "Methods (2–3 câu): Thiết kế nghiên cứu, cỡ mẫu, thời gian, phương pháp phân tích.",
      "Results (3–4 câu): Số liệu chính kèm giá trị p-value / khoảng tin cậy 95% CI.",
      "Conclusions (1–2 câu): Khẳng định ý nghĩa lâm sàng, không suy diễn quá dữ liệu.",
    ],
    sections: [
      {
        heading: "1. Quy tắc dùng thì động từ chuẩn trong Abstract",
        content:
          "Dùng Hiện tại đơn cho kiến thức đã được công nhận (Background) và kết luận chung; dùng Quá khứ đơn khi mô tả quy trình đã thực hiện (Methods) và kết quả thu được (Results).",
      },
      {
        heading: "2. Checklist rà soát trước khi gửi bài",
        content:
          "Kiểm tra giới hạn số từ (thường 250 từ), viết đầy đủ cụm từ ở lần xuất hiện đầu tiên trước khi viết tắt, không trích dẫn tài liệu tham khảo trong Abstract và đảm bảo số liệu khớp hoàn toàn với phần toàn văn.",
      },
    ],
  },
];

export default function ResourcesSection() {
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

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
    <section
      id="tai-lieu"
      className="bg-slate-50/80 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tiêu đề mục */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-medical-light px-4 py-1.5 text-xs font-bold tracking-wider text-medical-dark uppercase sm:text-sm">
            <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
            Góc tài liệu &amp; Kiến thức Y khoa
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Tài Liệu Học Tập &amp;{" "}
            <span className="text-medical">Cẩm Nang Thực Chiến</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Tổng hợp bài viết chuyên sâu, mẹo học thuật ngữ Y khoa và lộ trình
            chinh phục VSTEP do đội ngũ giảng viên Wiser English biên soạn.
          </p>
        </div>

        {/* 3 thẻ bài viết chuẩn SEO */}
        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-medical/40 hover:shadow-xl hover:shadow-navy/10"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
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
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Clock className="h-3.5 w-3.5 text-medical" aria-hidden="true" />
                  {article.readTime}
                </div>

                <h3 className="mt-3 font-heading text-lg leading-snug font-bold text-navy transition-colors group-hover:text-medical">
                  {article.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {article.excerpt}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-medical transition-colors hover:text-accent-dark"
                  >
                    Đọc bài viết
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>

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

      {/* Modal đọc bài viết & tải PDF */}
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
            {/* Ảnh & tiêu đề modal */}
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

            {/* Nội dung tóm tắt kiến thức */}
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

            {/* Footer modal với nút Tải PDF */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="cursor-pointer rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Đóng lại
              </button>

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
