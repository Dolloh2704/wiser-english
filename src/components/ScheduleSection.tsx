"use client";

import { useState } from "react";
import {
  CalendarDays,
  Clock,
  Gift,
  Laptop,
  MapPin,
  Sparkles,
  ArrowRight,
  Users,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { selectCourseAndScroll } from "@/lib/registration";

type ClassFormat = "offline" | "online";

type ScheduleItem = {
  id: string;
  courseName: string;
  classCode: string;
  format: ClassFormat;
  location: string;
  schedule: string;
  startDate: string;
  slotsLeft: number;
};

const UPCOMING_CLASSES: ScheduleItem[] = [
  {
    id: "yk-off-1",
    courseName: "Anh Văn Chuyên Ngành Y Khoa (Y - RHM - Dược)",
    classCode: "YK-CT01",
    format: "offline",
    location: "Cơ sở KDC 91B, Ninh Kiều, Cần Thơ",
    schedule: "19:30 - 21:00 (Thứ 3, 5, CN)",
    startDate: "Khai giảng hằng tháng",
    slotsLeft: 3,
  },
  {
    id: "yk-on-1",
    courseName: "Anh Văn Chuyên Ngành Y Khoa (Y - RHM - Dược)",
    classCode: "YK-ON02",
    format: "online",
    location: "Online tương tác trực tiếp qua Zoom",
    schedule: "19:30 - 21:00 (Thứ 2, 4, 6)",
    startDate: "Khai giảng hằng tháng",
    slotsLeft: 4,
  },
  {
    id: "vstep-off-1",
    courseName: "Luyện Thi Chứng Chỉ B1 - B2 VSTEP Cấp Tốc",
    classCode: "VS-CT01",
    format: "offline",
    location: "Cơ sở KDC 91B, Ninh Kiều, Cần Thơ",
    schedule: "18:00 - 19:30 (Thứ 2, 4, 6)",
    startDate: "Nhận ghi danh đợt mới",
    slotsLeft: 3,
  },
  {
    id: "toeic-on-1",
    courseName: "Luyện Thi TOEIC 4 Kỹ Năng Thực Chiến",
    classCode: "TO-ON01",
    format: "online",
    location: "Online tương tác trực tiếp qua Zoom",
    schedule: "19:30 - 21:00 (Thứ 3, 5, 7)",
    startDate: "Nhận ghi danh đợt mới",
    slotsLeft: 5,
  },
  {
    id: "gt-off-1",
    courseName: "Tiếng Anh Giao Tiếp Ứng Dụng",
    classCode: "GT-CT01",
    format: "offline",
    location: "Cơ sở KDC 91B, Ninh Kiều, Cần Thơ",
    schedule: "18:00 - 19:30 (Thứ 3, 5, CN)",
    startDate: "Nhận ghi danh đợt mới",
    slotsLeft: 4,
  },
];

export default function ScheduleSection() {
  const [formatFilter, setFormatFilter] = useState<"all" | ClassFormat>("all");

  const classes =
    formatFilter === "all"
      ? UPCOMING_CLASSES
      : UPCOMING_CLASSES.filter((item) => item.format === formatFilter);

  const handleHoldSlot = (item: ScheduleItem) => {
    selectCourseAndScroll({
      course: item.courseName,
      classInfo: `${item.classCode} · ${
        item.format === "offline" ? "Trực tiếp KDC 91B" : "Online Zoom"
      } · ${item.schedule}`,
      source: "schedule",
    });
  };

  return (
    <section id="lich-khai-giang" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Banner ưu đãi sớm */}
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-navy via-navy-light to-medical-dark p-7 text-white shadow-2xl shadow-navy/20 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-medical/30 blur-3xl"
          />

          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1 text-xs font-extrabold tracking-wide text-navy uppercase">
                <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                Ưu đãi đăng ký sớm
              </span>
              <h2 className="mt-4 text-2xl leading-snug font-extrabold sm:text-3xl">
                Tặng Voucher giảm ngay{" "}
                <span className="text-accent">500.000đ</span> cho 3 học viên
                đăng ký sớm nhất qua Website/Fanpage
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
                Áp dụng cho cả lớp học trực tiếp tại {SITE.address} và lớp học
                Online qua Zoom.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                selectCourseAndScroll({
                  course: "Nhận Voucher giảm 500.000đ đăng ký sớm",
                  source: "promo-banner",
                })
              }
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-accent px-7 py-4 text-sm font-extrabold text-navy shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 hover:bg-white sm:text-base"
            >
              <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
              Nhận Voucher ngay
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Tiêu đề & bộ lọc hình thức học */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-medical-light px-4 py-1.5 text-xs font-bold tracking-wider text-medical-dark uppercase sm:text-sm">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              Lịch khai giảng
            </span>
            <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Các Lớp Sắp Khai Giảng
            </h3>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Linh hoạt học trực tiếp tại cơ sở KDC 91B, Cần Thơ hoặc học Online
              qua Zoom cùng giảng viên.
            </p>
          </div>

          <div
            role="group"
            aria-label="Lọc theo hình thức học"
            className="flex flex-wrap gap-2"
          >
            {[
              { id: "all", label: "Tất cả lớp" },
              { id: "offline", label: "Trực tiếp KDC 91B" },
              { id: "online", label: "Online qua Zoom" },
            ].map((tab) => {
              const active = formatFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    setFormatFilter(tab.id as "all" | ClassFormat)
                  }
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    active
                      ? "bg-navy text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-medical-light hover:text-medical-dark"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bảng lịch khai giảng trên Desktop */}
        <div className="mt-8 hidden overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold tracking-wider text-slate-500 uppercase">
                <th className="px-6 py-4">Khóa học &amp; Mã lớp</th>
                <th className="px-6 py-4">Hình thức / Địa điểm</th>
                <th className="px-6 py-4">Lịch học</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4 text-right">Đăng ký</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {classes.map((item) => (
                <tr
                  key={item.id}
                  className="transition-colors hover:bg-medical-light/25"
                >
                  <td className="px-6 py-5">
                    <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-600">
                      {item.classCode}
                    </span>
                    <div className="mt-1 font-heading font-bold text-navy">
                      {item.courseName}
                    </div>
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                        item.format === "offline"
                          ? "bg-medical-light text-medical-dark"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.format === "offline" ? (
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {item.format === "offline" ? "Offline" : "Online Zoom"}
                    </span>
                    <div className="mt-1.5 text-xs text-slate-600">
                      {item.location}
                    </div>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1.5 font-semibold text-navy">
                      <Clock
                        className="h-4 w-4 shrink-0 text-medical"
                        aria-hidden="true"
                      />
                      {item.schedule}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      {item.startDate}
                    </div>
                  </td>

                  <td className="px-6 py-5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      Còn {item.slotsLeft} suất ưu đãi
                    </span>
                  </td>

                  <td className="px-6 py-5 text-right">
                    <button
                      type="button"
                      onClick={() => handleHoldSlot(item)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-xs font-extrabold text-navy shadow-sm transition-all hover:-translate-y-0.5 hover:bg-accent-dark hover:text-white"
                    >
                      Giữ suất ưu đãi
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Thẻ lịch khai giảng trên Mobile & Tablet */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:hidden">
          {classes.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-600">
                  {item.classCode}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                    item.format === "offline"
                      ? "bg-medical-light text-medical-dark"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {item.format === "offline" ? (
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {item.format === "offline" ? "Offline" : "Online Zoom"}
                </span>
              </div>

              <h4 className="mt-3 font-heading text-base font-bold text-navy">
                {item.courseName}
              </h4>

              <dl className="mt-3 space-y-2 text-xs text-slate-600 sm:text-sm">
                <div className="flex items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-medical"
                    aria-hidden="true"
                  />
                  <span>{item.location}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-medical"
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-navy">
                    {item.schedule}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CalendarDays
                    className="h-4 w-4 shrink-0 text-medical"
                    aria-hidden="true"
                  />
                  <span>{item.startDate}</span>
                </div>
              </dl>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  Còn {item.slotsLeft} suất
                </span>
                <button
                  type="button"
                  onClick={() => handleHoldSlot(item)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-extrabold text-navy shadow-sm transition-colors hover:bg-accent-dark hover:text-white"
                >
                  Giữ suất ưu đãi
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
