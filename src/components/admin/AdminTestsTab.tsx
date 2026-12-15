"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Eye,
  Headphones,
  BookOpen,
  PenLine,
  Save,
  Trash2,
  X,
  MessageCircle,
} from "lucide-react";
import type { ExamSubmission, SubmissionStatus } from "@/lib/storage";

const STATUS_OPTIONS: SubmissionStatus[] = [
  "Chờ chấm & tư vấn",
  "Đã gửi kết quả Zalo",
  "Đã đăng ký học",
];

function getStatusClass(status: SubmissionStatus): string {
  if (status === "Đã đăng ký học") return "bg-emerald-100 text-emerald-800";
  if (status === "Đã gửi kết quả Zalo")
    return "bg-medical-light text-medical-dark";
  return "bg-amber-100 text-amber-800";
}

type AdminTestsTabProps = {
  submissions: ExamSubmission[];
  onUpdate: (
    id: string,
    patch: { status: SubmissionStatus; teacherFeedback: string },
  ) => void;
  onDelete: (id: string) => void;
};

export default function AdminTestsTab({
  submissions,
  onUpdate,
  onDelete,
}: AdminTestsTabProps) {
  const [selected, setSelected] = useState<ExamSubmission | null>(null);
  const [feedback, setFeedback] = useState("");
  const [status, setStatus] = useState<SubmissionStatus>("Chờ chấm & tư vấn");
  const [savedNotice, setSavedNotice] = useState(false);

  const openModal = (item: ExamSubmission) => {
    setSelected(item);
    setFeedback(item.teacherFeedback);
    setStatus(item.status);
    setSavedNotice(false);
  };

  const handleSave = () => {
    if (!selected) return;
    onUpdate(selected.id, { status, teacherFeedback: feedback.trim() });
    setSavedNotice(true);
    setSelected((prev) =>
      prev ? { ...prev, status, teacherFeedback: feedback.trim() } : null,
    );
  };

  return (
    <div className="space-y-5">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="font-heading text-base font-extrabold text-navy">
            Kết quả Phòng thi thử &amp; Chấm bài Writing ({submissions.length})
          </h2>
          <p className="text-xs text-slate-500">
            Bấm “Xem chi tiết &amp; Chấm bài” để đọc bài viết tự luận, ghi nhận
            xét và cập nhật trạng thái gửi Zalo.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs font-bold text-slate-500 uppercase">
                <th className="px-6 py-3">Thí sinh</th>
                <th className="px-6 py-3">Đề thi</th>
                <th className="px-6 py-3">Điểm Nghe / Đọc</th>
                <th className="px-6 py-3">Writing</th>
                <th className="px-6 py-3">Trạng thái</th>
                <th className="px-6 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {submissions.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="px-6 py-4">
                    <p className="font-bold text-navy">{item.fullName}</p>
                    <p className="text-xs text-slate-500">{item.phone}</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {item.majorGoal}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-navy">{item.testTitle}</p>
                    <p className="text-xs text-medical-dark">
                      {item.levelLabel}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-heading font-extrabold text-navy">
                      {item.totalScore}/{item.totalQuestions}
                    </span>
                    <p className="text-xs text-slate-500">
                      Nghe {item.listeningScore}/{item.listeningTotal} · Đọc{" "}
                      {item.readingScore}/{item.readingTotal}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                      {item.writingWordCount} từ
                    </span>
                    {item.teacherFeedback && (
                      <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                        Đã có nhận xét
                      </p>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold ${getStatusClass(item.status)}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openModal(item)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-medical px-3.5 py-1.5 text-xs font-bold text-white hover:bg-medical-dark"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Xem chi tiết &amp; Chấm bài
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        aria-label={`Xóa bài thi của ${item.fullName}`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal xem chi tiết & chấm bài Writing */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="grade-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setSelected(null)}
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
          />

          <div className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 bg-navy px-6 py-5 text-white">
              <div>
                <h3
                  id="grade-modal-title"
                  className="font-heading text-lg font-extrabold"
                >
                  Chấm bài &amp; Tư vấn: {selected.fullName}
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  SĐT/Zalo: {selected.phone} · {selected.majorGoal}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Đóng cửa sổ chấm bài"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-5 overflow-y-auto p-6">
              {/* Điểm Nghe & Đọc */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-slate-50 p-3.5 ring-1 ring-slate-200">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                    <Headphones className="h-3.5 w-3.5 text-medical" />
                    Điểm Nghe
                  </span>
                  <p className="mt-1 font-heading text-xl font-extrabold text-navy">
                    {selected.listeningScore}/{selected.listeningTotal}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3.5 ring-1 ring-slate-200">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                    <BookOpen className="h-3.5 w-3.5 text-medical" />
                    Điểm Đọc / Từ vựng
                  </span>
                  <p className="mt-1 font-heading text-xl font-extrabold text-navy">
                    {selected.readingScore}/{selected.readingTotal}
                  </p>
                </div>
                <div className="rounded-xl bg-medical-light/60 p-3.5 ring-1 ring-medical/20">
                  <span className="text-xs font-bold text-medical-dark">
                    Tổng trắc nghiệm
                  </span>
                  <p className="mt-1 font-heading text-xl font-extrabold text-medical-dark">
                    {selected.totalScore}/{selected.totalQuestions}
                  </p>
                </div>
              </div>

              {/* Nội dung bài Writing */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-navy uppercase">
                  <PenLine className="h-4 w-4 text-medical" />
                  Bài làm Writing ({selected.writingWordCount} từ) –{" "}
                  {selected.writingPromptTitle}
                </p>
                <p className="mt-2.5 rounded-xl bg-white p-4 text-sm leading-relaxed whitespace-pre-wrap text-slate-700 ring-1 ring-slate-200">
                  {selected.writingText || "(Thí sinh chưa nhập bài viết tự luận)"}
                </p>
              </div>

              {/* Form nhận xét của giảng viên & đổi trạng thái */}
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="teacher-feedback"
                    className="block text-sm font-bold text-navy"
                  >
                    Nhận xét của giảng viên
                  </label>
                  <textarea
                    id="teacher-feedback"
                    rows={4}
                    value={feedback}
                    onChange={(e) => {
                      setFeedback(e.target.value);
                      setSavedNotice(false);
                    }}
                    placeholder="Nhập điểm ước lượng, lỗi ngữ pháp/thuật ngữ cần sửa và gợi ý khóa học..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 p-3.5 text-sm text-navy outline-none focus:border-medical focus:ring-2 focus:ring-medical/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="submission-status"
                    className="block text-sm font-bold text-navy"
                  >
                    Trạng thái xử lý
                  </label>
                  <select
                    id="submission-status"
                    value={status}
                    onChange={(e) => {
                      setStatus(e.target.value as SubmissionStatus);
                      setSavedNotice(false);
                    }}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy outline-none focus:border-medical focus:ring-2 focus:ring-medical/20"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {savedNotice && (
                  <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Đã lưu nhận xét &amp; trạng thái thành công!
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-6 py-4">
              <a
                href={`https://zalo.me/${selected.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0068FF] px-4 py-2 text-xs font-bold text-white hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Mở Zalo thí sinh
              </a>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="cursor-pointer rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-5 py-2 text-xs font-extrabold text-navy shadow-sm hover:bg-accent-dark hover:text-white"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  Lưu kết quả chấm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
