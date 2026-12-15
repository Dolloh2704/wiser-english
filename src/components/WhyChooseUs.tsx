import {
  Stethoscope,
  FileText,
  Award,
  UserRoundCheck,
  Check,
} from "lucide-react";

const REASONS = [
  {
    icon: Stethoscope,
    title: "Giáo trình thực chiến lâm sàng",
    desc: "Học tiếng Anh qua tình huống thật trong bệnh viện, ghi nhớ nhanh và ứng dụng được ngay.",
    points: [
      "Từ vựng giải phẫu & thuật ngữ y khoa",
      "Đọc hiểu case study lâm sàng",
      "Điền và đọc medical form, bệnh án",
    ],
    accent: "from-medical to-sky-400",
    iconBg: "bg-medical-light text-medical",
  },
  {
    icon: FileText,
    title: "Hướng dẫn viết Abstract & Báo cáo khoa học",
    desc: "Đồng hành cùng nghiên cứu sinh và bác sĩ trẻ trên hành trình công bố khoa học.",
    points: [
      "Cấu trúc Abstract chuẩn quốc tế",
      "Văn phong học thuật y sinh",
      "Chỉnh sửa báo cáo, poster hội nghị",
    ],
    accent: "from-navy to-slate-600",
    iconBg: "bg-slate-100 text-navy",
  },
  {
    icon: Award,
    title: "Cam kết đầu ra B1/B2 VSTEP & TOEIC",
    desc: "Lộ trình tinh gọn, ôn trúng trọng tâm, giúp bạn đạt chuẩn đầu ra đúng hạn.",
    points: [
      "Lộ trình cá nhân hóa theo trình độ",
      "Luyện đề sát cấu trúc thi thật",
      "Chiến lược làm bài cho từng kỹ năng",
    ],
    accent: "from-accent to-amber-300",
    iconBg: "bg-accent-light text-accent-dark",
  },
  {
    icon: UserRoundCheck,
    title: "Hỗ trợ học tập 1-1 trên trường",
    desc: "Không còn lo lắng với học phần Anh văn chuyên ngành tại trường Y.",
    points: [
      "Giải đáp bài tập học phần",
      "Ôn tập trước kỳ thi giữa & cuối kỳ",
      "Theo sát tiến độ từng học viên",
    ],
    accent: "from-medical to-accent",
    iconBg: "bg-sky-50 text-medical-dark",
  },
] as const;

export default function WhyChooseUs() {
  return (
    <section id="ve-chung-toi" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-accent-light px-4 py-1.5 text-xs font-bold tracking-wider text-accent-dark uppercase sm:text-sm">
            Về chúng tôi
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Tại sao chọn <span className="text-medical">Wiser English</span>?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Chúng tôi hiểu áp lực của người học ngành Y. Vì vậy mỗi bài học tại
            Wiser English đều được thiết kế để bạn học đúng thứ mình cần, dùng
            được ngay trong học tập và công việc.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((item, i) => (
            <li
              key={item.title}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-2xl hover:shadow-medical/15"
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1.5 bg-linear-to-r ${item.accent}`}
              />
              <span
                aria-hidden="true"
                className="absolute top-5 right-6 font-heading text-5xl font-extrabold text-slate-100 transition-colors group-hover:text-medical-light"
              >
                0{i + 1}
              </span>

              <span
                className={`relative flex h-14 w-14 items-center justify-center rounded-2xl ${item.iconBg} transition-transform duration-300 group-hover:scale-110`}
              >
                <item.icon className="h-7 w-7" aria-hidden="true" />
              </span>

              <h3 className="relative mt-6 text-lg leading-snug font-bold text-navy">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {item.desc}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-medical text-white">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
