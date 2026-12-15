"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  Calendar,
  Check,
  Clock,
  Sparkles,
  Tag,
  Users,
  X,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import {
  COURSE_TABS,
  COURSES,
  type Course,
  type CourseCategory,
} from "@/lib/courses";
import { selectCourseAndScroll } from "@/lib/registration";
import { getManagedCourses, STORAGE_UPDATED_EVENT } from "@/lib/storage";

export default function CoursesSection() {
  const [courses, setCourses] = useState<Course[]>(COURSES);
  const [activeTab, setActiveTab] = useState<"all" | CourseCategory>("all");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  useEffect(() => {
    const sync = () => setCourses(getManagedCourses());
    const frameId = window.requestAnimationFrame(sync);
    window.addEventListener(STORAGE_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener(STORAGE_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const filteredCourses =
    activeTab === "all"
      ? courses
      : courses.filter((course) => course.category === activeTab);

  // Khóa cuộn nền & đóng modal bằng phím Esc
  useEffect(() => {
    if (!selectedCourse) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCourse(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedCourse]);

  const handleRegister = (
    courseTitle: string,
    source: "course-card" | "curriculum-modal",
  ) => {
    setSelectedCourse(null);
    selectCourseAndScroll({ course: courseTitle, source });
  };

  return (
    <section
      id="khoa-hoc"
      className="relative bg-slate-50/80 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tiêu đề mục */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-medical-light px-4 py-1.5 text-xs font-bold tracking-wider text-medical-dark uppercase sm:text-sm">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Chương trình đào tạo
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Khóa Học Nổi Bật Tại{" "}
            <span className="text-medical">Wiser English</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Lộ trình tinh gọn, thực chiến và bám sát nhu cầu thực tế của sinh
            viên Y – Dược, Răng Hàm Mặt và đội ngũ nhân viên y tế.
          </p>
        </div>

        {/* Thanh bộ lọc danh mục */}
        <div
          role="group"
          aria-label="Lọc khóa học theo danh mục"
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {COURSE_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-medical-dark text-white shadow-md shadow-medical/30"
                    : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-medical-light/60 hover:text-medical-dark"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Danh sách thẻ khóa học */}
        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {filteredCourses.map((course) => {
            const isBestSeller = Boolean(course.badge);
            return (
              <article
                key={course.id}
                className={`group relative flex flex-col overflow-hidden rounded-3xl bg-white p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                  isBestSeller
                    ? "border-2 border-medical shadow-xl shadow-medical/15"
                    : "border border-slate-200 shadow-sm hover:border-medical/40 hover:shadow-xl hover:shadow-navy/10"
                }`}
              >
                {/* Dải màu trên cùng */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1.5 ${
                    isBestSeller
                      ? "bg-linear-to-r from-medical via-accent to-medical"
                      : "bg-linear-to-r from-medical/70 to-sky-300"
                  }`}
                />

                {/* Hàng nhãn danh mục & Best Seller */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-lg bg-medical-light/80 px-3 py-1 text-xs font-bold text-medical-dark">
                    {course.categoryLabel}
                  </span>

                  {course.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3.5 py-1 text-xs font-extrabold text-navy shadow-sm">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {course.badge}
                    </span>
                  )}
                </div>

                {/* Tên & mô tả */}
                <h3 className="mt-4 text-xl leading-snug font-extrabold text-navy sm:text-2xl">
                  {course.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {course.summary}
                </p>

                {/* Thông số nhanh */}
                <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-medical"
                      aria-hidden="true"
                    />
                    <div className="text-xs sm:text-sm">
                      <span className="block text-slate-500">Thời lượng</span>
                      <span className="font-bold text-navy">
                        {course.duration}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Calendar
                      className="mt-0.5 h-4 w-4 shrink-0 text-medical"
                      aria-hidden="true"
                    />
                    <div className="text-xs sm:text-sm">
                      <span className="block text-slate-500">Lịch học</span>
                      <span className="font-bold text-navy">
                        {course.schedule}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Ưu đãi combo nếu có */}
                {course.promo && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-accent/40 bg-accent-light/70 px-3.5 py-2.5 text-xs font-semibold text-navy sm:text-sm">
                    <Tag
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark"
                      aria-hidden="true"
                    />
                    <span>{course.promo}</span>
                  </div>
                )}

                {/* Điểm nổi bật */}
                <ul className="mt-5 flex-1 space-y-2.5">
                  {course.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-medical-light text-medical">
                        <Check
                          className="h-3 w-3"
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Học phí & 2 nút hành động */}
                <div className="mt-7 border-t border-slate-100 pt-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-xs font-medium text-slate-500">
                      {course.priceNote ?? "Học phí"}
                    </span>
                    <span className="font-heading text-2xl font-extrabold text-medical">
                      {course.price}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCourse(course)}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-slate-200 bg-white px-4 py-3 text-sm font-bold text-navy transition-colors hover:border-medical hover:bg-medical-light/50 hover:text-medical-dark"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      Xem giáo trình chi tiết
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleRegister(course.title, "course-card")
                      }
                      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold transition-all hover:-translate-y-0.5 ${
                        isBestSeller
                          ? "bg-accent text-navy shadow-md shadow-accent/30 hover:bg-accent-dark hover:text-white"
                          : "bg-medical text-white shadow-md shadow-medical/25 hover:bg-medical-dark"
                      }`}
                    >
                      Đăng ký nhận ưu đãi
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Modal giáo trình chi tiết */}
      {selectedCourse && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="curriculum-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Lớp nền mờ */}
          <div
            onClick={() => setSelectedCourse(null)}
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
          />

          {/* Nội dung modal */}
          <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
            {/* Header modal */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 bg-linear-to-r from-navy to-navy-light px-6 py-5 text-white sm:px-7">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-accent-light">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  Giáo trình chi tiết · {selectedCourse.duration}
                </span>
                <h3
                  id="curriculum-modal-title"
                  className="mt-2.5 text-lg leading-snug font-extrabold sm:text-xl"
                >
                  {selectedCourse.title}
                </h3>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  Lịch học: {selectedCourse.schedule} · Học phí:{" "}
                  <strong className="text-accent">{selectedCourse.price}</strong>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                aria-label="Đóng cửa sổ giáo trình"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Thân modal có cuộn */}
            <div className="overflow-y-auto px-6 py-6 sm:px-7">
              {/* Lộ trình từng giai đoạn */}
              <h4 className="text-sm font-extrabold tracking-wider text-medical-dark uppercase">
                Lộ trình từng buổi học
              </h4>
              <ol className="mt-4 space-y-4">
                {selectedCourse.curriculum.map((phase) => (
                  <li
                    key={phase.sessions}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-lg bg-medical-dark px-2.5 py-1 text-xs font-bold text-white">
                        {phase.sessions}
                      </span>
                      <span className="font-heading text-sm font-bold text-navy sm:text-base">
                        {phase.title}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1.5">
                      {phase.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>

              {/* Đối tượng phù hợp */}
              <div className="mt-6 rounded-2xl border border-medical/20 bg-medical-light/40 p-5">
                <h4 className="flex items-center gap-2 text-sm font-extrabold tracking-wider text-navy uppercase">
                  <Users className="h-4 w-4 text-medical" aria-hidden="true" />
                  Đối tượng phù hợp
                </h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {selectedCourse.audience.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-medical"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-medical/15 pt-3 text-sm text-slate-700">
                  <strong className="text-navy">Kết quả đầu ra: </strong>
                  {selectedCourse.outcome}
                </p>
              </div>
            </div>

            {/* Footer modal */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4 sm:flex-row sm:items-center sm:justify-end sm:px-7">
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="cursor-pointer rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                Đóng lại
              </button>
              <button
                type="button"
                onClick={() =>
                  handleRegister(selectedCourse.title, "curriculum-modal")
                }
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-navy shadow-md shadow-accent/30 transition-colors hover:bg-accent-dark hover:text-white"
              >
                Đăng ký nhận ưu đãi khóa này
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
