import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import TranslationSection from "@/components/TranslationSection";

export const metadata: Metadata = {
  title: "Dịch Vụ Biên - Phiên Dịch Y Khoa Chuyên Sâu",
  description:
    "Dịch thuật bài báo nghiên cứu khoa học (Abstract/Full-text), hồ sơ bệnh án, tài liệu dược phẩm và phiên dịch hội thảo y khoa bảo mật, chuẩn thuật ngữ.",
};

export default function TranslationPage() {
  return (
    <>
      <PageHeader
        badge="Dịch vụ ngôn ngữ y học"
        title="Biên – Phiên Dịch"
        highlight="Chuyên Ngành Y Khoa"
        description="Đồng hành cùng bác sĩ, nghiên cứu sinh, bệnh viện và doanh nghiệp dược với quy trình kiểm định thuật ngữ nghiêm ngặt và bảo mật tuyệt đối."
        breadcrumbLabel="Biên phiên dịch"
      />
      <TranslationSection />
    </>
  );
}
