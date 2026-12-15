import Link from "next/link";
import {
  ArrowRight,
  ClipboardCheck,
  Clock,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const TEST_HIGHLIGHTS = [
  "2 bộ đề riêng biệt: Chuyên ngành Y Khoa & B1/B2 VSTEP",
  "Chấm điểm ngay lập tức & giải thích chi tiết từng câu",
  "Gợi ý lộ trình học cá nhân hóa theo trình độ thực tế",
];

export default function PlacementTestBanner() {
  return (
    <section className="bg-white py-16 lg:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-r from-navy via-navy-light to-medical-dark p-8 text-white shadow-2xl shadow-navy/20 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-accent/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-medical/30 blur-3xl"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1 text-xs font-extrabold tracking-wide text-navy uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Mini Placement Test miễn phí
              </span>
              <h2 className="mt-4 font-heading text-2xl leading-snug font-extrabold sm:text-3xl lg:text-4xl">
                Chưa Biết Trình Độ Hiện Tại?{" "}
                <span className="text-accent">Test Ngay Trong 5 Phút!</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Làm bài kiểm tra nhanh 8 câu trắc nghiệm thực tế ngay trên
                website để biết chính xác điểm mạnh, lỗ hổng kiến thức và khóa
                học phù hợp nhất tại Wiser English.
              </p>

              <ul className="mt-5 grid gap-2.5 sm:grid-cols-3">
                {TEST_HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-200 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <Link
                href="/test-trinh-do"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-extrabold text-navy shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 hover:bg-white sm:w-auto sm:text-base"
              >
                <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                Làm bài Test miễn phí ngay
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Hoàn toàn miễn phí · Không cần tạo tài khoản
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
