/**
 * CÔNG TẮC BẬT / TẮT SEO (GOOGLE INDEX)
 * - `false`: Chế độ bản Demo -> xuất thẻ <meta name="robots" content="noindex, nofollow">
 * - `true` : Chế độ Ra mắt chính thức -> cho phép Google lập chỉ mục (index, follow)
 *
 * Khi khách chốt dự án, chỉ cần đổi thành `true` và deploy lại lên Vercel.
 */
export const ENABLE_SEO_INDEXING = false;

/**
 * Thông tin chung của trung tâm Wiser English.
 * Chỉnh sửa tại đây để cập nhật đồng bộ trên toàn website.
 */
export const SITE = {
  name: "Wiser English",
  fullName: "Wiser English - Anh Văn Chuyên Ngành Y Khoa",
  tagline: "Anh Văn Y Khoa",
  slogan: "Wiser Everyday!",
  address:
    "Số 30, đường B18, Khu dân cư 91B, Quận Ninh Kiều, TP. Cần Thơ",
  serviceArea: "Cần Thơ, Vị Thanh, Hậu Giang, Vĩnh Long & Online",
  hotline: "076 680 0668",
  hotlineRaw: "0766800668",
  email: "wiserenglishcantho@gmail.com",
  fanpageName: "Wiser English - Anh Văn Chuyên Ngành Y Khoa",
  // TODO: thay bằng đường dẫn Fanpage chính thức khi có
  fanpageUrl:
    "https://www.facebook.com/search/top?q=Wiser%20English%20-%20Anh%20V%C4%83n%20Chuy%C3%AAn%20Ng%C3%A0nh%20Y%20Khoa",
} as const;

export const NAV_LINKS = [
  { label: "Về chúng tôi", href: "#ve-chung-toi" },
  { label: "Khóa học", href: "#khoa-hoc" },
  { label: "Lịch khai giảng", href: "#lich-khai-giang" },
  { label: "Test trình độ", href: "#test-trinh-do" },
  { label: "Biên phiên dịch", href: "#bien-phien-dich" },
  { label: "Tài liệu", href: "#tai-lieu" },
] as const;

export const REGISTER_HREF = "#dang-ky";
