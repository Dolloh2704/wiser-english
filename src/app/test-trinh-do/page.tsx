import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ExamRoom from "@/components/exam/ExamRoom";

export const metadata: Metadata = {
  title: "Phòng Thi Thử Trình Độ Đa Kỹ Năng (Y Khoa & VSTEP)",
  description:
    "Phòng thi thử trình độ 3 kỹ năng Nghe – Đọc – Viết miễn phí trong 15 phút: Đánh giá Tiếng Anh Chuyên Ngành Y Khoa và Thi thử B1/B2 VSTEP, có chấm điểm và giải thích chi tiết.",
};

export default function PlacementTestPage() {
  return (
    <>
      <PageHeader
        badge="Phòng thi thử trực tuyến 3 kỹ năng"
        title="Phòng Thi Thử Trình Độ"
        highlight="Nghe · Đọc · Viết"
        description="Kiểm tra toàn diện năng lực Tiếng Anh Chuyên Ngành Y Khoa hoặc B1/B2 VSTEP trong 15 phút với trình phát Audio chuẩn, giải thích chi tiết kèm transcript và chấm bài Viết qua Zalo."
        breadcrumbLabel="Test trình độ"
      />
      <ExamRoom />
    </>
  );
}
