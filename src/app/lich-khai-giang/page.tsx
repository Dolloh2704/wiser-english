import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ScheduleSection from "@/components/ScheduleSection";

export const metadata: Metadata = {
  title: "Lịch Khai Giảng & Ưu Đãi Học Phí",
  description:
    "Cập nhật lịch khai giảng các lớp Anh văn Y khoa, VSTEP, TOEIC tại cơ sở KDC 91B Cần Thơ và Online qua Zoom. Tặng Voucher giảm ngay 500.000đ cho 3 học viên sớm nhất.",
};

export default function SchedulePage() {
  return (
    <>
      <PageHeader
        badge="Lịch khai giảng mới nhất"
        title="Lịch Khai Giảng &"
        highlight="Ưu Đãi Học Phí"
        description="Lớp sĩ số nhỏ học trực tiếp tại Số 30, đường B18, KDC 91B, Ninh Kiều, Cần Thơ và lớp tương tác Online qua Zoom dành cho học viên toàn quốc."
        breadcrumbLabel="Lịch khai giảng"
      />
      <ScheduleSection />
    </>
  );
}
