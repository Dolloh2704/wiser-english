import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ENABLE_SEO_INDEXING } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wiser English - Anh Văn Chuyên Ngành Y Khoa | Cần Thơ",
  description:
    "Trung tâm Anh ngữ Y Khoa uy tín tại Cần Thơ. Đào tạo tiếng Anh chuyên ngành cho sinh viên Y, Răng Hàm Mặt, Dược, nhân viên y tế và luyện thi chứng chỉ B1/B2 VSTEP, TOEIC.",
  // Điều khiển bật/tắt SEO tại 1 chỗ duy nhất: ENABLE_SEO_INDEXING trong src/lib/site.ts
  robots: {
    index: ENABLE_SEO_INDEXING,
    follow: ENABLE_SEO_INDEXING,
  },
};

export const viewport: Viewport = {
  themeColor: "#0284C7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-navy">
        {children}
      </body>
    </html>
  );
}
