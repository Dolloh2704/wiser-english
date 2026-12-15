import type { Metadata } from "next";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Cổng Quản Trị Admin",
  description:
    "Hệ thống quản trị Wiser English Cần Thơ: quản lý danh sách tư vấn, chấm bài Test Writing, học phí khóa học và lịch khai giảng.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
