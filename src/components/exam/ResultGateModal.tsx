"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AlertCircle, LockOpen, ShieldCheck, X } from "lucide-react";

type ResultGateModalProps = {
  open: boolean;
  timeExpired: boolean;
  answeredCount: number;
  totalQuestions: number;
  writingWordCount: number;
  onClose: () => void;
  onUnlock: (info: {
    fullName: string;
    phone: string;
    majorGoal: string;
  }) => void;
};

const MAJOR_OPTIONS = [
  "SV Y đa khoa – Cần qua học phần AVCN",
  "SV Răng Hàm Mặt / Dược – Tiếng Anh chuyên ngành",
  "SV Y Dược – Thi chứng chỉ B1/B2 VSTEP tốt nghiệp",
  "Bác sĩ / Nhân viên y tế – Giao tiếp & Viết Abstract",
  "Luyện thi TOEIC 4 kỹ năng / Mục tiêu khác",
];

export default function ResultGateModal({
  open,
  timeExpired,
  answeredCount,
  totalQuestions,
  writingWordCount,
  onClose,
  onUnlock,
}: ResultGateModalProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [majorGoal, setMajorGoal] = useState(MAJOR_OPTIONS[0]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const digits = phone.replace(/\D/g, "");

    if (!trimmedName) {
      setError("Vui lòng nhập Họ và tên của bạn.");
      return;
    }
    if (digits.length < 9 || digits.length > 12) {
      setError("Số điện thoại / Zalo chưa hợp lệ (cần 9–11 chữ số).");
      return;
    }

    setError(null);
    onUnlock({
      fullName: trimmedName,
      phone: phone.trim(),
      majorGoal,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="result-gate-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={timeExpired ? undefined : onClose}
        className="absolute inset-0 bg-navy/65 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 bg-linear-to-r from-navy to-medical-dark px-6 py-5 text-white">
          <div>
            <span className="inline-block rounded-full bg-accent px-3 py-0.5 text-xs font-extrabold text-navy">
              {timeExpired ? "Hết thời gian làm bài" : "Hoàn tất bài thi"}
            </span>
            <h3
              id="result-gate-title"
              className="mt-2 font-heading text-lg font-extrabold sm:text-xl"
            >
              Nhập Thông Tin Để Mở Khóa Phiếu Kết Quả
            </h3>
            <p className="mt-1 text-xs text-slate-200 sm:text-sm">
              Bạn đã trả lời {answeredCount}/{totalQuestions} câu trắc nghiệm
              {writingWordCount > 0
                ? ` và viết ${writingWordCount} từ phần tự luận.`
                : "."}
            </p>
          </div>

          {!timeExpired && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Quay lại kiểm tra bài"
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700 sm:text-sm"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="gate-name"
              className="block text-sm font-bold text-navy"
            >
              Họ và tên <span className="text-rose-500">*</span>
            </label>
            <input
              id="gate-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="VD: Nguyễn Minh Anh"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20"
            />
          </div>

          <div>
            <label
              htmlFor="gate-phone"
              className="block text-sm font-bold text-navy"
            >
              Số điện thoại / Zalo <span className="text-rose-500">*</span>
            </label>
            <input
              id="gate-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="VD: 0766 800 xxx"
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20"
            />
          </div>

          <div>
            <label
              htmlFor="gate-major"
              className="block text-sm font-bold text-navy"
            >
              Chuyên ngành / Mục tiêu
            </label>
            <select
              id="gate-major"
              value={majorGoal}
              onChange={(e) => setMajorGoal(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20"
            >
              {MAJOR_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-extrabold text-navy shadow-md shadow-accent/30 transition-colors hover:bg-accent-dark hover:text-white"
          >
            <LockOpen className="h-4.5 w-4.5" aria-hidden="true" />
            Xem Phiếu Kết Quả &amp; Giải Thích Chi Tiết
          </button>

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-medical"
              aria-hidden="true"
            />
            Bài viết tự luận của bạn sẽ được giảng viên chấm &amp; gửi nhận xét
            miễn phí qua Zalo.
          </p>
        </form>
      </div>
    </div>
  );
}
