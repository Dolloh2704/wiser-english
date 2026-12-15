import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardCheck,
  HeartHandshake,
  Users,
  GraduationCap,
  ShieldCheck,
  Stethoscope,
  MessagesSquare,
} from "lucide-react";
import { REGISTER_HREF } from "@/lib/site";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1400&q=80";

const STATS = [
  {
    icon: HeartHandshake,
    value: "100% Học viên hài lòng",
    label: "Phản hồi tích cực sau khóa học",
    color: "bg-accent text-navy",
  },
  {
    icon: Users,
    value: "Lớp học sĩ số nhỏ",
    label: "Kèm sát từng học viên",
    color: "bg-medical text-white",
  },
  {
    icon: GraduationCap,
    value: "Giảng viên chuyên môn cao",
    label: "Am hiểu Y khoa & sư phạm",
    color: "bg-navy text-white",
  },
] as const;

const AUDIENCES = ["Sinh viên Y", "Răng Hàm Mặt", "Dược", "Nhân viên y tế"];

export default function Hero() {
  return (
    <section
      id="trang-chu"
      className="relative overflow-hidden bg-linear-to-b from-medical-light/70 via-white to-white"
    >
      {/* Họa tiết nền */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(2,132,199,0.12)_1px,transparent_0)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-medical/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-40 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-12 pb-20 sm:px-6 md:pt-16 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:pt-20 lg:pb-28">
        {/* Nội dung bên trái */}
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-medical/20 bg-white px-3.5 py-1.5 text-left text-xs font-semibold text-medical-dark shadow-sm sm:px-4 sm:text-center sm:text-sm">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            Trung tâm Anh ngữ Y Khoa uy tín hàng đầu Cần Thơ
          </span>

          <h1 className="mt-6 text-3xl leading-tight font-extrabold tracking-tight text-navy sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
            Làm Chủ{" "}
            <span className="relative whitespace-nowrap text-medical">
              Tiếng Anh
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1.5 left-0 h-2.5 w-full text-accent"
              >
                <path
                  d="M2 9C50 3 150 3 198 9"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>{" "}
            Chuyên Ngành Y Khoa &amp;{" "}
            <span className="text-medical">Chứng Chỉ B1/B2 VSTEP</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
            Đào tạo chuyên sâu cho sinh viên Y, Răng Hàm Mặt, Dược và nhân viên
            y tế. Phương pháp thực chiến bám sát bệnh án lâm sàng và chuẩn đầu
            ra quốc tế.
          </p>

          <ul className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
            {AUDIENCES.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200"
              >
                <Stethoscope
                  className="h-3.5 w-3.5 text-medical"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href="/test-trinh-do"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-medical px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-medical/30 transition-all hover:-translate-y-0.5 hover:bg-medical-dark hover:shadow-xl hover:shadow-medical/40 sm:px-7 sm:py-4 sm:text-base"
            >
              <ClipboardCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              Làm bài Test trình độ miễn phí
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={REGISTER_HREF}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-medical bg-white px-5 py-3.5 text-sm font-bold text-medical transition-all hover:-translate-y-0.5 hover:bg-medical-light sm:px-7 sm:py-4 sm:text-base"
            >
              <MessagesSquare className="h-5 w-5 shrink-0" aria-hidden="true" />
              Nhận tư vấn lộ trình
            </Link>
          </div>
        </div>

        {/* Khối ảnh minh họa bên phải */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rotate-3 rounded-[2rem] bg-linear-to-br from-medical to-accent opacity-20 sm:-inset-4"
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-4 border-white shadow-2xl shadow-navy/20 lg:aspect-[5/4]">
            <Image
              src={HERO_IMAGE}
              alt="Giảng viên và học viên y khoa thảo luận ca lâm sàng trong lớp học hiện đại"
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 50vw, (min-width: 640px) 576px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-navy/50 via-transparent to-transparent" />
          </div>

          {/* 3 thẻ số liệu uy tín */}
          <ul className="relative z-10 mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:absolute lg:-bottom-10 lg:left-1/2 lg:mt-0 lg:w-[110%] lg:-translate-x-1/2">
            {STATS.map((stat, i) => (
              <li
                key={stat.label}
                style={{ animationDelay: `${i * 0.6}s` }}
                className="animate-float-slow flex items-center gap-3 rounded-2xl border border-slate-100 bg-white/95 p-3.5 shadow-xl shadow-navy/10 backdrop-blur"
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <stat.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-heading text-sm leading-tight font-extrabold text-navy">
                    {stat.value}
                  </span>
                  <span className="block text-xs leading-snug text-slate-500">
                    {stat.label}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
