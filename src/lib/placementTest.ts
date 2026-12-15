/**
 * Dữ liệu 2 bộ đề Mini Placement Test (mỗi bộ 8 câu trắc nghiệm có giải thích chi tiết).
 */

export type TestSetId = "medical" | "vstep";

export type QuizQuestion = {
  id: number;
  category: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
};

export type TestSet = {
  id: TestSetId;
  title: string;
  shortTitle: string;
  subtitle: string;
  duration: string;
  questions: QuizQuestion[];
};

export const TEST_SETS: Record<TestSetId, TestSet> = {
  medical: {
    id: "medical",
    title: "Test Tiếng Anh Chuyên Ngành Y Khoa",
    shortTitle: "Chuyên ngành Y Khoa",
    subtitle:
      "8 câu trắc nghiệm thực tế về thuật ngữ giải phẫu, triệu chứng lâm sàng, đọc hiểu bệnh án & hướng dẫn sử dụng thuốc.",
    duration: "5 phút",
    questions: [
      {
        id: 1,
        category: "Thuật ngữ giải phẫu",
        question:
          "Trong thuật ngữ y khoa, gốc từ 'hepat-' (như trong hepatitis, hepatomegaly) chỉ cơ quan nào?",
        options: ["Thận (Kidney)", "Gan (Liver)", "Tim (Heart)", "Phổi (Lung)"],
        correctIndex: 1,
        explanation:
          "Gốc từ Hy Lạp 'hepat-' mang nghĩa là gan. Vì vậy 'hepatitis' là viêm gan và 'hepatomegaly' là gan to.",
      },
      {
        id: 2,
        category: "Triệu chứng lâm sàng",
        question:
          "Bệnh nhân khai bị 'dyspnea' khi gắng sức. Thuật ngữ 'dyspnea' có nghĩa là gì?",
        options: [
          "Đau ngực dữ dội",
          "Khó thở",
          "Chóng mặt khi đứng dậy",
          "Khó nuốt thức ăn",
        ],
        correctIndex: 1,
        explanation:
          "Tiền tố 'dys-' (khó, bất thường) + '-pnea' (hô hấp) = khó thở (shortness of breath). Lưu ý phân biệt với 'dysphagia' (khó nuốt).",
      },
      {
        id: 3,
        category: "Đọc hiểu bệnh án",
        question:
          "Trong hồ sơ bệnh án tiếng Anh, mục 'CC: Chest pain radiating to the left arm for 2 hours' dùng chữ viết tắt 'CC' để chỉ nội dung nào?",
        options: [
          "Clinical Conclusion (Kết luận lâm sàng)",
          "Chief Complaint (Lý do nhập viện / Than phiền chính)",
          "Cardiac Care (Chăm sóc tim mạch)",
          "Current Condition (Tình trạng hiện tại)",
        ],
        correctIndex: 1,
        explanation:
          "Trong cấu trúc bệnh án tiếng Anh, 'CC' là viết tắt chuẩn của 'Chief Complaint' — lý do chính khiến bệnh nhân đến khám hoặc nhập viện.",
      },
      {
        id: 4,
        category: "Dược lâm sàng & đơn thuốc",
        question:
          "Trên đơn thuốc ghi: 'Amoxicillin 500 mg PO TID x 7 days'. Bệnh nhân cần uống thuốc như thế nào?",
        options: [
          "Uống 2 lần/ngày trong 7 ngày",
          "Uống 3 lần/ngày trong 7 ngày",
          "Tiêm tĩnh mạch 3 lần/ngày trong 7 ngày",
          "Uống 1 lần/ngày trước khi ngủ trong 7 ngày",
        ],
        correctIndex: 1,
        explanation:
          "'PO' (per os) là đường uống, còn 'TID' (ter in die) là 3 lần mỗi ngày. Vậy bệnh nhân uống 500 mg, ngày 3 lần trong 7 ngày.",
      },
      {
        id: 5,
        category: "Thuật ngữ bệnh học",
        question:
          "Hậu tố '-ectomy' trong 'appendectomy' hoặc 'cholecystectomy' diễn tả thủ thuật nào?",
        options: [
          "Phẫu thuật cắt bỏ",
          "Nội soi chẩn đoán",
          "Tình trạng viêm cấp tính",
          "Chọc hút dịch",
        ],
        correctIndex: 0,
        explanation:
          "Hậu tố '-ectomy' nghĩa là phẫu thuật cắt bỏ (surgical removal). 'Appendectomy' = cắt ruột thừa; 'cholecystectomy' = cắt túi mật.",
      },
      {
        id: 6,
        category: "Đọc hiểu tờ hướng dẫn thuốc",
        question:
          "Đọc đoạn trích hướng dẫn thuốc: 'Contraindicated in patients with severe renal impairment.' Câu này cảnh báo điều gì?",
        options: [
          "Khuyên dùng cho bệnh nhân suy thận nặng",
          "Chống chỉ định ở bệnh nhân suy thận nặng",
          "Cần giảm nửa liều ở bệnh nhân suy gan nặng",
          "Có thể gây tác dụng phụ nhẹ trên dạ dày",
        ],
        correctIndex: 1,
        explanation:
          "'Contraindicated' = chống chỉ định, 'severe renal impairment' = suy thận nặng ('renal' thuộc về thận).",
      },
      {
        id: 7,
        category: "Giao tiếp hỏi bệnh sử",
        question:
          "Khi muốn hỏi bệnh nhân có tiền sử dị ứng thuốc nào không, câu hỏi tự nhiên và chính xác nhất là gì?",
        options: [
          "Do you have any known drug allergies?",
          "Are you allergy with some medicines?",
          "Did your body reject pharmacy before?",
          "What medicine makes you sick history?",
        ],
        correctIndex: 0,
        explanation:
          "'Do you have any known drug allergies?' là mẫu câu chuẩn trong giao tiếp hỏi bệnh sử lâm sàng (History Taking).",
      },
      {
        id: 8,
        category: "Tiếng Anh học thuật (Abstract)",
        question:
          "Trong cấu trúc IMRaD của một bài báo y khoa, phần nào trình bày ngắn gọn mục tiêu, phương pháp, kết quả chính và kết luận của nghiên cứu?",
        options: ["Appendix", "Abstract", "References", "Acknowledgement"],
        correctIndex: 1,
        explanation:
          "'Abstract' (Tóm tắt) là phần mở đầu quan trọng nhất của bài báo khoa học, tóm lược trọn vẹn 4 phần Background/Objective, Methods, Results, Conclusions.",
      },
    ],
  },
  vstep: {
    id: "vstep",
    title: "Test Năng Lực B1 - B2 VSTEP",
    shortTitle: "Năng lực B1 - B2 VSTEP",
    subtitle:
      "8 câu trắc nghiệm đánh giá nhanh ngữ pháp, từ vựng học thuật và kỹ năng đọc hiểu theo chuẩn cấu trúc bài thi VSTEP.",
    duration: "5 phút",
    questions: [
      {
        id: 1,
        category: "Ngữ pháp (Thì & Mệnh đề)",
        question:
          "By the time the seminar starts tomorrow morning, the research team ______ all the clinical data.",
        options: [
          "will analyze",
          "will have analyzed",
          "has analyzed",
          "analyzed",
        ],
        correctIndex: 1,
        explanation:
          "Cấu trúc 'By the time + hiện tại đơn (chỉ tương lai), S + will have + V3/ed' (tương lai hoàn thành) diễn tả hành động hoàn tất trước một mốc trong tương lai.",
      },
      {
        id: 2,
        category: "Ngữ pháp (Câu điều kiện)",
        question:
          "If she ______ the VSTEP B2 certificate last month, she would have been eligible for the postgraduate program.",
        options: ["obtains", "obtained", "had obtained", "would obtain"],
        correctIndex: 2,
        explanation:
          "Đây là câu điều kiện loại 3 (trái với quá khứ 'last month'): If + S + had + V3/ed, S + would have + V3/ed.",
      },
      {
        id: 3,
        category: "Từ vựng B1-B2",
        question:
          "Regular exercise and a balanced diet can significantly ______ the risk of cardiovascular disease.",
        options: ["reduce", "refuse", "reject", "remove"],
        correctIndex: 0,
        explanation:
          "Collocation chuẩn trong học thuật và đề thi VSTEP là 'reduce the risk of + N' (giảm nguy cơ mắc...).",
      },
      {
        id: 4,
        category: "Liên từ & Mệnh đề nhượng bộ",
        question:
          "______ having a hectic clinical rotation schedule, Minh still dedicated an hour every evening to practicing VSTEP Speaking.",
        options: ["Although", "Despite", "Because", "However"],
        correctIndex: 1,
        explanation:
          "Sau chỗ trống là cụm V-ing ('having...'), cần giới từ chỉ sự nhượng bộ 'Despite' (= In spite of). 'Although' phải đi với mệnh đề (S + V).",
      },
      {
        id: 5,
        category: "Ngữ pháp (Mệnh đề quan hệ)",
        question:
          "The lecturer ______ workshop we attended yesterday specializes in academic writing for health sciences.",
        options: ["who", "whom", "whose", "which"],
        correctIndex: 2,
        explanation:
          "Sau chỗ trống là danh từ 'workshop' thuộc sở hữu của 'the lecturer', nên dùng đại từ quan hệ sở hữu 'whose'.",
      },
      {
        id: 6,
        category: "Từ vựng học thuật (Collocation)",
        question:
          "Participants are required to ______ strict confidentiality guidelines throughout the study.",
        options: ["adhere to", "consist of", "depend on", "result in"],
        correctIndex: 0,
        explanation:
          "'Adhere to + guidelines/rules' mang nghĩa tuân thủ nghiêm ngặt quy định — cụm từ rất hay xuất hiện ở trình độ B2 VSTEP.",
      },
      {
        id: 7,
        category: "Đọc hiểu VSTEP (Tìm ý chính)",
        question:
          "Đọc đoạn văn ngắn: 'While digital flashcards help learners memorize isolated vocabulary quickly, studies show that long-term retention improves markedly when words are practiced in authentic clinical contexts.' Ý chính của đoạn văn là gì?",
        options: [
          "Flashcard điện tử hoàn toàn không hiệu quả khi học từ vựng.",
          "Học từ vựng trong ngữ cảnh thực tế giúp ghi nhớ lâu hơn nhiều so với học rời rạc.",
          "Sinh viên y khoa không nên sử dụng ứng dụng học tiếng Anh.",
          "Chỉ cần học thuộc danh sách từ đơn lẻ là đủ để giao tiếp lâm sàng.",
        ],
        correctIndex: 1,
        explanation:
          "Đoạn văn công nhận flashcard giúp nhớ nhanh từ rời rạc, nhưng nhấn mạnh khả năng nhớ lâu ('long-term retention') tăng rõ rệt khi luyện trong ngữ cảnh thực tế ('authentic clinical contexts').",
      },
      {
        id: 8,
        category: "Đọc hiểu VSTEP (Từ đồng nghĩa)",
        question:
          "Trong câu ở Câu 7, từ 'markedly' có nghĩa gần nhất với từ nào sau đây?",
        options: ["slightly", "noticeably", "rarely", "accidentally"],
        correctIndex: 1,
        explanation:
          "'Markedly' = một cách rõ rệt, đáng kể, đồng nghĩa với 'noticeably' hoặc 'significantly'.",
      },
    ],
  },
};

export type LevelResult = {
  levelLabel: string;
  badgeColor: string;
  summary: string;
  recommendedCourse: string;
};

export function evaluateTestResult(
  testId: TestSetId,
  score: number,
): LevelResult {
  if (testId === "medical") {
    if (score <= 3) {
      return {
        levelLabel: "Cơ bản (Nền tảng Y khoa)",
        badgeColor: "bg-amber-100 text-amber-800",
        summary:
          "Bạn mới làm quen với hệ thống thuật ngữ Y khoa tiếng Anh. Xây lại gốc từ giải phẫu và mẫu câu lâm sàng cơ bản sẽ giúp bạn tiến bộ rất nhanh.",
        recommendedCourse: "Anh Văn Chuyên Ngành Y Khoa (Y - RHM - Dược)",
      };
    }
    if (score <= 6) {
      return {
        levelLabel: "Trung cấp (Ứng dụng khá)",
        badgeColor: "bg-medical-light text-medical-dark",
        summary:
          "Bạn đã nắm được nền tảng thuật ngữ quan trọng. Chỉ cần luyện thêm đọc hiểu case study, giao tiếp hỏi bệnh và kỹ năng viết Abstract là có thể tự tin thực chiến.",
        recommendedCourse: "Anh Văn Chuyên Ngành Y Khoa (Y - RHM - Dược)",
      };
    }
    return {
      levelLabel: "Khá giỏi (Sẵn sàng chuyên sâu)",
      badgeColor: "bg-emerald-100 text-emerald-800",
      summary:
        "Nền tảng tiếng Anh Y khoa của bạn rất tốt! Bạn có thể nâng tầm phản xạ giao tiếp hội thảo quốc tế hoặc hoàn thiện kỹ năng viết báo cáo khoa học / chứng chỉ B2 VSTEP.",
      recommendedCourse: "Tiếng Anh Giao Tiếp Ứng Dụng",
    };
  }

  // Bộ đề VSTEP
  if (score <= 3) {
    return {
      levelLabel: "Cơ bản (A2 – Tiền B1)",
      badgeColor: "bg-amber-100 text-amber-800",
      summary:
        "Bạn cần củng cố nhanh ngữ pháp nền tảng và từ vựng cốt lõi trước khi vào giai đoạn luyện đề cấp tốc để đảm bảo đạt chuẩn đầu ra B1/B2.",
      recommendedCourse: "Luyện Thi Chứng Chỉ B1 - B2 VSTEP Cấp Tốc",
    };
  }
  if (score <= 6) {
    return {
      levelLabel: "Trung cấp (Tiệm cận B1 – B2)",
      badgeColor: "bg-medical-light text-medical-dark",
      summary:
        "Bạn có nền tảng khá vững. Với lộ trình ôn trúng trọng tâm 4 kỹ năng và chiến lược phòng thi tại Wiser English, bạn hoàn toàn có thể đạt B1/B2 trong 1 khóa.",
      recommendedCourse: "Luyện Thi Chứng Chỉ B1 - B2 VSTEP Cấp Tốc",
    };
  }
  return {
    levelLabel: "Khá giỏi (Tiệm cận B2+)",
    badgeColor: "bg-emerald-100 text-emerald-800",
    summary:
      "Năng lực ngữ pháp và đọc hiểu của bạn rất ấn tượng! Chỉ cần rèn thêm cấu trúc Viết & Nói theo tiêu chí chấm điểm VSTEP là bạn tự tin chốt chứng chỉ B2 điểm cao.",
    recommendedCourse: "Luyện Thi Chứng Chỉ B1 - B2 VSTEP Cấp Tốc",
  };
}
