import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import RegistrationSection from "@/components/RegistrationSection";

export const metadata: Metadata = {
  title: "Liên Hệ, Đăng Ký Học Thử & Bản Đồ Cần Thơ",
  description:
    "Đăng ký tư vấn lộ trình, học thử miễn phí tại Wiser English - Số 30, đường B18, KDC 91B, Quận Ninh Kiều, TP. Cần Thơ. Hotline / Zalo: 076 680 0668.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        badge="Tư vấn & Ghi danh"
        title="Đăng Ký Tư Vấn,"
        highlight="Học Thử & Liên Hệ"
        description="Ghé trực tiếp cơ sở KDC 91B, Ninh Kiều, Cần Thơ hoặc để lại thông tin bên dưới để nhận lộ trình học cá nhân hóa qua Zalo trong 15 phút."
        breadcrumbLabel="Liên hệ"
      />
      <RegistrationSection />
    </>
  );
}
