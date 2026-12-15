import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ENABLE_SEO_INDEXING } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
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
  title: {
    default: "Wiser English - Anh Văn Chuyên Ngành Y Khoa | Cần Thơ",
    template: "%s | Wiser English - Anh Văn Y Khoa",
  },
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
        <Suspense fallback={<div className="h-18 w-full bg-white" />}>
          <Header />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
