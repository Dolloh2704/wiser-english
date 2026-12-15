"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  GraduationCap,
  Headphones,
  PenLine,
  Play,
  Send,
  Stethoscope,
} from "lucide-react";
import {
  EXAM_DURATION_SECONDS,
  TEST_SETS,
  evaluateTestResult,
  type TestSetId,
} from "@/lib/placementTest";
import { addExamSubmission, type ExamSubmission } from "@/lib/storage";
import ListeningPlayer from "./ListeningPlayer";
import ResultGateModal from "./ResultGateModal";
import ExamResultReport from "./ExamResultReport";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

type ExamStage = "lobby" | "in-progress" | "completed";
/** 0..9 là 10 câu trắc nghiệm, 10 là phần Viết tự luận */
const WRITING_STEP_INDEX = 10;

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function formatTimer(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function ExamRoom() {
  const [selectedSetId, setSelectedSetId] = useState<TestSetId>("medical");
  const [stage, setStage] = useState<ExamStage>("lobby");
  const [activeStep, setActiveStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [playsUsed, setPlaysUsed] = useState<Record<number, number>>({});
  const [writingText, setWritingText] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SECONDS);
  const [gateOpen, setGateOpen] = useState(false);
  const [timeExpired, setTimeExpired] = useState(false);
  const [submission, setSubmission] = useState<ExamSubmission | null>(null);

  const testSet = TEST_SETS[selectedSetId];
  const questions = testSet.questions;
  const totalMcq = questions.length;
  const answeredCount = Object.keys(answers).length;
  const writingWordCount = countWords(writingText);
  const isWritingStep = activeStep === WRITING_STEP_INDEX;
  const currentQuestion = !isWritingStep ? questions[activeStep] : null;

  // Đồng hồ đếm ngược 15:00 khi đang trong phòng thi
  useEffect(() => {
    if (stage !== "in-progress" || gateOpen) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setTimeExpired(true);
          setGateOpen(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [stage, gateOpen]);

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  const startExam = (id: TestSetId) => {
    stopSpeech();
    setSelectedSetId(id);
    setActiveStep(0);
    setAnswers({});
    setPlaysUsed({});
    setWritingText("");
    setSecondsLeft(EXAM_DURATION_SECONDS);
    setTimeExpired(false);
    setGateOpen(false);
    setSubmission(null);
    setStage("in-progress");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToStep = (nextStep: number) => {
    stopSpeech();
    setActiveStep(nextStep);
  };

  const handleOpenSubmitGate = () => {
    stopSpeech();
    setGateOpen(true);
  };

  const handleUnlockResult = (candidate: {
    fullName: string;
    phone: string;
    majorGoal: string;
  }) => {
    const listeningQuestions = questions.filter((q) => q.skill === "listening");
    const readingQuestions = questions.filter((q) => q.skill === "reading");

    const listeningScore = listeningQuestions.reduce(
      (sum, q) => (answers[q.id] === q.correctIndex ? sum + 1 : sum),
      0,
    );
    const readingScore = readingQuestions.reduce(
      (sum, q) => (answers[q.id] === q.correctIndex ? sum + 1 : sum),
      0,
    );
    const totalScore = listeningScore + readingScore;
    const evaluation = evaluateTestResult(selectedSetId, totalScore);

    const saved = addExamSubmission({
      fullName: candidate.fullName,
      phone: candidate.phone,
      majorGoal: candidate.majorGoal,
      testId: selectedSetId,
      testTitle: testSet.title,
      listeningScore,
      listeningTotal: listeningQuestions.length,
      readingScore,
      readingTotal: readingQuestions.length,
      totalScore,
      totalQuestions: totalMcq,
      levelLabel: evaluation.levelLabel,
      recommendedCourse: evaluation.recommendedCourse,
      writingPromptTitle: testSet.writing.title,
      writingText: writingText.trim(),
      writingWordCount,
    });

    setSubmission(saved);
    setGateOpen(false);
    setStage("completed");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ===== MÀN HÌNH 1: CHỌN BỘ ĐỀ PHÒNG THI =====
  if (stage === "lobby") {
    return (
      <section className="bg-slate-50/80 py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-heading text-2xl font-extrabold text-navy sm:text-3xl">
              Chọn Bộ Đề Thi Đầu Vào Phù Hợp Với Bạn
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
              Mỗi bộ đề gồm 3 phần: <strong>3 câu Nghe</strong> (Audio tiếng Anh
              chuẩn), <strong>7 câu Từ vựng &amp; Đọc hiểu</strong>, và{" "}
              <strong>1 đề Viết tự luận</strong> trong 15 phút.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {(["medical", "vstep"] as TestSetId[]).map((id) => {
              const set = TEST_SETS[id];
              const Icon = id === "medical" ? Stethoscope : GraduationCap;
              const isMedical = id === "medical";

              return (
                <article
                  key={id}
                  className={`relative flex flex-col overflow-hidden rounded-3xl bg-white p-7 transition-all duration-300 hover:-translate-y-1 ${
                    isMedical
                      ? "border-2 border-medical shadow-xl shadow-medical/15"
                      : "border border-slate-200 shadow-sm hover:border-medical/50 hover:shadow-xl"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1.5 ${
                      isMedical
                        ? "bg-linear-to-r from-medical via-accent to-medical"
                        : "bg-linear-to-r from-navy to-medical"
                    }`}
                  />

                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        isMedical
                          ? "bg-medical text-white"
                          : "bg-navy text-white"
                      }`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                      <Clock className="h-3.5 w-3.5 text-medical" aria-hidden="true" />
                      15 phút · 3 kỹ năng
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-bold tracking-wider text-medical-dark uppercase">
                    {set.targetAudience}
                  </p>
                  <h3 className="mt-1.5 font-heading text-xl leading-snug font-extrabold text-navy">
                    {set.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {set.subtitle}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-3 text-center text-xs ring-1 ring-slate-100">
                    <div>
                      <span className="block font-heading text-base font-extrabold text-medical">
                        03
                      </span>
                      <span className="text-slate-600">Câu Nghe</span>
                    </div>
                    <div className="border-x border-slate-200">
                      <span className="block font-heading text-base font-extrabold text-medical">
                        07
                      </span>
                      <span className="text-slate-600">Đọc/Từ vựng</span>
                    </div>
                    <div>
                      <span className="block font-heading text-base font-extrabold text-accent-dark">
                        01
                      </span>
                      <span className="text-slate-600">Bài Viết</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => startExam(id)}
                    className={`mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-extrabold transition-all hover:-translate-y-0.5 ${
                      isMedical
                        ? "bg-accent text-navy shadow-md shadow-accent/30 hover:bg-accent-dark hover:text-white"
                        : "bg-medical text-white shadow-md shadow-medical/25 hover:bg-medical-dark"
                    }`}
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    Bắt đầu làm đề này
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // ===== MÀN HÌNH 3: PHIẾU KẾT QUẢ CHI TIẾT =====
  if (stage === "completed" && submission) {
    const result = evaluateTestResult(selectedSetId, submission.totalScore);
    return (
      <section className="bg-slate-50/80 py-12 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ExamResultReport
            testSet={testSet}
            submission={submission}
            result={result}
            answers={answers}
            onRestart={() => {
              setStage("lobby");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </div>
      </section>
    );
  }

  // ===== MÀN HÌNH 2: PHÒNG THI ĐANG LÀM BÀI =====
  const timerColor =
    secondsLeft <= 60
      ? "bg-rose-100 text-rose-700 ring-rose-300"
      : secondsLeft <= 180
        ? "bg-amber-100 text-amber-800 ring-amber-300"
        : "bg-medical-light text-medical-dark ring-medical/30";

  return (
    <section className="bg-slate-50/80 py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Thanh trạng thái phòng thi */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
          <div>
            <span className="text-xs font-bold tracking-wider text-medical-dark uppercase">
              Phòng thi thử · {testSet.shortTitle}
            </span>
            <div className="mt-1 flex flex-wrap gap-2 text-xs">
              <button
                type="button"
                onClick={() => goToStep(0)}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 font-bold transition-colors ${
                  activeStep <= 2
                    ? "bg-navy text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                Phần 1: Nghe (1–3)
              </button>
              <button
                type="button"
                onClick={() => goToStep(3)}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 font-bold transition-colors ${
                  activeStep >= 3 && activeStep <= 9
                    ? "bg-navy text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Phần 2: Đọc &amp; Từ vựng (4–10)
              </button>
              <button
                type="button"
                onClick={() => goToStep(WRITING_STEP_INDEX)}
                className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 font-bold transition-colors ${
                  isWritingStep
                    ? "bg-navy text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                Phần 3: Viết
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              aria-live="polite"
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-sm font-extrabold ring-1 ${timerColor}`}
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              {formatTimer(secondsLeft)}
            </div>

            <button
              type="button"
              onClick={handleOpenSubmitGate}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-xs font-extrabold text-navy shadow-sm transition-colors hover:bg-accent-dark hover:text-white sm:text-sm"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Nộp bài thi
            </button>
          </div>
        </div>

        {/* Bố cục 2 cột: Khung câu hỏi + Bảng điều hướng bên cạnh */}
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
          {/* Cột trái: Nội dung câu hỏi / bài viết */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8">
            {!isWritingStep && currentQuestion ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-block rounded-full bg-medical-light px-3.5 py-1 text-xs font-bold text-medical-dark">
                    Câu {activeStep + 1}/{totalMcq} · {currentQuestion.category}
                  </span>
                </div>

                {/* Trình phát Audio cho Phần 1 - Listening */}
                {currentQuestion.skill === "listening" &&
                  currentQuestion.audioScript && (
                    <div className="mt-5">
                      <ListeningPlayer
                        questionId={currentQuestion.id}
                        title={
                          currentQuestion.audioTitle ?? "Đoạn hội thoại Listening"
                        }
                        script={currentQuestion.audioScript}
                        lang={currentQuestion.audioLang}
                        playsUsed={playsUsed[currentQuestion.id] ?? 0}
                        onPlayStart={() =>
                          setPlaysUsed((prev) => ({
                            ...prev,
                            [currentQuestion.id]:
                              (prev[currentQuestion.id] ?? 0) + 1,
                          }))
                        }
                      />
                    </div>
                  )}

                {/* Đoạn trích bệnh án / đọc hiểu nếu có */}
                {currentQuestion.passage && (
                  <div className="mt-5 rounded-2xl border-l-4 border-medical bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 italic sm:p-5 sm:text-base">
                    {currentQuestion.passage}
                  </div>
                )}

                <h3 className="mt-6 font-heading text-lg leading-relaxed font-bold text-navy sm:text-xl">
                  {currentQuestion.question}
                </h3>

                <div className="mt-5 grid gap-3">
                  {currentQuestion.options.map((opt, optIdx) => {
                    const selected = answers[currentQuestion.id] === optIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [currentQuestion.id]: optIdx,
                          }))
                        }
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
            ) : (
              /* Phần 3: Kỹ năng Viết tự luận */
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-light px-3.5 py-1 text-xs font-bold text-accent-dark">
                  <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                  Phần 3 · Kỹ năng Viết (Writing)
                </span>

                <h3 className="mt-4 font-heading text-xl font-extrabold text-navy">
                  {testSet.writing.title}
                </h3>

                <p className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 sm:p-5 sm:text-base">
                  {testSet.writing.instruction}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-600 sm:text-sm">
                  {testSet.writing.hints.map((hint) => (
                    <li key={hint} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-medical"
                        aria-hidden="true"
                      />
                      <span>{hint}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs font-bold sm:text-sm">
                    <label htmlFor="writing-response" className="text-navy">
                      Bài viết của bạn (bằng tiếng Anh)
                    </label>
                    <span
                      className={`rounded-full px-3 py-0.5 ${
                        writingWordCount >= testSet.writing.minWords &&
                        writingWordCount <= testSet.writing.maxWords
                          ? "bg-emerald-100 text-emerald-700"
                          : writingWordCount > testSet.writing.maxWords
                            ? "bg-amber-100 text-amber-800"
                            : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {writingWordCount} / {testSet.writing.minWords}–
                      {testSet.writing.maxWords} từ
                    </span>
                  </div>

                  <textarea
                    id="writing-response"
                    rows={8}
                    value={writingText}
                    onChange={(e) => setWritingText(e.target.value)}
                    placeholder="Viết đoạn văn tiếng Anh của bạn tại đây (từ 50 đến 120 từ)..."
                    className="mt-2 w-full rounded-2xl border border-slate-300 p-4 text-sm leading-relaxed text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20 sm:text-base"
                  />
                </div>
              </div>
            )}

            {/* Thanh chuyển câu Trước / Tiếp theo */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
              <button
                type="button"
                onClick={() => goToStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Câu trước
              </button>

              {activeStep < WRITING_STEP_INDEX ? (
                <button
                  type="button"
                  onClick={() => goToStep(activeStep + 1)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-navy px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-navy-light"
                >
                  {activeStep === totalMcq - 1
                    ? "Sang phần Viết tự luận"
                    : "Câu tiếp theo"}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleOpenSubmitGate}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-extrabold text-navy shadow-md shadow-accent/30 transition-colors hover:bg-accent-dark hover:text-white"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Hoàn thành &amp; Nộp bài thi
                </button>
              )}
            </div>
          </div>

          {/* Cột phải: Bảng điều hướng số câu hỏi */}
          <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24 lg:col-span-4">
            <h3 className="font-heading text-base font-extrabold text-navy">
              Bảng điều hướng câu hỏi
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Đã chọn {answeredCount}/{totalMcq} câu trắc nghiệm · Bài viết:{" "}
              {writingWordCount} từ
            </p>

            {/* Phần 1: Listening */}
            <div className="mt-5">
              <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Phần 1: Nghe (1–3)
              </p>
              <div className="mt-2 grid grid-cols-5 gap-2">
                {questions.slice(0, 3).map((q, idx) => {
                  const isCurrent = activeStep === idx;
                  const isDone = answers[q.id] !== undefined;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => goToStep(idx)}
                      className={`flex h-10 cursor-pointer items-center justify-center rounded-xl text-sm font-bold transition-colors ${
                        isCurrent
                          ? "bg-navy text-white ring-2 ring-accent"
                          : isDone
                            ? "bg-medical text-white"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Phần 2: Reading */}
            <div className="mt-5">
              <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Phần 2: Đọc &amp; Từ vựng (4–10)
              </p>
              <div className="mt-2 grid grid-cols-5 gap-2">
                {questions.slice(3).map((q, offset) => {
                  const idx = offset + 3;
                  const isCurrent = activeStep === idx;
                  const isDone = answers[q.id] !== undefined;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => goToStep(idx)}
                      className={`flex h-10 cursor-pointer items-center justify-center rounded-xl text-sm font-bold transition-colors ${
                        isCurrent
                          ? "bg-navy text-white ring-2 ring-accent"
                          : isDone
                            ? "bg-medical text-white"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Phần 3: Writing */}
            <div className="mt-5">
              <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Phần 3: Viết tự luận
              </p>
              <button
                type="button"
                onClick={() => goToStep(WRITING_STEP_INDEX)}
                className={`mt-2 flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                  isWritingStep
                    ? "bg-navy text-white ring-2 ring-accent"
                    : writingWordCount > 0
                      ? "bg-medical text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <PenLine className="h-4 w-4" aria-hidden="true" />
                  Đề Writing (50–120 từ)
                </span>
                <span className="text-xs opacity-90">{writingWordCount} từ</span>
              </button>
            </div>

            {/* Chú thích màu */}
            <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-100 pt-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-navy ring-1 ring-accent" />
                Đang làm
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-medical" />
                Đã làm
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-slate-200" />
                Chưa làm
              </span>
            </div>

            <button
              type="button"
              onClick={handleOpenSubmitGate}
              className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-sm font-extrabold text-navy shadow-md shadow-accent/30 transition-colors hover:bg-accent-dark hover:text-white"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Nộp bài &amp; Xem kết quả
            </button>
          </aside>
        </div>
      </div>

      {/* Cổng nhập thông tin nhận kết quả */}
      <ResultGateModal
        open={gateOpen}
        timeExpired={timeExpired}
        answeredCount={answeredCount}
        totalQuestions={totalMcq}
        writingWordCount={writingWordCount}
        onClose={() => setGateOpen(false)}
        onUnlock={handleUnlockResult}
      />
    </section>
  );
}
