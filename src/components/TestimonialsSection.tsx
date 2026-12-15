import { Award, Quote, ShieldCheck, Star, Users } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Nguyễn Thảo Vy",
    role: "Sinh viên Y5 – ĐH Y Dược Cần Thơ",
    course: "Anh Văn Chuyên Ngành Y Khoa",
    quote:
      "Trước đây mình rất sợ đọc bệnh án tiếng Anh và các học phần Anh văn chuyên ngành. Sau 12 buổi tại Wiser English, mình nhớ gốc từ giải phẫu cực nhanh và tự tin thuyết trình case study trên lớp.",
  },
  {
    name: "Trần Minh Khang",
    role: "Sinh viên Dược năm cuối – Cần Thơ",
    course: "Luyện Thi B1 - B2 VSTEP Cấp Tốc",
    quote:
      "Lịch đi thực tập rất bận nhưng giảng viên sắp xếp lộ trình ôn trúng trọng tâm 4 kỹ năng. Mình thi đạt B2 VSTEP ngay lần đầu để kịp xét tốt nghiệp, còn được giảm 500.000đ khi học combo.",
  },
  {
    name: "BS. Lê Hoàng Phúc",
    role: "Bác sĩ trẻ – TP. Cần Thơ",
    course: "Viết Abstract & Giao Tiếp Y Khoa",
    quote:
      "Điểm mình ưng nhất là lớp sĩ số nhỏ nên được sửa bài viết Abstract rất kỹ. Giảng viên am hiểu thuật ngữ y sinh nên hướng dẫn sát thực tế bệnh viện và hội thảo khoa học.",
  },
] as const;

const COMMITMENTS = [
  {
    icon: ShieldCheck,
    title: "Cam kết đầu ra rõ ràng",
    desc: "Đồng hành sát sao đến khi học viên nắm chắc kiến thức chuyên ngành và đạt mục tiêu B1/B2 VSTEP, TOEIC.",
  },
  {
    icon: Users,
    title: "Lớp sĩ số nhỏ · Hỗ trợ 1-1",
    desc: "Sửa bài trực tiếp cho từng học viên, giải đáp bài tập học phần Anh văn chuyên ngành ngay trên trường.",
  },
  {
    icon: Award,
    title: "100% Giáo trình thực chiến",
    desc: "Bám sát bệnh án lâm sàng, tờ hướng dẫn thuốc, Abstract nghiên cứu và cấu trúc đề thi chuẩn Bộ GD&ĐT.",
  },
] as const;

export default function TestimonialsSection() {
  return (
    <section className="bg-slate-50/80 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-accent-light px-4 py-1.5 text-xs font-bold tracking-wider text-accent-dark uppercase sm:text-sm">
            Cảm nhận học viên &amp; Cam kết đầu ra
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Được Tin Chọn Bởi Sinh Viên Y – Dược &amp;{" "}
            <span className="text-medical">Nhân Viên Y Tế</span>
          </h2>
        </div>

        {/* 3 thẻ cảm nhận học viên */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="relative flex flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
            >
              <Quote
                className="h-8 w-8 text-medical-light"
                aria-hidden="true"
              />
              <div
                aria-label="Đánh giá 5 trên 5 sao"
                className="mt-3 flex items-center gap-1 text-accent"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                “{item.quote}”
              </p>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="font-heading text-base font-bold text-navy">
                  {item.name}
                </p>
                <p className="text-xs text-slate-500">{item.role}</p>
                <span className="mt-2 inline-block rounded-full bg-medical-light px-3 py-1 text-xs font-bold text-medical-dark">
                  {item.course}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* 3 cột cam kết đầu ra */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {COMMITMENTS.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-4 rounded-2xl border border-medical/15 bg-white p-6 shadow-sm"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-medical-light text-medical">
                <item.icon className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-base font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
