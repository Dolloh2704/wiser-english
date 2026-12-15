"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Plus, Save, Trash2 } from "lucide-react";
import type { Course } from "@/lib/courses";
import type {
  ClassFormat,
  ClassStatus,
  ScheduleItem,
} from "@/lib/storage";

const CLASS_STATUS_OPTIONS: ClassStatus[] = [
  "Đang tuyển sinh",
  "Sắp đầy",
  "Đã đủ học viên",
];

type AdminCoursesTabProps = {
  courses: Course[];
  schedules: ScheduleItem[];
  onUpdateCourse: (
    id: string,
    patch: Partial<Pick<Course, "price" | "schedule" | "duration" | "promo">>,
  ) => void;
  onAddSchedule: (item: Omit<ScheduleItem, "id">) => void;
  onUpdateSchedule: (
    id: string,
    patch: Partial<Omit<ScheduleItem, "id">>,
  ) => void;
  onDeleteSchedule: (id: string) => void;
};

export default function AdminCoursesTab({
  courses,
  schedules,
  onUpdateCourse,
  onAddSchedule,
  onUpdateSchedule,
  onDeleteSchedule,
}: AdminCoursesTabProps) {
  const [courseDrafts, setCourseDrafts] = useState<
    Record<string, { price: string; schedule: string; promo: string }>
  >({});
  const [savedCourseId, setSavedCourseId] = useState<string | null>(null);

  // Form thêm lịch khai giảng mới
  const [newCourseName, setNewCourseName] = useState(
    courses[0]?.title ?? "Anh Văn Chuyên Ngành Y Khoa (Y - RHM - Dược)",
  );
  const [newClassCode, setNewClassCode] = useState("");
  const [newFormat, setNewFormat] = useState<ClassFormat>("offline");
  const [newSchedule, setNewSchedule] = useState(
    "19:30 - 21:00 (Thứ 2, 4, 6)",
  );
  const [newStartDate, setNewStartDate] = useState("15/01/2027");
  const [newSlotsLeft, setNewSlotsLeft] = useState(5);
  const [addedNotice, setAddedNotice] = useState(false);

  const getDraft = (course: Course) =>
    courseDrafts[course.id] ?? {
      price: course.price,
      schedule: course.schedule,
      promo: course.promo ?? "",
    };

  const updateDraft = (
    course: Course,
    field: "price" | "schedule" | "promo",
    value: string,
  ) => {
    const base = getDraft(course);
    setCourseDrafts((prev) => ({
      ...prev,
      [course.id]: { ...base, [field]: value },
    }));
    if (savedCourseId === course.id) setSavedCourseId(null);
  };

  const handleSaveCourse = (course: Course) => {
    const draft = getDraft(course);
    onUpdateCourse(course.id, {
      price: draft.price.trim() || course.price,
      schedule: draft.schedule.trim() || course.schedule,
      promo: draft.promo.trim() || undefined,
    });
    setSavedCourseId(course.id);
  };

  const handleCreateSchedule = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code =
      newClassCode.trim().toUpperCase() ||
      `WE-${Math.floor(100 + Math.random() * 900)}`;

    onAddSchedule({
      courseName: newCourseName,
      classCode: code,
      format: newFormat,
      location:
        newFormat === "offline"
          ? "Cơ sở KDC 91B, Ninh Kiều, Cần Thơ"
          : "Online tương tác trực tiếp qua Zoom",
      schedule: newSchedule.trim() || "19:30 - 21:00",
      startDate: newStartDate.trim() || "Nhận ghi danh đợt mới",
      slotsLeft: Math.max(0, Number(newSlotsLeft) || 0),
      status: newSlotsLeft <= 3 ? "Sắp đầy" : "Đang tuyển sinh",
    });

    setNewClassCode("");
    setAddedNotice(true);
    window.setTimeout(() => setAddedNotice(false), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Phần 1: Chỉnh sửa học phí & lịch học các khóa */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="font-heading text-base font-extrabold text-navy">
            Quản lý Học phí &amp; Thông tin Khóa học
          </h2>
          <p className="text-xs text-slate-500">
            Mọi thay đổi sau khi bấm Lưu sẽ cập nhật ngay trên Trang chủ và
            trang /khoa-hoc.
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {courses.map((course) => {
            const draft = getDraft(course);
            const isSaved = savedCourseId === course.id;

            return (
              <div
                key={course.id}
                className="grid gap-4 p-6 lg:grid-cols-12 lg:items-end"
              >
                <div className="lg:col-span-4">
                  <span className="inline-block rounded-md bg-medical-light px-2.5 py-0.5 text-[11px] font-bold text-medical-dark">
                    {course.categoryLabel}
                  </span>
                  <h3 className="mt-1.5 font-heading text-sm font-extrabold text-navy">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Thời lượng: {course.duration}
                  </p>
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-xs font-bold text-slate-600">
                    Học phí hiển thị
                  </label>
                  <input
                    type="text"
                    value={draft.price}
                    onChange={(e) =>
                      updateDraft(course, "price", e.target.value)
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold text-medical outline-none focus:border-medical"
                  />
                </div>

                <div className="lg:col-span-4">
                  <label className="block text-xs font-bold text-slate-600">
                    Lịch học mặc định
                  </label>
                  <input
                    type="text"
                    value={draft.schedule}
                    onChange={(e) =>
                      updateDraft(course, "schedule", e.target.value)
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-navy outline-none focus:border-medical"
                  />
                </div>

                <div className="flex items-center gap-2 lg:col-span-2 lg:justify-end">
                  <button
                    type="button"
                    onClick={() => handleSaveCourse(course)}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-medical-dark lg:w-auto"
                  >
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    Lưu
                  </button>
                  {isSaved && (
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-emerald-600"
                      aria-label="Đã lưu"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Phần 2: Thêm lịch khai giảng mới */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-heading text-base font-extrabold text-navy">
          Thêm Lớp Khai Giảng Mới
        </h2>
        <p className="text-xs text-slate-500">
          Lớp mới sẽ xuất hiện ngay trên trang /lich-khai-giang để học viên giữ
          suất ưu đãi.
        </p>

        <form
          onSubmit={handleCreateSchedule}
          className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-6"
        >
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-600">
              Tên khóa học
            </label>
            <select
              value={newCourseName}
              onChange={(e) => setNewCourseName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-navy outline-none focus:border-medical"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.title}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600">
              Mã lớp
            </label>
            <input
              type="text"
              value={newClassCode}
              onChange={(e) => setNewClassCode(e.target.value)}
              placeholder="VD: YK-CT03"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-navy outline-none focus:border-medical"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600">
              Hình thức
            </label>
            <select
              value={newFormat}
              onChange={(e) => setNewFormat(e.target.value as ClassFormat)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-navy outline-none focus:border-medical"
            >
              <option value="offline">Trực tiếp KDC 91B</option>
              <option value="online">Online qua Zoom</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600">
              Ngày khai giảng
            </label>
            <input
              type="text"
              value={newStartDate}
              onChange={(e) => setNewStartDate(e.target.value)}
              placeholder="VD: 20/01/2027"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-navy outline-none focus:border-medical"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600">
              Số suất còn
            </label>
            <input
              type="number"
              min={0}
              max={30}
              value={newSlotsLeft}
              onChange={(e) => setNewSlotsLeft(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-navy outline-none focus:border-medical"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-4">
            <label className="block text-xs font-bold text-slate-600">
              Lịch học cụ thể
            </label>
            <input
              type="text"
              value={newSchedule}
              onChange={(e) => setNewSchedule(e.target.value)}
              placeholder="VD: 19:30 - 21:00 (Thứ 2, 4, 6)"
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-navy outline-none focus:border-medical"
            />
          </div>

          <div className="flex items-end gap-3 sm:col-span-2">
            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-extrabold text-navy shadow-sm hover:bg-accent-dark hover:text-white"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Thêm lịch khai giảng
            </button>
          </div>
        </form>

        {addedNotice && (
          <p className="mt-3 flex items-center gap-1.5 text-xs font-bold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Đã thêm lớp khai giảng mới và đồng bộ lên trang /lich-khai-giang!
          </p>
        )}
      </div>

      {/* Phần 3: Bảng quản lý trạng thái các lớp đang mở */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="font-heading text-base font-extrabold text-navy">
            Danh sách Lớp Khai Giảng ({schedules.length})
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs font-bold text-slate-500 uppercase">
                <th className="px-6 py-3">Mã lớp &amp; Khóa học</th>
                <th className="px-6 py-3">Lịch học</th>
                <th className="px-6 py-3">Khai giảng</th>
                <th className="px-6 py-3">Trạng thái lớp</th>
                <th className="px-6 py-3 text-right">Xóa</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {schedules.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="px-6 py-4">
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-600">
                      {item.classCode}
                    </span>
                    <p className="mt-1 font-bold text-navy">
                      {item.courseName}
                    </p>
                    <p className="text-xs text-slate-500">{item.location}</p>
                  </td>
                  <td className="px-6 py-4 text-xs font-semibold text-navy">
                    {item.schedule}
                  </td>
                  <td className="px-6 py-4">
                    <input
                      type="text"
                      aria-label={`Ngày khai giảng lớp ${item.classCode}`}
                      value={item.startDate}
                      onChange={(e) =>
                        onUpdateSchedule(item.id, { startDate: e.target.value })
                      }
                      className="w-40 rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-navy outline-none focus:border-medical"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <select
                      aria-label={`Trạng thái lớp ${item.classCode}`}
                      value={item.status}
                      onChange={(e) =>
                        onUpdateSchedule(item.id, {
                          status: e.target.value as ClassStatus,
                        })
                      }
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-navy outline-none focus:border-medical"
                    >
                      {CLASS_STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onDeleteSchedule(item.id)}
                      aria-label={`Xóa lớp ${item.classCode}`}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
