"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  FileText,
  ClipboardList,
  Pill,
  Mic,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  X,
  Phone,
  Send,
  Languages,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { addLead } from "@/lib/storage";

const SERVICES = [
  {
    icon: FileText,
    title: "Bài báo nghiên cứu khoa học",
    optionValue: "Dịch bài báo khoa học (Abstract / Full-text)",
    desc: "Biên dịch & hiệu đính Abstract, Full-text, luận văn, đề tài nghiên cứu y sinh theo chuẩn văn phong tạp chí quốc tế.",
  },
  {
    icon: ClipboardList,
    title: "Hồ sơ bệnh án & tài liệu lâm sàng",
    optionValue: "Dịch hồ sơ bệnh án / tài liệu lâm sàng",
    desc: "Dịch chính xác bệnh án, tóm tắt xuất viện, kết quả xét nghiệm, hồ sơ khám chữa bệnh phục vụ điều trị nước ngoài.",
  },
  {
    icon: Pill,
    title: "Tài liệu hướng dẫn sử dụng thuốc",
    optionValue: "Dịch tài liệu dược phẩm / HDSD thuốc",
    desc: "Biên dịch toa thuốc, hồ sơ đăng ký dược phẩm, tài liệu thiết bị y tế cho bệnh viện và doanh nghiệp dược.",
  },
  {
    icon: Mic,
    title: "Phiên dịch hội thảo y khoa",
    optionValue: "Phiên dịch hội thảo / tọa đàm y khoa",
    desc: "Phiên dịch nối tiếp / song song cho hội nghị, tọa đàm chuyên môn, buổi làm việc với chuyên gia y tế nước ngoài.",
  },
] as const;

const COMMITMENTS = [
  "Đội ngũ biên – phiên dịch viên am hiểu sâu thuật ngữ Y – Dược",
  "Bảo mật tuyệt đối hồ sơ bệnh án và bản thảo nghiên cứu",
  "Kiểm tra chéo thuật ngữ chuyên ngành trước khi bàn giao",
  "Báo giá minh bạch, đúng tiến độ cam kết",
];

const SERVICE_OPTIONS = [
  "Dịch bài báo khoa học (Abstract / Full-text)",
  "Dịch hồ sơ bệnh án / tài liệu lâm sàng",
  "Dịch tài liệu dược phẩm / HDSD thuốc",
  "Phiên dịch hội thảo / tọa đàm y khoa",
  "Khác",
];

export default function TranslationSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceType, setServiceType] = useState(SERVICE_OPTIONS[0]);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  const openModal = (preset?: string) => {
    if (preset) setServiceType(preset);
    setSubmitted(false);
    setFormError(null);
    setModalOpen(true);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, "");
    if (!trimmedName) {
      setFormError("Vui lòng nhập Họ và tên của bạn.");
      return;
    }
    if (digitsOnly.length < 9 || digitsOnly.length > 12) {
      setFormError("Số điện thoại chưa hợp lệ. Vui lòng nhập 9–11 chữ số.");
      return;
    }
    addLead({
      fullName: trimmedName,
      phone: phone.trim(),
      audience: "Khách hàng Dịch thuật Y khoa",
      courseOrService: serviceType,
      note: note.trim(),
      source: "Form Báo giá Dịch thuật",
    });

    setFormError(null);
    setSubmitted(true);
  };

  return (
    <section
      id="bien-phien-dich"
      className="relative overflow-hidden bg-slate-50/80 py-20 lg:py-28"
    >
      {/* Họa tiết nền nhẹ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-medical/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Cột trái: Giới thiệu dịch vụ */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-1.5 text-xs font-bold tracking-wider text-white uppercase sm:text-sm">
              <Languages className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Dịch vụ chuyên biệt
            </span>

            <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight text-navy sm:text-4xl">
              Biên – Phiên Dịch{" "}
              <span className="text-medical">Chuyên Ngành Y Khoa</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Giải pháp ngôn ngữ y học chính xác, bảo mật dành riêng cho{" "}
              <strong className="text-navy">
                bác sĩ, nghiên cứu sinh, bệnh viện và công ty dược
              </strong>
              .
            </p>

            <ul className="mt-6 space-y-3">
              {COMMITMENTS.map((item) => (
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

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => openModal()}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-medical px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-medical/30 transition-all hover:-translate-y-0.5 hover:bg-medical-dark sm:w-auto sm:px-7 sm:py-4 sm:text-base"
              >
                Yêu cầu báo giá dịch thuật
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={`https://zalo.me/${SITE.hotlineRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-navy transition-colors hover:border-medical hover:text-medical sm:w-auto"
              >
                <Phone className="h-4 w-4 shrink-0 text-medical" aria-hidden="true" />
                Gửi file qua Zalo
              </a>
            </div>
          </div>

          {/* Cột phải: 4 thẻ hạng mục dịch thuật */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-medical/40 hover:shadow-xl hover:shadow-medical/10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-medical-light text-medical transition-colors group-hover:bg-medical group-hover:text-white">
                  <service.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.desc}
                </p>
                <button
                  type="button"
                  onClick={() => openModal(service.optionValue)}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold text-medical transition-colors hover:text-accent-dark"
                >
                  Nhận báo giá mục này
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal báo giá nhanh */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setModalOpen(false)}
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
          />

          <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 bg-navy px-6 py-5 text-white">
              <div>
                <h3
                  id="quote-modal-title"
                  className="text-lg font-extrabold sm:text-xl"
                >
                  Yêu Cầu Báo Giá Dịch Thuật Y Khoa
                </h3>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  Phản hồi nhanh qua Zalo / điện thoại trong giờ làm việc.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Đóng cửa sổ báo giá"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="p-7 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </span>
                <h4 className="mt-4 text-xl font-extrabold text-navy">
                  Đã ghi nhận yêu cầu báo giá!
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Cảm ơn <strong>{fullName}</strong>. Wiser English sẽ liên hệ
                  qua số <strong>{phone}</strong> để báo giá cho hạng mục{" "}
                  <strong>{serviceType}</strong>. Nếu cần gửi tài liệu ngay, bạn
                  có thể nhắn trực tiếp qua Zalo{" "}
                  <strong>{SITE.hotline}</strong>.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <a
                    href={`https://zalo.me/${SITE.hotlineRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-medical px-6 py-3 text-sm font-bold text-white hover:bg-medical-dark"
                  >
                    Gửi tài liệu qua Zalo ngay
                  </a>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="cursor-pointer rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Đóng
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
                {formError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700 sm:text-sm"
                  >
                    {formError}
                  </p>
                )}
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-sm font-semibold text-navy"
                  >
                    Họ và tên <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="VD: BS. Nguyễn Văn A"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-sm font-semibold text-navy"
                  >
                    Số điện thoại / Zalo <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="VD: 09xx xxx xxx"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-service"
                    className="block text-sm font-semibold text-navy"
                  >
                    Loại tài liệu / dịch vụ
                  </label>
                  <select
                    id="quote-service"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-note"
                    className="block text-sm font-semibold text-navy"
                  >
                    Mô tả ngắn (số trang, ngôn ngữ, thời hạn mong muốn)
                  </label>
                  <textarea
                    id="quote-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="VD: Dịch Abstract Việt – Anh khoảng 350 từ, cần trong 2 ngày..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-extrabold text-navy shadow-md shadow-accent/30 transition-colors hover:bg-accent-dark hover:text-white"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Gửi yêu cầu báo giá
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
