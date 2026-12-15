import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import CoursesSection from "@/components/CoursesSection";
import { COURSES } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Khóa Học Anh Văn Y Khoa, VSTEP & TOEIC",
  description:
    "Danh sách khóa học chuyên sâu tại Wiser English Cần Thơ: Anh văn Chuyên ngành Y Khoa, Luyện thi B1/B2 VSTEP cấp tốc, TOEIC 4 kỹ năng và Giao tiếp ứng dụng.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        badge="Chương trình đào tạo"
        title="Khóa Học Chuyên Sâu Tại"
        highlight="Wiser English"
        description="Lộ trình thiết kế riêng cho sinh viên Y – Răng Hàm Mặt – Dược và nhân viên y tế. Bấm vào từng khóa để xem giáo trình chi tiết hoặc đăng ký nhận ưu đãi."
        breadcrumbLabel="Khóa học"
      />

      <CoursesSection />

      {/* Bảng so sánh lộ trình 4 khóa học */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-medical-light px-4 py-1.5 text-xs font-bold tracking-wider text-medical-dark uppercase">
              So sánh lộ trình
            </span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
              Chọn Nhanh Khóa Học Phù Hợp Mục Tiêu Của Bạn
            </h2>
          </div>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold tracking-wider text-slate-600 uppercase">
                  <th className="px-6 py-4">Khóa học</th>
                  <th className="px-6 py-4">Đối tượng chính</th>
                  <th className="px-6 py-4">Thời lượng</th>
                  <th className="px-6 py-4">Mục tiêu đầu ra</th>
                  <th className="px-6 py-4">Học phí / Ưu đãi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COURSES.map((course) => (
                  <tr
                    key={course.id}
                    className="transition-colors hover:bg-medical-light/20"
                  >
                    <td className="px-6 py-4 font-heading font-bold text-navy">
                      {course.shortTitle}
                      {course.badge && (
                        <span className="ml-2 inline-block rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-extrabold text-navy">
                          {course.badge}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {course.audience[0]}
                    </td>
                    <td className="px-6 py-4 font-semibold text-navy">
                      {course.duration}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      <span className="inline-flex items-start gap-1.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-medical"
                          aria-hidden="true"
                        />
                        <span>{course.outcome}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-heading font-extrabold text-medical">
                        {course.price}
                      </span>
                      {course.promo && (
                        <span className="mt-0.5 block text-xs font-semibold text-accent-dark">
                          {course.promo}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
