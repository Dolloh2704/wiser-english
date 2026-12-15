/**
 * Dữ liệu bài viết & tài liệu kiến thức Y khoa dùng chung cho /tai-lieu và /tai-lieu/[slug].
 */

export type ArticleCategory =
  | "thuat-ngu-y-khoa"
  | "luyen-thi-vstep"
  | "nghien-cuu-khoa-hoc";

export type Article = {
  slug: string;
  category: ArticleCategory;
  tag: string;
  readTime: string;
  publishedAt: string;
  author: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  pdfName: string;
  keyTakeaways: string[];
  sections: { heading: string; content: string }[];
};

export const ARTICLE_CATEGORIES: {
  id: "all" | ArticleCategory;
  label: string;
}[] = [
  { id: "all", label: "Tất cả tài liệu" },
  { id: "thuat-ngu-y-khoa", label: "Thuật ngữ Y Khoa" },
  { id: "luyen-thi-vstep", label: "Luyện thi VSTEP" },
  { id: "nghien-cuu-khoa-hoc", label: "Nghiên cứu khoa học" },
];

export const ARTICLES: Article[] = [
  {
    slug: "300-thuat-ngu-y-khoa",
    category: "thuat-ngu-y-khoa",
    tag: "Thuật ngữ Y Khoa",
    readTime: "6 phút đọc",
    publishedAt: "Cập nhật 2026",
    author: "Đội ngũ Giảng viên Wiser English",
    title:
      "Tổng hợp 300+ Thuật ngữ Tiếng Anh Chuyên ngành Y Khoa theo từng chuyên khoa (Nội - Ngoại - Sản - Nhi)",
    excerpt:
      "Hệ thống hóa từ vựng lâm sàng cốt lõi theo 4 chuyên khoa lớn kèm phiên âm và mẹo ghép gốc từ Latin – Hy Lạp giúp nhớ nhanh gấp 3 lần.",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Ống nghe y tế và máy tính học thuật ngữ tiếng Anh y khoa",
    pdfName: "PDF 300+ Thuật ngữ Y Khoa (Nội - Ngoại - Sản - Nhi)",
    keyTakeaways: [
      "Nội khoa (Internal Medicine): hypertension, arrhythmia, dyspnea, edema, gastritis...",
      "Ngoại khoa (Surgery): appendectomy, laparoscopy, suture, hemorrhage, anesthesia...",
      "Sản phụ khoa (OB/GYN): prenatal, cesarean section, eclampsia, placenta previa...",
      "Nhi khoa (Pediatrics): febrile seizure, immunization, jaundice, bronchiolitis...",
    ],
    sections: [
      {
        heading: "1. Quy tắc 3 thành phần giúp giải mã 80% thuật ngữ Y khoa",
        content:
          "Thay vì học vẹt từng từ rời rạc, hãy tách từ thành Tiền tố (Prefix – chỉ vị trí/mức độ như hyper-, brady-, dys-), Gốc từ (Root – chỉ cơ quan như cardi-, nephr-, hepat-) và Hậu tố (Suffix – chỉ bệnh lý/thủ thuật như -itis, -ectomy, -scopy).",
      },
      {
        heading: "2. Cách ôn thuật ngữ gắn liền với đi lâm sàng",
        content:
          "Mỗi ngày đi buồng chỉ cần chọn 5 triệu chứng hoặc chẩn đoán gặp trên bệnh án thật, tra cụm tiếng Anh tương ứng và đặt 1 câu giao tiếp ngắn. Sau 1 học kỳ bạn sẽ làm chủ trọn bộ 300+ thuật ngữ trọng tâm.",
      },
      {
        heading: "3. Tránh nhầm lẫn các cặp từ dễ sai trong bệnh án",
        content:
          "Chú ý phân biệt các cặp thuật ngữ phát âm gần giống nhau nhưng khác nghĩa hoàn toàn như dysphagia (khó nuốt) vs. dysphasia (rối loạn ngôn ngữ), ileum (hồi tràng) vs. ilium (xương cánh chậu), hay hypotension (hạ huyết áp) vs. hypertension (tăng huyết áp).",
      },
    ],
  },
  {
    slug: "lo-trinh-vstep-4-tuan",
    category: "luyen-thi-vstep",
    tag: "Luyện thi VSTEP",
    readTime: "5 phút đọc",
    publishedAt: "Cập nhật 2026",
    author: "Đội ngũ Giảng viên Wiser English",
    title:
      "Lộ trình ôn thi đậu B1 - B2 VSTEP trong 4 tuần dành cho sinh viên Y Dược bận đi lâm sàng",
    excerpt:
      "Chiến lược phân bổ 45 phút mỗi tối sau giờ trực viện để tối ưu điểm số 4 kỹ năng Nghe – Nói – Đọc – Viết và chốt chứng chỉ đúng hạn xét tốt nghiệp.",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Lớp học luyện thi chứng chỉ B1 B2 VSTEP",
    pdfName: "PDF Lộ trình & Bộ đề mẫu B1-B2 VSTEP 4 tuần",
    keyTakeaways: [
      "Tuần 1: Nắm cấu trúc đề & công thức viết thư (Task 1) + dàn ý bài luận (Task 2).",
      "Tuần 2: Luyện Speaking 3 phần theo khung trả lời chuẩn, dễ áp dụng mọi chủ đề.",
      "Tuần 3: Chiến lược Skimming – Scanning bài Đọc và bắt từ khóa bài Nghe.",
      "Tuần 4: Giải 4 đề Full Test bấm giờ chuẩn như thi thật trên máy tính.",
    ],
    sections: [
      {
        heading: "1. Tập trung vào 2 kỹ năng kéo điểm nhanh nhất: Viết & Nói",
        content:
          "Sinh viên Y Dược thường có tư duy logic tốt nhưng ít thời gian ôn. Việc nắm chắc bộ khung câu mở bài, phát triển ý và từ nối học thuật cho Writing & Speaking giúp bạn tăng 1.5–2.0 điểm chỉ sau 2 tuần.",
      },
      {
        heading: "2. Quản lý thời gian phòng thi hiệu quả",
        content:
          "VSTEP tính điểm trung bình cộng 4 kỹ năng (đạt B1 từ 4.0/10, B2 từ 6.0/10). Do đó đừng sa đà quá lâu vào một câu Reading khó; hãy giữ nhịp ổn định để hoàn thành trọn vẹn bài thi.",
      },
      {
        heading: "3. Luyện tập trên giao diện máy tính trước ngày thi",
        content:
          "Vì kỳ thi VSTEP thực hiện hoàn toàn trên máy tính (gồm cả thu âm Speaking và gõ bài Writing), hãy dành ít nhất 1 tuần cuối luyện gõ không dùng tự động sửa lỗi chính tả để tránh bỡ ngỡ.",
      },
    ],
  },
  {
    slug: "cau-truc-viet-abstract",
    category: "nghien-cuu-khoa-hoc",
    tag: "Nghiên cứu khoa học",
    readTime: "7 phút đọc",
    publishedAt: "Cập nhật 2026",
    author: "Đội ngũ Giảng viên Wiser English",
    title:
      "Cấu trúc viết Abstract báo cáo nghiên cứu khoa học bằng tiếng Anh chuẩn tạp chí quốc tế",
    excerpt:
      "Hướng dẫn từng bước viết phần Tóm tắt (Abstract) chuẩn IMRaD súc tích 200–300 từ, tránh các lỗi diễn đạt Việt – Anh thường gặp của bác sĩ trẻ.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Bác sĩ phân tích dữ liệu hình ảnh phục vụ báo cáo nghiên cứu y khoa",
    pdfName: "PDF Mẫu câu & Checklist viết Abstract chuẩn quốc tế",
    keyTakeaways: [
      "Background / Objective (1–2 câu): Nêu khoảng trống nghiên cứu và mục tiêu rõ ràng.",
      "Methods (2–3 câu): Thiết kế nghiên cứu, cỡ mẫu, thời gian, phương pháp phân tích.",
      "Results (3–4 câu): Số liệu chính kèm giá trị p-value / khoảng tin cậy 95% CI.",
      "Conclusions (1–2 câu): Khẳng định ý nghĩa lâm sàng, không suy diễn quá dữ liệu.",
    ],
    sections: [
      {
        heading: "1. Quy tắc dùng thì động từ chuẩn trong Abstract",
        content:
          "Dùng Hiện tại đơn cho kiến thức đã được công nhận (Background) và kết luận chung; dùng Quá khứ đơn khi mô tả quy trình đã thực hiện (Methods) và kết quả thu được (Results).",
      },
      {
        heading: "2. Checklist rà soát trước khi gửi bài",
        content:
          "Kiểm tra giới hạn số từ (thường 250 từ), viết đầy đủ cụm từ ở lần xuất hiện đầu tiên trước khi viết tắt, không trích dẫn tài liệu tham khảo trong Abstract và đảm bảo số liệu khớp hoàn toàn với phần toàn văn.",
      },
      {
        heading: "3. Các mẫu câu học thuật ăn điểm với ban phản biện",
        content:
          "Sử dụng cấu trúc khách quan như 'A cross-sectional study was conducted among...', 'Multivariable logistic regression revealed that...', và 'These findings underscore the need for...' để nâng tầm văn phong học thuật.",
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
