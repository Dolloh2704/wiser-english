"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  CheckCircle2,
  ShieldCheck,
  Send,
  Sparkles,
  MessageCircle,
  AlertCircle,
  Navigation,
  ExternalLink,
} from "lucide-react";
import { SITE } from "@/lib/site";
import {
  COURSE_SELECTED_EVENT,
  readCourseSelection,
  type CourseSelection,
} from "@/lib/registration";
import { addLead } from "@/lib/storage";

const TARGET_AUDIENCES = [
  "Sinh viên Y / RHM / Dược",
  "Bác sĩ / Nhân viên y tế",
  "Người đi làm khác",
] as const;

const DEFAULT_COURSE_OPTIONS = [
  "Anh Văn Chuyên Ngành Y Khoa (Y - RHM - Dược)",
  "Luyện Thi Chứng Chỉ B1 - B2 VSTEP Cấp Tốc",
  "Luyện Thi TOEIC 4 Kỹ Năng Thực Chiến",
  "Tiếng Anh Giao Tiếp Ứng Dụng",
  "Combo Anh Văn Y Khoa + VSTEP (Giảm 500.000đ)",
  "Nhận Voucher giảm 500.000đ đăng ký sớm",
  "Dịch vụ Biên – Phiên dịch Y khoa",
  "Nhận tài liệu Y khoa / VSTEP miễn phí",
];

const CONSULTATION_COMMITMENTS = [
  "Tư vấn lộ trình 1-1 phù hợp lịch học & lịch trực lâm sàng",
  "Kiểm tra đầu vào & học thử miễn phí trước khi đăng ký",
  "Áp dụng ưu đãi học phí & Voucher 500.000đ ngay khi giữ suất",
];

export default function RegistrationSection() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [audience, setAudience] = useState<string>(TARGET_AUDIENCES[0]);
  const [course, setCourse] = useState<string>(DEFAULT_COURSE_OPTIONS[0]);
  const [note, setNote] = useState("");
  const [prefilledBadge, setPrefilledBadge] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showInteractiveMap, setShowInteractiveMap] = useState(false);

  const applySelection = (selection: CourseSelection) => {
    setCourse(selection.course);
    setSubmitted(false);
    setErrorMsg(null);

    const extraParts: string[] = [];
    if (selection.classInfo) extraParts.push(`Lớp quan tâm: ${selection.classInfo}`);
    if (selection.note) extraParts.push(selection.note);
    if (extraParts.length > 0) {
      setNote(extraParts.join("\n"));
    }

    setPrefilledBadge(selection.course);
  };

  // Đọc khóa học đã chọn từ sessionStorage & lắng nghe sự kiện chọn mới
  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const initial = readCourseSelection();
      if (initial) {
        applySelection(initial);
      }
    });

    const onCourseSelected = (event: Event) => {
      const customEvent = event as CustomEvent<CourseSelection>;
      if (customEvent.detail) {
        applySelection(customEvent.detail);
      }
    };

    window.addEventListener(COURSE_SELECTED_EVENT, onCourseSelected);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener(COURSE_SELECTED_EVENT, onCourseSelected);
    };
  }, []);

  const courseOptions = DEFAULT_COURSE_OPTIONS.includes(course)
    ? DEFAULT_COURSE_OPTIONS
    : [course, ...DEFAULT_COURSE_OPTIONS];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone) {
      setErrorMsg("Vui lòng nhập đầy đủ Họ và tên và Số điện thoại / Zalo.");
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, "");
    if (digitsOnly.length < 9 || digitsOnly.length > 12) {
      setErrorMsg("Số điện thoại chưa hợp lệ. Vui lòng kiểm tra lại (9–11 chữ số).");
      return;
    }

    addLead({
      fullName: trimmedName,
      phone: trimmedPhone,
      audience,
      courseOrService: course,
      note: note.trim(),
      source: "Form Tư vấn / Học thử",
    });

    setErrorMsg(null);
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFullName("");
    setPhone("");
    setNote("");
    setPrefilledBadge(null);
  };

  return (
    <section
      id="dang-ky"
      className="relative overflow-hidden bg-white py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-medical/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tiêu đề mục */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-light px-4 py-1.5 text-xs font-bold tracking-wider text-accent-dark uppercase sm:text-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Đăng ký tư vấn &amp; Học thử
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            Nhận Lộ Trình Học Cá Nhân Hóa{" "}
            <span className="text-medical">Hoàn Toàn Miễn Phí</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Để lại thông tin bên dưới để giữ suất ưu đãi, đăng ký học thử hoặc
            nhận bộ tài liệu PDF miễn phí từ Wiser English.
          </p>
        </div>

        {/* Bố cục 2 cột cân đối */}
        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Cột trái: Thông tin tư vấn 1-1 & Google Maps */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8">
              <h3 className="font-heading text-xl font-extrabold text-navy">
                Cam kết tư vấn tận tâm 1-1
              </h3>
              <ul className="mt-4 space-y-3">
                {CONSULTATION_COMMITMENTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <ShieldCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-medical"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-3.5 border-t border-slate-200 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-medical-light text-medical">
                    <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-bold text-navy">
                      Cơ sở Cần Thơ
                    </span>
                    <span className="text-slate-600">{SITE.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent-dark">
                    <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-bold text-navy">
                      Giờ làm việc
                    </span>
                    <span className="text-slate-600">
                      8:00 - 21:00 hàng ngày (kể cả Thứ 7 &amp; Chủ nhật)
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-1">
                  <a
                    href={`tel:${SITE.hotlineRaw}`}
                    className="inline-flex items-center gap-2 font-bold text-medical hover:text-medical-dark"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {SITE.hotline}
                  </a>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex items-center gap-2 font-medium text-slate-600 hover:text-medical"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {SITE.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Bản đồ vị trí KDC 91B Cần Thơ (tải theo tương tác để không phát sinh third-party cookies) */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
              {showInteractiveMap ? (
                <iframe
                  title="Bản đồ vị trí Wiser English - KDC 91B, Quận Ninh Kiều, TP. Cần Thơ"
                  src="https://maps.google.com/maps?q=Khu+d%C3%A2n+c%C6%B0+91B,+Ninh+Ki%E1%BB%81u,+C%E1%BA%A7n+Th%C6%A1&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full border-0 sm:h-72"
                />
              ) : (
                <div className="relative flex h-64 flex-col items-center justify-center bg-linear-to-br from-medical-light/80 via-sky-50 to-slate-100 p-6 text-center sm:h-72">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(2,132,199,0.16)_1px,transparent_0)] [background-size:22px_22px]"
                  />
                  <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-medical text-white shadow-lg shadow-medical/30">
                    <MapPin className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <p className="relative mt-3 font-heading text-base font-extrabold text-navy">
                    Khu dân cư 91B, Quận Ninh Kiều, TP. Cần Thơ
                  </p>
                  <p className="relative mt-1 max-w-xs text-xs text-slate-600">
                    Số 30, đường B18 · Gần ĐH Y Dược Cần Thơ &amp; Bệnh viện Đa
                    khoa Trung ương
                  </p>
                  <div className="relative mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setShowInteractiveMap(true)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-medical-dark"
                    >
                      <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                      Xem bản đồ tương tác
                    </button>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Khu+d%C3%A2n+c%C6%B0+91B,+Ninh+Ki%E1%BB%81u,+C%E1%BA%A7n+Th%C6%A1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-navy transition-colors hover:border-medical hover:text-medical-dark"
                    >
                      Mở Google Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Cột phải: Form đăng ký hoàn chỉnh */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-3xl border-2 border-medical/20 bg-white p-6 shadow-2xl shadow-navy/10 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <span className="flex h-18 w-18 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shadow-inner">
                    <CheckCircle2 className="h-10 w-10" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-2xl font-extrabold text-navy">
                    Đăng ký thành công!
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-slate-600">
                    Bộ phận tư vấn Wiser English sẽ liên hệ qua Zalo trong{" "}
                    <strong className="text-medical">15 phút</strong> cho bạn{" "}
                    <strong className="text-navy">{fullName}</strong> (SĐT:{" "}
                    <strong className="text-navy">{phone}</strong>).
                  </p>

                  <div className="mt-5 w-full max-w-md rounded-2xl bg-slate-50 p-4 text-left text-sm ring-1 ring-slate-200">
                    <p className="text-slate-600">
                      <strong className="text-navy">Đối tượng:</strong>{" "}
                      {audience}
                    </p>
                    <p className="mt-1.5 text-slate-600">
                      <strong className="text-navy">Quan tâm:</strong>{" "}
                      {course}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={`https://zalo.me/${SITE.hotlineRaw}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0068FF] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-opacity hover:opacity-90"
                    >
                      <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                      Liên hệ Zalo ngay ({SITE.hotline})
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="cursor-pointer rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Gửi thêm đăng ký khác
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-heading text-xl font-extrabold text-navy sm:text-2xl">
                      Đăng Ký Tư Vấn &amp; Học Thử Miễn Phí
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Điền thông tin chính xác để nhận phản hồi nhanh nhất qua
                      Zalo.
                    </p>
                  </div>

                  {prefilledBadge && (
                    <div className="flex items-center gap-2 rounded-2xl border border-medical/25 bg-medical-light/50 px-4 py-2.5 text-xs font-semibold text-medical-dark sm:text-sm">
                      <Sparkles
                        className="h-4 w-4 shrink-0 text-accent-dark"
                        aria-hidden="true"
                      />
                      <span>
                        Đã tự động chọn:{" "}
                        <strong className="text-navy">{prefilledBadge}</strong>
                      </span>
                    </div>
                  )}

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4.5 w-4.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="reg-fullname"
                        className="block text-sm font-bold text-navy"
                      >
                        Họ và tên <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="reg-fullname"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="VD: Nguyễn Minh Anh"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="reg-phone"
                        className="block text-sm font-bold text-navy"
                      >
                        Số điện thoại / Zalo{" "}
                        <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="reg-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="VD: 0766 800 xxx"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-audience"
                      className="block text-sm font-bold text-navy"
                    >
                      Đối tượng hiện tại
                    </label>
                    <select
                      id="reg-audience"
                      value={audience}
                      onChange={(e) => setAudience(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20"
                    >
                      {TARGET_AUDIENCES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-course"
                      className="block text-sm font-bold text-navy"
                    >
                      Khóa học / Dịch vụ quan tâm
                    </label>
                    <select
                      id="reg-course"
                      value={course}
                      onChange={(e) => {
                        setCourse(e.target.value);
                        setPrefilledBadge(null);
                      }}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20"
                    >
                      {courseOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-note"
                      className="block text-sm font-bold text-navy"
                    >
                      Ghi chú nhu cầu (lịch học mong muốn, mục tiêu...)
                    </label>
                    <textarea
                      id="reg-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="VD: Em là sinh viên Y3 cần ôn B1 VSTEP và Anh văn chuyên ngành vào buổi tối..."
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-extrabold text-navy shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 hover:bg-accent-dark hover:text-white"
                  >
                    <Send className="h-4.5 w-4.5" aria-hidden="true" />
                    Gửi đăng ký ngay
                  </button>

                  <p className="text-center text-xs text-slate-500">
                    Thông tin của bạn được bảo mật tuyệt đối và chỉ dùng cho mục
                    đích tư vấn khóa học tại Wiser English.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
