"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Sparkles,
  Tag,
} from "lucide-react";
import { COURSES, type Course } from "@/lib/courses";
import { selectCourseAndScroll } from "@/lib/registration";
import { getManagedCourses, STORAGE_UPDATED_EVENT } from "@/lib/storage";

export default function FeaturedCoursesSection() {
  const [courses, setCourses] = useState<Course[]>(COURSES);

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

  const featuredCourses = courses.slice(0, 3);
  return (
    <section className="bg-slate-50/80 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-medical-light px-4 py-1.5 text-xs font-bold tracking-wider text-medical-dark uppercase sm:text-sm">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Chương trình tiêu biểu
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Khóa Học Nổi Bật Tại{" "}
              <span className="text-medical">Wiser English</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              3 lộ trình được sinh viên Y – Răng Hàm Mặt – Dược và nhân viên y
              tế Cần Thơ lựa chọn nhiều nhất.
            </p>
          </div>

          <Link
            href="/khoa-hoc"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-medical bg-white px-6 py-3 text-sm font-bold text-medical transition-all hover:-translate-y-0.5 hover:bg-medical hover:text-white"
          >
            Xem tất cả khóa học
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {featuredCourses.map((course) => {
            const isBestSeller = Boolean(course.badge);
            return (
              <article
                key={course.id}
                className={`relative flex flex-col overflow-hidden rounded-3xl bg-white p-7 transition-all duration-300 hover:-translate-y-1 ${
                  isBestSeller
                    ? "border-2 border-medical shadow-xl shadow-medical/15"
                    : "border border-slate-200 shadow-sm hover:border-medical/40 hover:shadow-xl hover:shadow-navy/10"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1.5 ${
                    isBestSeller
                      ? "bg-linear-to-r from-medical via-accent to-medical"
                      : "bg-linear-to-r from-medical/70 to-sky-300"
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-lg bg-medical-light/80 px-3 py-1 text-xs font-bold text-medical-dark">
                    {course.categoryLabel}
                  </span>
                  {course.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-extrabold text-navy">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {course.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-heading text-xl leading-snug font-extrabold text-navy">
                  {course.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {course.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 rounded-2xl bg-slate-50 px-4 py-3 text-xs text-slate-600 ring-1 ring-slate-100">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-navy">
                    <Clock
                      className="h-3.5 w-3.5 text-medical"
                      aria-hidden="true"
                    />
                    {course.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar
                      className="h-3.5 w-3.5 text-medical"
                      aria-hidden="true"
                    />
                    {course.schedule}
                  </span>
                </div>

                {course.promo && (
                  <div className="mt-3.5 flex items-start gap-2 rounded-xl border border-accent/40 bg-accent-light/70 px-3 py-2 text-xs font-semibold text-navy">
                    <Tag
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-dark"
                      aria-hidden="true"
                    />
                    <span>{course.promo}</span>
                  </div>
                )}

                <ul className="mt-5 flex-1 space-y-2">
                  {course.highlights.slice(0, 3).map((item) => (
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

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-medium text-slate-500">
                      {course.priceNote ?? "Học phí"}
                    </span>
                    <span className="font-heading text-xl font-extrabold text-medical">
                      {course.price}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        selectCourseAndScroll({
                          course: course.title,
                          source: "course-card",
                        })
                      }
                      className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all hover:-translate-y-0.5 ${
                        isBestSeller
                          ? "bg-accent text-navy shadow-md shadow-accent/30 hover:bg-accent-dark hover:text-white"
                          : "bg-medical text-white shadow-md shadow-medical/20 hover:bg-medical-dark"
                      }`}
                    >
                      Đăng ký nhận ưu đãi
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <Link
                      href="/khoa-hoc"
                      className="inline-flex w-full items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 transition-colors hover:border-medical hover:text-medical-dark"
                    >
                      Xem giáo trình &amp; so sánh lộ trình
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
