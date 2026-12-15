"use client";

import { useState } from "react";
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Stethoscope,
  GraduationCap,
  XCircle,
  ArrowRight,
} from "lucide-react";
import {
  TEST_SETS,
  evaluateTestResult,
  type TestSetId,
} from "@/lib/placementTest";
import { selectCourseAndScroll } from "@/lib/registration";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

export default function PlacementTestSection() {
  const [activeSetId, setActiveSetId] = useState<TestSetId>("medical");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const testSet = TEST_SETS[activeSetId];
  const questions = testSet.questions;
  const total = questions.length;
  const currentQuestion = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round(((currentIdx + 1) / total) * 100);

  const switchSet = (id: TestSetId) => {
    if (id === activeSetId) return;
    setActiveSetId(id);
    setCurrentIdx(0);
    setAnswers({});
    setSubmitted(false);
  };

  const resetTest = () => {
    setCurrentIdx(0);
    setAnswers({});
    setSubmitted(false);
  };

  const selectOption = (optionIndex: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
  };

  const score = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0,
  );
  const result = evaluateTestResult(activeSetId, score);

  const handleGetRoadmap = () => {
    selectCourseAndScroll({
      course: result.recommendedCourse,
      note: `Kết quả ${testSet.title}: ${score}/${total} câu đúng (${result.levelLabel}). Mong muốn nhận lộ trình học chi tiết qua Zalo.`,
      source: "placement-test",
    });
  };

  return (
    <section id="test-trinh-do" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Tiêu đề mục */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-light px-4 py-1.5 text-xs font-bold tracking-wider text-accent-dark uppercase sm:text-sm">
            <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Mini Placement Test miễn phí
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Kiểm Tra Trình Độ Online{" "}
            <span className="text-medical">Trong 5 Phút</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Chọn bộ đề phù hợp với mục tiêu của bạn để đánh giá nhanh trình độ
            hiện tại, xem giải thích chi tiết từng câu và nhận đề xuất lộ trình
            học chuẩn xác.
          </p>
        </div>

        {/* Bộ chọn 2 bộ đề */}
        <div
          role="group"
          aria-label="Chọn bộ đề kiểm tra trình độ"
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          {(["medical", "vstep"] as TestSetId[]).map((id) => {
            const set = TEST_SETS[id];
            const isActive = activeSetId === id;
            const Icon = id === "medical" ? Stethoscope : GraduationCap;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isActive}
                onClick={() => switchSet(id)}
                className={`group flex cursor-pointer items-start gap-4 rounded-2xl border-2 p-5 text-left transition-all ${
                  isActive
                    ? "border-medical bg-medical-light/40 shadow-md shadow-medical/10"
                    : "border-slate-200 bg-white hover:border-medical/40 hover:bg-slate-50"
                }`}
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isActive
                      ? "bg-medical text-white"
                      : "bg-slate-100 text-slate-600 group-hover:bg-medical-light group-hover:text-medical"
                  }`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-heading text-base font-extrabold text-navy">
                    {set.title}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {set.subtitle}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-medical-dark">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {set.questions.length} câu · ~{set.duration}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Khung làm bài hoặc kết quả */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-navy/5">
          {!submitted ? (
            <div className="p-5 sm:p-8 lg:p-10">
              {/* Thanh tiến độ */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold sm:text-sm">
                <span className="text-medical-dark">
                  Câu {currentIdx + 1}/{total} ·{" "}
                  <span className="text-slate-500">
                    {currentQuestion.category}
                  </span>
                </span>
                <span className="text-slate-500">
                  Đã trả lời {answeredCount}/{total} câu
                </span>
              </div>

              <div
                aria-hidden="true"
                className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
              >
                <div
                  style={{ width: `${progressPercent}%` }}
                  className="h-full rounded-full bg-linear-to-r from-medical to-accent transition-all duration-300"
                />
              </div>

              {/* Chấm điều hướng nhanh từng câu */}
              <div className="mt-4 grid grid-cols-8 gap-1.5 sm:flex sm:flex-wrap">
                {questions.map((q, idx) => {
                  const isCurrent = idx === currentIdx;
                  const isAnswered = answers[q.id] !== undefined;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      aria-label={`Chuyển tới câu ${idx + 1}`}
                      className={`flex h-8 w-full cursor-pointer items-center justify-center rounded-lg text-xs font-bold transition-colors sm:w-8 ${
                        isCurrent
                          ? "bg-navy text-white ring-2 ring-accent"
                          : isAnswered
                            ? "bg-medical text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Nội dung câu hỏi */}
              <div className="mt-7">
                <h3 className="font-heading text-lg leading-relaxed font-bold text-navy sm:text-xl">
                  Câu {currentIdx + 1}: {currentQuestion.question}
                </h3>

                <div className="mt-6 grid gap-3">
                  {currentQuestion.options.map((opt, optIdx) => {
                    const selected = answers[currentQuestion.id] === optIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => selectOption(optIdx)}
                        className={`flex cursor-pointer items-start gap-3.5 rounded-2xl border-2 px-4 py-3.5 text-left transition-all sm:px-5 sm:py-4 ${
                          selected
                            ? "border-medical bg-medical-light/50 text-navy shadow-sm"
                            : "border-slate-200 bg-white text-slate-700 hover:border-medical/40 hover:bg-slate-50"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                            selected
                              ? "bg-medical text-white"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {OPTION_LETTERS[optIdx]}
                        </span>
                        <span className="text-sm leading-relaxed font-medium sm:text-base">
                          {opt}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Thanh điều hướng Câu trước / Tiếp theo / Nộp bài */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  disabled={currentIdx === 0}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Câu trước
                </button>

                <div className="flex flex-wrap items-center gap-3">
                  {currentIdx < total - 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentIdx((i) => Math.min(total - 1, i + 1))
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-light"
                    >
                      Câu tiếp theo
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}

                  {(currentIdx === total - 1 || answeredCount === total) && (
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(true);
                        document
                          .getElementById("test-trinh-do")
                          ?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-extrabold text-navy shadow-md shadow-accent/30 transition-all hover:-translate-y-0.5 hover:bg-accent-dark hover:text-white"
                    >
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      Nộp bài &amp; Xem kết quả
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Màn hình kết quả & giải thích chi tiết */
            <div>
              {/* Khối tổng kết điểm & đề xuất */}
              <div className="bg-linear-to-r from-navy via-navy-light to-medical-dark p-6 text-white sm:p-8 lg:p-10">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                  <div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold ${result.badgeColor}`}
                    >
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      Trình độ hiện tại: {result.levelLabel}
                    </span>

                    <h3 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                      Bạn trả lời đúng{" "}
                      <span className="text-accent">
                        {score}/{total} câu
                      </span>{" "}
                      ({Math.round((score / total) * 100)}%)
                    </h3>

                    <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                      {result.summary}
                    </p>

                    <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-2xl bg-white/10 px-4 py-2.5 text-xs sm:text-sm">
                      <span className="text-slate-300">
                        Khóa học đề xuất cho bạn:
                      </span>
                      <strong className="text-accent">
                        {result.recommendedCourse}
                      </strong>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col gap-3">
                    <button
                      type="button"
                      onClick={handleGetRoadmap}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-extrabold text-navy shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 hover:bg-white"
                    >
                      Nhận lộ trình học chi tiết qua Zalo
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={resetTest}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-white/20 sm:text-sm"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      Làm lại bộ đề này
                    </button>
                  </div>
                </div>
              </div>

              {/* Giải thích chi tiết từng câu */}
              <div className="p-6 sm:p-8 lg:p-10">
                <h4 className="flex items-center gap-2 text-base font-extrabold text-navy sm:text-lg">
                  <HelpCircle
                    className="h-5 w-5 text-medical"
                    aria-hidden="true"
                  />
                  Giải thích chi tiết đáp án ({testSet.shortTitle})
                </h4>

                <ol className="mt-5 space-y-4">
                  {questions.map((q, idx) => {
                    const userAns = answers[q.id];
                    const isCorrect = userAns === q.correctIndex;
                    return (
                      <li
                        key={q.id}
                        className={`rounded-2xl border p-4 sm:p-5 ${
                          isCorrect
                            ? "border-emerald-200 bg-emerald-50/50"
                            : "border-rose-200 bg-rose-50/40"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-sm font-bold text-navy sm:text-base">
                            Câu {idx + 1}: {q.question}
                          </p>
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
                                <XCircle
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                {userAns === undefined ? "Bỏ trống" : "Chưa đúng"}
                              </>
                            )}
                          </span>
                        </div>

                        <div className="mt-2.5 space-y-1 text-xs sm:text-sm">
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

                        <p className="mt-2.5 rounded-xl bg-white/80 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600 ring-1 ring-slate-200/70 sm:text-sm">
                          <strong className="text-navy">Giải thích: </strong>
                          {q.explanation}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
