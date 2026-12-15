/**
 * Dữ liệu các khóa học của Wiser English.
 * Chỉnh sửa nội dung tại đây để cập nhật cả thẻ khóa học lẫn Popup giáo trình.
 */

export type CourseCategory = "y-khoa" | "luyen-thi" | "giao-tiep";

export type CurriculumPhase = {
  sessions: string;
  title: string;
  topics: string[];
};

export type Course = {
  id: string;
  category: CourseCategory;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  summary: string;
  badge?: string;
  duration: string;
  schedule: string;
  price: string;
  priceNote?: string;
  promo?: string;
  highlights: string[];
  curriculum: CurriculumPhase[];
  audience: string[];
  outcome: string;
};

export const COURSE_TABS: { id: "all" | CourseCategory; label: string }[] = [
  { id: "all", label: "Tất cả khóa học" },
  { id: "y-khoa", label: "Anh văn Chuyên ngành Y" },
  { id: "luyen-thi", label: "Luyện thi VSTEP & TOEIC" },
  { id: "giao-tiep", label: "Tiếng Anh Giao tiếp" },
];

export const COURSES: Course[] = [
  {
    id: "anh-van-y-khoa",
    category: "y-khoa",
    categoryLabel: "Anh văn Chuyên ngành Y",
    title: "Anh Văn Chuyên Ngành Y Khoa (Y - RHM - Dược)",
    shortTitle: "Anh Văn Chuyên Ngành Y Khoa",
    summary:
      "Khóa học trọng tâm giúp bạn đọc hiểu tài liệu, giao tiếp lâm sàng và viết báo cáo khoa học bằng tiếng Anh.",
    badge: "Best Seller",
    duration: "12 buổi",
    schedule: "19:30 - 21:00 (Thứ 3, 5, CN)",
    price: "1.500.000đ",
    priceNote: "Học phí ưu đãi",
    highlights: [
      "Từ vựng giải phẫu & lâm sàng",
      "Đọc hiểu bệnh án / case study",
      "Giao tiếp y khoa với bệnh nhân & đồng nghiệp",
      "Hướng dẫn viết Abstract báo cáo khoa học",
    ],
    curriculum: [
      {
        sessions: "Buổi 1 – 3",
        title: "Nền tảng thuật ngữ & giải phẫu",
        topics: [
          "Cấu tạo thuật ngữ y khoa: tiền tố, hậu tố, gốc từ Latin – Hy Lạp",
          "Từ vựng giải phẫu các hệ cơ quan chính",
          "Phát âm chuẩn thuật ngữ y khoa thường gặp",
        ],
      },
      {
        sessions: "Buổi 4 – 6",
        title: "Bệnh học & đọc hiểu bệnh án",
        topics: [
          "Triệu chứng, chẩn đoán và điều trị bằng tiếng Anh",
          "Đọc hiểu bệnh án, case study lâm sàng",
          "Điền và đọc medical form, phiếu xét nghiệm, đơn thuốc",
        ],
      },
      {
        sessions: "Buổi 7 – 9",
        title: "Giao tiếp y khoa thực chiến",
        topics: [
          "Hỏi bệnh sử (history taking) & khám lâm sàng",
          "Giải thích chẩn đoán, hướng dẫn dùng thuốc cho bệnh nhân",
          "Trao đổi chuyên môn, bàn giao ca với đồng nghiệp",
        ],
      },
      {
        sessions: "Buổi 10 – 12",
        title: "Viết khoa học & tổng kết",
        topics: [
          "Cấu trúc Abstract chuẩn IMRaD",
          "Văn phong học thuật trong báo cáo khoa học",
          "Thực hành viết Abstract & ôn tập tổng kết khóa",
        ],
      },
    ],
    audience: [
      "Sinh viên Y đa khoa, Răng Hàm Mặt, Dược",
      "Sinh viên cần qua học phần Anh văn chuyên ngành",
      "Bác sĩ trẻ, nghiên cứu sinh cần viết báo cáo khoa học",
      "Điều dưỡng, kỹ thuật viên, nhân viên y tế",
    ],
    outcome:
      "Tự tin đọc tài liệu chuyên ngành, giao tiếp lâm sàng cơ bản và tự viết Abstract cho báo cáo khoa học.",
  },
  {
    id: "vstep-b1-b2",
    category: "luyen-thi",
    categoryLabel: "Luyện thi VSTEP",
    title: "Luyện Thi Chứng Chỉ B1 - B2 VSTEP Cấp Tốc",
    shortTitle: "Luyện Thi B1 - B2 VSTEP Cấp Tốc",
    summary:
      "Cam kết đầu ra chuẩn Bộ GD&ĐT cho sinh viên Y Dược xét tốt nghiệp & sau đại học.",
    duration: "12 buổi",
    schedule: "Xếp lớp theo lịch khai giảng",
    price: "Liên hệ",
    priceNote: "Nhận học phí ưu đãi",
    promo: "Giảm ngay 500.000đ khi đăng ký combo cùng khóa Y khoa",
    highlights: [
      "Cam kết đầu ra B1/B2 chuẩn Bộ GD&ĐT",
      "Ôn trúng trọng tâm 4 kỹ năng Nghe – Nói – Đọc – Viết",
      "Luyện đề sát cấu trúc bài thi VSTEP",
      "Phù hợp xét tốt nghiệp & thi sau đại học",
    ],
    curriculum: [
      {
        sessions: "Buổi 1 – 3",
        title: "Làm quen cấu trúc đề & kiểm tra đầu vào",
        topics: [
          "Phân tích cấu trúc, thang điểm bài thi VSTEP",
          "Kiểm tra đầu vào, xây dựng mục tiêu cá nhân",
          "Hệ thống ngữ pháp trọng tâm bậc 3 – 4",
        ],
      },
      {
        sessions: "Buổi 4 – 6",
        title: "Chiến lược Nghe & Đọc",
        topics: [
          "Kỹ thuật nghe bắt từ khóa, đoán đáp án",
          "Kỹ năng skimming – scanning cho bài đọc dài",
          "Mở rộng từ vựng theo chủ đề thường gặp",
        ],
      },
      {
        sessions: "Buổi 7 – 9",
        title: "Chinh phục Viết & Nói",
        topics: [
          "Viết thư (Task 1) và bài luận (Task 2) theo dàn ý chuẩn",
          "Nói 3 phần: tương tác xã hội, thảo luận giải pháp, phát triển chủ đề",
          "Sửa bài chi tiết từng học viên",
        ],
      },
      {
        sessions: "Buổi 10 – 12",
        title: "Luyện đề tổng hợp & thi thử",
        topics: [
          "Luyện đề hoàn chỉnh theo thời gian thật",
          "Thi thử, chấm điểm và nhận xét cá nhân",
          "Chiến lược phân bổ thời gian & tâm lý phòng thi",
        ],
      },
    ],
    audience: [
      "Sinh viên Y Dược cần chứng chỉ B1/B2 để xét tốt nghiệp",
      "Học viên chuẩn bị thi cao học, chuyên khoa, nội trú",
      "Người đi làm cần chuẩn hóa chứng chỉ ngoại ngữ",
    ],
    outcome:
      "Đạt chứng chỉ B1/B2 VSTEP theo mục tiêu, đáp ứng chuẩn đầu ra tốt nghiệp và sau đại học.",
  },
  {
    id: "toeic-4-ky-nang",
    category: "luyen-thi",
    categoryLabel: "Luyện thi TOEIC",
    title: "Luyện Thi TOEIC 4 Kỹ Năng Thực Chiến",
    shortTitle: "Luyện Thi TOEIC 4 Kỹ Năng",
    summary:
      "Lộ trình tinh gọn từ mất gốc đến 650+, luyện đề sát cấu trúc thi thật.",
    duration: "12 buổi",
    schedule: "Xếp lớp theo lịch khai giảng",
    price: "Liên hệ",
    priceNote: "Nhận học phí ưu đãi",
    highlights: [
      "Lộ trình từ mất gốc đến 650+",
      "Luyện đề sát cấu trúc thi thật",
      "Đầy đủ 4 kỹ năng Listening – Reading – Speaking – Writing",
      "Mẹo làm bài & quản lý thời gian hiệu quả",
    ],
    curriculum: [
      {
        sessions: "Buổi 1 – 3",
        title: "Lấy lại gốc & nắm cấu trúc đề",
        topics: [
          "Tổng quan đề thi TOEIC 4 kỹ năng",
          "Ngữ pháp nền tảng: thì, từ loại, câu bị động",
          "Từ vựng chủ đề công sở, y tế, dịch vụ",
        ],
      },
      {
        sessions: "Buổi 4 – 6",
        title: "Listening chuyên sâu",
        topics: [
          "Part 1 – 2: mô tả tranh, hỏi – đáp",
          "Part 3 – 4: hội thoại & bài nói ngắn",
          "Kỹ thuật đọc trước câu hỏi, bắt từ khóa",
        ],
      },
      {
        sessions: "Buổi 7 – 9",
        title: "Reading & Writing",
        topics: [
          "Part 5 – 7: điền từ, đọc hiểu đoạn văn",
          "Viết câu mô tả tranh, trả lời email",
          "Viết bài luận nêu quan điểm",
        ],
      },
      {
        sessions: "Buổi 10 – 12",
        title: "Speaking & luyện đề thực chiến",
        topics: [
          "Đọc to, mô tả tranh, trả lời câu hỏi, trình bày quan điểm",
          "Luyện đề full test theo thời gian thật",
          "Chữa đề chi tiết, tối ưu điểm số",
        ],
      },
    ],
    audience: [
      "Người mất gốc muốn đạt TOEIC 650+",
      "Sinh viên cần chứng chỉ TOEIC để tốt nghiệp",
      "Người đi làm cần TOEIC cho hồ sơ xin việc, thăng tiến",
    ],
    outcome:
      "Nắm vững chiến lược làm bài 4 kỹ năng và tự tin chinh phục mục tiêu TOEIC 650+.",
  },
  {
    id: "giao-tiep-ung-dung",
    category: "giao-tiep",
    categoryLabel: "Tiếng Anh Giao tiếp",
    title: "Tiếng Anh Giao Tiếp Ứng Dụng",
    shortTitle: "Tiếng Anh Giao Tiếp Ứng Dụng",
    summary:
      "Phản xạ tự tin trong môi trường bệnh viện, phòng khám và hội thảo quốc tế.",
    duration: "12 buổi",
    schedule: "Xếp lớp theo lịch khai giảng",
    price: "Liên hệ",
    priceNote: "Nhận học phí ưu đãi",
    highlights: [
      "Phản xạ nhanh qua tình huống thực tế",
      "Giao tiếp tại bệnh viện & phòng khám",
      "Thuyết trình, hỏi – đáp tại hội thảo quốc tế",
      "Chỉnh phát âm & ngữ điệu tự nhiên",
    ],
    curriculum: [
      {
        sessions: "Buổi 1 – 3",
        title: "Phát âm & phản xạ cơ bản",
        topics: [
          "Chỉnh phát âm, trọng âm và ngữ điệu",
          "Giới thiệu bản thân, công việc, chuyên ngành",
          "Mẫu câu giao tiếp hằng ngày thông dụng",
        ],
      },
      {
        sessions: "Buổi 4 – 6",
        title: "Giao tiếp tại bệnh viện & phòng khám",
        topics: [
          "Tiếp đón, hướng dẫn bệnh nhân nước ngoài",
          "Hỏi thăm triệu chứng, đặt lịch hẹn",
          "Xử lý tình huống khẩn cấp đơn giản",
        ],
      },
      {
        sessions: "Buổi 7 – 9",
        title: "Giao tiếp chuyên nghiệp",
        topics: [
          "Trao đổi qua điện thoại, email, họp trực tuyến",
          "Làm việc với chuyên gia, đối tác nước ngoài",
          "Diễn đạt quan điểm, đàm phán cơ bản",
        ],
      },
      {
        sessions: "Buổi 10 – 12",
        title: "Thuyết trình & hội thảo quốc tế",
        topics: [
          "Cấu trúc bài thuyết trình khoa học",
          "Kỹ năng hỏi – đáp, phản biện tại hội thảo",
          "Thực hành thuyết trình cuối khóa",
        ],
      },
    ],
    audience: [
      "Bác sĩ, điều dưỡng làm việc với bệnh nhân nước ngoài",
      "Nhân viên y tế chuẩn bị tham dự hội thảo quốc tế",
      "Sinh viên muốn cải thiện phản xạ giao tiếp",
    ],
    outcome:
      "Giao tiếp tự tin, phản xạ tự nhiên trong môi trường y tế và học thuật quốc tế.",
  },
];
