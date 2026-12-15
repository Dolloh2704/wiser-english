import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ResourcesSection from "@/components/ResourcesSection";

export const metadata: Metadata = {
  title: "Góc Tài Liệu & Kiến Thức Y Khoa Miễn Phí",
  description:
    "Tổng hợp tài liệu học thuật ngữ Tiếng Anh Y khoa, lộ trình ôn thi B1/B2 VSTEP cho sinh viên Y Dược và hướng dẫn viết Abstract chuẩn quốc tế.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        badge="Góc tài liệu & Kiến thức"
        title="Cẩm Nang Tiếng Anh Y Khoa &"
        highlight="Tài Liệu Miễn Phí"
        description="Chọn chuyên mục bên dưới để đọc chi tiết bài viết chuyên môn và tải trọn bộ tài liệu PDF do đội ngũ Wiser English biên soạn."
        breadcrumbLabel="Tài liệu"
      />
      <ResourcesSection />
    </>
  );
}
