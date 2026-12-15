"use client";

import { FileDown } from "lucide-react";
import { selectCourseAndScroll } from "@/lib/registration";

type Props = {
  pdfName: string;
  className?: string;
};

export default function ArticleDownloadButton({
  pdfName,
  className = "",
}: Props) {
  return (
    <button
      type="button"
      onClick={() =>
        selectCourseAndScroll({
          course: "Nhận tài liệu Y khoa / VSTEP miễn phí",
          note: `Đăng ký tải trọn bộ: ${pdfName}`,
          source: "blog-pdf",
        })
      }
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-extrabold text-navy shadow-md shadow-accent/30 transition-all hover:-translate-y-0.5 hover:bg-accent-dark hover:text-white ${className}`}
    >
      <FileDown className="h-4.5 w-4.5" aria-hidden="true" />
      Tải trọn bộ PDF miễn phí
    </button>
  );
}
