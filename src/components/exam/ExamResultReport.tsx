"use client";

import { useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  Headphones,
  HelpCircle,
  PenLine,
  RotateCcw,
  XCircle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import type { LevelResult, TestSet } from "@/lib/placementTest";
import type { ExamSubmission } from "@/lib/storage";
import { selectCourseAndScroll } from "@/lib/registration";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

type ExamResultReportProps = {
  testSet: TestSet;
  submission: ExamSubmission;
  result: LevelResult;
  answers: Record<number, number>;
  onRestart: () => void;
};

export default function ExamResultReport({
  testSet,
  submission,
  result,
  answers,
  onRestart,
}: ExamResultReportProps) {
  const [openTranscripts, setOpenTranscripts] = useState<
    Record<number, boolean>
  >({});

  const toggleTranscript = (qId: number) => {
    setOpenTranscripts((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const listeningPct = Math.round(
    (submission.listeningScore / submission.listeningTotal) * 100,
  );
  const readingPct = Math.round(
    (submission.readingScore / submission.readingTotal) * 100,
  );

  const handleRequestRoadmap = () => {
    selectCourseAndScroll({
      course: result.recommendedCourse,
      note: `Phiếu điểm ${testSet.shortTitle}: Tổng ${submission.totalScore}/${submission.totalQuestions} (Nghe ${submission.listeningScore}/${submission.listeningTotal}, Đọc/Từ vựng ${submission.readingScore}/${submission.readingTotal}, Viết ${submission.writingWordCount} từ) – Trình độ: ${result.levelLabel}.`,
      source: "placement-test",
    });
  };

  return (
    <div className="space-y-8">
      {/* Đầu phiếu kết quả */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-navy/10">
        <div className="bg-linear-to-r from-navy via-navy-light to-medical-dark p-6 text-white sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold ${result.badgeColor}`}
              >
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Phiếu Kết Quả · {result.levelLabel}
              </span>

              <h2 className="mt-4 font-heading text-2xl font-extrabold sm:text-3xl">
                Chúc mừng {submission.fullName}! Điểm trắc nghiệm:{" "}
                <span className="text-accent">
                  {submission.totalScore}/{submission.totalQuestions}
                </span>
              </h2>

              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                {result.summary}
              </p>

              <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-2xl bg-white/10 px-4 py-2.5 text-xs sm:text-sm">
                <span className="text-slate-300">Khóa học đề xuất:</span>
                <strong className="text-accent">
                  {result.recommendedCourse}
                </strong>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-3">
              <button
                type="button"
                onClick={handleRequestRoadmap}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-extrabold text-navy shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                Nhận lộ trình &amp; điểm bài Viết qua Zalo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onRestart}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white/20 sm:text-sm"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Chọn bộ đề khác / Làm lại
              </button>
            </div>
          </div>
        </div>

        {/* Phân tích điểm từng kỹ năng */}
        <div className="grid gap-5 bg-slate-50/70 p-6 sm:grid-cols-3 sm:p-8">
          {/* Kỹ năng Nghe */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                <Headphones
                  className="h-4.5 w-4.5 text-medical"
                  aria-hidden="true"
                />
                Nghe (Listening)
              </span>
              <span className="font-heading text-lg font-extrabold text-medical">
                {submission.listeningScore}/{submission.listeningTotal}
              </span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                style={{ width: `${listeningPct}%` }}
                className="h-full rounded-full bg-medical"
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Đạt {listeningPct}% câu hỏi hội thoại thực tế
            </p>
          </div>

          {/* Kỹ năng Đọc & Từ vựng */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                <BookOpen
                  className="h-4.5 w-4.5 text-medical"
                  aria-hidden="true"
                />
                Đọc &amp; Từ vựng
              </span>
              <span className="font-heading text-lg font-extrabold text-medical">
                {submission.readingScore}/{submission.readingTotal}
              </span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                style={{ width: `${readingPct}%` }}
                className="h-full rounded-full bg-medical"
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Đạt {readingPct}% phần bệnh án / ngữ pháp
            </p>
          </div>

          {/* Kỹ năng Viết */}
          <div className="rounded-2xl border border-accent/40 bg-accent-light/40 p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                <PenLine
                  className="h-4.5 w-4.5 text-accent-dark"
                  aria-hidden="true"
                />
                Viết (Writing)
              </span>
              <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-extrabold text-navy">
                {submission.writingWordCount > 0 ? "Đã gửi chấm" : "Chưa viết"}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-700">
              {submission.writingWordCount > 0
                ? `Đã lưu bài viết (${submission.writingWordCount} từ). Giảng viên Wiser English sẽ chấm & phản hồi qua Zalo ${submission.phone}.`
                : "Bạn chưa nhập bài viết tự luận. Có thể làm lại để được giảng viên sửa bài miễn phí."}
            </p>
          </div>
        </div>
      </div>

      {/* Giải thích đáp án chi tiết + Transcript phần Nghe */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h3 className="flex items-center gap-2 font-heading text-lg font-extrabold text-navy sm:text-xl">
          <HelpCircle className="h-5 w-5 text-medical" aria-hidden="true" />
          Giải thích chi tiết 10 câu trắc nghiệm &amp; Transcript phần Nghe
        </h3>

        <ol className="mt-6 space-y-4">
          {testSet.questions.map((q, idx) => {
            const userAns = answers[q.id];
            const isCorrect = userAns === q.correctIndex;
            const showTranscript = Boolean(openTranscripts[q.id]);

            return (
              <li
                key={q.id}
                className={`rounded-2xl border p-4 sm:p-5 ${
                  isCorrect
                    ? "border-emerald-200 bg-emerald-50/50"
                    : "border-rose-200 bg-rose-50/40"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-md bg-white px-2.5 py-0.5 text-[11px] font-bold text-medical-dark ring-1 ring-slate-200">
                      {q.category}
                    </span>
                    <p className="mt-2 text-sm font-bold text-navy sm:text-base">
                      Câu {idx + 1}: {q.question}
                    </p>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                      isCorrect
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        Đúng
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {userAns === undefined ? "Bỏ trống" : "Chưa đúng"}
                      </>
                    )}
                  </span>
                </div>

                {/* Nút Hiện / Ẩn Transcript cho 3 câu Listening */}
                {q.skill === "listening" && q.audioScript && (
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => toggleTranscript(q.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-medical/30 bg-white px-3 py-1.5 text-xs font-bold text-medical-dark transition-colors hover:bg-medical-light"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      {showTranscript ? "Ẩn transcript" : "Hiện transcript"}
                      {showTranscript ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {showTranscript && (
                      <blockquote className="mt-2 rounded-xl border-l-4 border-medical bg-white p-3.5 text-xs leading-relaxed text-slate-700 italic sm:text-sm">
                        “{q.audioScript}”
                      </blockquote>
                    )}
                  </div>
                )}

                <div className="mt-3 space-y-1 text-xs sm:text-sm">
                  {userAns !== undefined && !isCorrect && (
                    <p className="text-rose-700">
                      Bạn chọn:{" "}
                      <strong>
                        {OPTION_LETTERS[userAns]}. {q.options[userAns]}
                      </strong>
                    </p>
                  )}
                  <p className="text-emerald-800">
                    Đáp án đúng:{" "}
                    <strong>
                      {OPTION_LETTERS[q.correctIndex]}.{" "}
                      {q.options[q.correctIndex]}
                    </strong>
                  </p>
                </div>

                <p className="mt-2.5 rounded-xl bg-white/90 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600 ring-1 ring-slate-200/70 sm:text-sm">
                  <strong className="text-navy">Giải thích: </strong>
                  {q.explanation}
                </p>
              </li>
            );
          })}
        </ol>

        {/* Hiển thị lại bài Viết đã nộp */}
        {submission.writingText.trim().length > 0 && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h4 className="flex items-center gap-2 font-heading text-sm font-extrabold text-navy sm:text-base">
              <PenLine className="h-4.5 w-4.5 text-medical" aria-hidden="true" />
              Bài viết tự luận đã gửi ({submission.writingWordCount} từ)
            </h4>
            <p className="mt-2 text-xs text-slate-500">
              Đề bài: {testSet.writing.title}
            </p>
            <p className="mt-3 rounded-xl bg-white p-4 text-sm leading-relaxed whitespace-pre-wrap text-slate-700 ring-1 ring-slate-200">
              {submission.writingText}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
