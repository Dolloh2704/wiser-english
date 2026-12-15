/**
 * Dữ liệu 2 bộ đề Phòng Thi Thử Đa Kỹ Năng (10 câu trắc nghiệm: 3 Nghe + 7 Đọc/Từ vựng + 1 đề Viết tự luận).
 */

export type TestSetId = "medical" | "vstep";
export type QuestionSkill = "listening" | "reading";

export type QuizQuestion = {
  id: number;
  skill: QuestionSkill;
  category: string;
  /** Chỉ có ở phần Listening (đọc bằng Web Speech API & hiện transcript sau khi nộp bài) */
  audioTitle?: string;
  audioScript?: string;
  audioLang?: "en-US" | "en-GB";
  /** Đoạn đọc ngắn đi kèm nếu có */
  passage?: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
};

export type WritingPrompt = {
  title: string;
  instruction: string;
  minWords: number;
  maxWords: number;
  hints: string[];
};

export type TestSet = {
  id: TestSetId;
  title: string;
  shortTitle: string;
  targetAudience: string;
  subtitle: string;
  durationSeconds: number;
  questions: QuizQuestion[];
  writing: WritingPrompt;
};

export const EXAM_DURATION_SECONDS = 15 * 60; // 15:00

export const TEST_SETS: Record<TestSetId, TestSet> = {
  medical: {
    id: "medical",
    title: "Đánh giá Năng lực Tiếng Anh Chuyên Ngành Y Khoa",
    shortTitle: "Chuyên ngành Y Khoa",
    targetAudience: "Dành cho SV Y / RHM / Dược & Bác sĩ",
    subtitle:
      "3 câu Nghe hội thoại lâm sàng, 7 câu Từ vựng giải phẫu – Đọc hiểu bệnh án & đơn thuốc, và 1 bài Viết tóm tắt ca bệnh.",
    durationSeconds: EXAM_DURATION_SECONDS,
    questions: [
      // ===== PHẦN 1: LISTENING (3 câu) =====
      {
        id: 1,
        skill: "listening",
        category: "Listening · Hỏi bệnh sử hô hấp",
        audioTitle: "Đoạn hội thoại lâm sàng #1 (Bác sĩ & Bệnh nhân)",
        audioLang: "en-US",
        audioScript:
          "Doctor: Good morning, Mrs. Lan. What brings you to the clinic today? Patient: Good morning, doctor. I have had a persistent dry cough and shortness of breath when climbing stairs for the past five days. I also noticed a mild fever last night.",
        question:
          "Theo đoạn hội thoại vừa nghe, triệu chứng nào bệnh nhân đã gặp trong 5 ngày qua?",
        options: [
          "Đau bụng dữ dội và buồn nôn",
          "Ho khan kéo dài và khó thở khi leo cầu thang",
          "Đau đầu nửa bên và mờ mắt",
          "Phát ban đỏ toàn thân sau khi uống thuốc",
        ],
        correctIndex: 1,
        explanation:
          "Bệnh nhân nói: 'I have had a persistent dry cough and shortness of breath when climbing stairs for the past five days' (ho khan kéo dài và khó thở khi leo cầu thang trong 5 ngày qua).",
      },
      {
        id: 2,
        skill: "listening",
        category: "Listening · Dặn dò liều thuốc",
        audioTitle: "Đoạn hội thoại lâm sàng #2 (Dược sĩ tư vấn đơn thuốc)",
        audioLang: "en-GB",
        audioScript:
          "Pharmacist: Please take one 500 milligram tablet of Amoxicillin three times a day after meals for seven days. Even if you feel better after three days, do not stop taking the antibiotic early.",
        question:
          "Dược sĩ nhấn mạnh lưu ý quan trọng nào cho bệnh nhân khi dùng Amoxicillin?",
        options: [
          "Uống thuốc lúc bụng đói vào buổi sáng",
          "Ngưng thuốc ngay sau 3 ngày nếu thấy đỡ",
          "Uống 3 lần/ngày sau ăn và không tự ý ngưng thuốc sớm dù đã thấy khỏe hơn",
          "Chỉ uống 1 viên duy nhất trước khi đi ngủ",
        ],
        correctIndex: 2,
        explanation:
          "Dược sĩ dặn uống 3 lần/ngày sau bữa ăn trong 7 ngày và lưu ý: 'Even if you feel better after three days, do not stop taking the antibiotic early.'",
      },
      {
        id: 3,
        skill: "listening",
        category: "Listening · Bàn giao ca trực",
        audioTitle: "Đoạn hội thoại lâm sàng #3 (Bàn giao bệnh nhân cấp cứu)",
        audioLang: "en-US",
        audioScript:
          "Nurse: Doctor, the patient in bed four has a blood pressure of 160 over 100 and a heart rate of 112 beats per minute. He is allergic to penicillin, so please avoid prescribing beta-lactam antibiotics.",
        question:
          "Thông tin cảnh báo quan trọng nào điều dưỡng đã nhắc bác sĩ về bệnh nhân giường số 4?",
        options: [
          "Bệnh nhân bị hạ huyết áp nghiêm trọng",
          "Bệnh nhân bị dị ứng với penicillin",
          "Bệnh nhân vừa mới ăn sáng trước khi phẫu thuật",
          "Bệnh nhân từ chối làm xét nghiệm máu",
        ],
        correctIndex: 1,
        explanation:
          "Điều dưỡng báo cáo: 'He is allergic to penicillin, so please avoid prescribing beta-lactam antibiotics' (bệnh nhân dị ứng với penicillin).",
      },

      // ===== PHẦN 2: READING & VOCABULARY (7 câu) =====
      {
        id: 4,
        skill: "reading",
        category: "Từ vựng giải phẫu",
        question:
          "Trong thuật ngữ y khoa, gốc từ 'hepat-' (như trong hepatitis, hepatomegaly) chỉ cơ quan nào?",
        options: ["Thận (Kidney)", "Gan (Liver)", "Tim (Heart)", "Phổi (Lung)"],
        correctIndex: 1,
        explanation:
          "Gốc từ Hy Lạp 'hepat-' mang nghĩa là gan. Vì vậy 'hepatitis' là viêm gan và 'hepatomegaly' là gan to.",
      },
      {
        id: 5,
        skill: "reading",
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
          "Tiền tố 'dys-' (khó, bất thường) + '-pnea' (hô hấp) = khó thở (shortness of breath). Phân biệt với 'dysphagia' (khó nuốt).",
      },
      {
        id: 6,
        skill: "reading",
        category: "Đọc hiểu bệnh án",
        passage:
          "ER Note — CC: Crushing chest pain radiating to the left arm for 2 hours. PMH: Hypertension, Type 2 Diabetes Mellitus.",
        question:
          "Trong trích đoạn bệnh án trên, hai chữ viết tắt 'CC' và 'PMH' lần lượt mang nghĩa là gì?",
        options: [
          "Clinical Care & Primary Medical Hospital",
          "Chief Complaint (Lý do nhập viện) & Past Medical History (Tiền sử bệnh)",
          "Cardiac Check & Patient Medicine History",
          "Current Condition & Post-Medical Health",
        ],
        correctIndex: 1,
        explanation:
          "'CC' = Chief Complaint (lý do chính đến khám/nhập viện) và 'PMH' = Past Medical History (tiền sử bệnh lý).",
      },
      {
        id: 7,
        skill: "reading",
        category: "Đọc hiểu đơn thuốc",
        question:
          "Trên đơn thuốc ghi: 'Metformin 500 mg PO BID with meals'. Bệnh nhân dùng thuốc như thế nào?",
        options: [
          "Uống 2 lần/ngày cùng bữa ăn",
          "Uống 3 lần/ngày trước khi ăn",
          "Tiêm bắp 2 lần/ngày",
          "Uống 1 lần/ngày trước khi ngủ",
        ],
        correctIndex: 0,
        explanation:
          "'PO' (per os) = đường uống; 'BID' (bis in die) = 2 lần mỗi ngày; 'with meals' = uống cùng bữa ăn.",
      },
      {
        id: 8,
        skill: "reading",
        category: "Thuật ngữ ngoại khoa",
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
        id: 9,
        skill: "reading",
        category: "Tờ hướng dẫn sử dụng thuốc",
        passage:
          "Warning: This medication is contraindicated in patients with severe renal impairment and should be used with caution during pregnancy.",
        question: "Đoạn cảnh báo trong tờ hướng dẫn thuốc trên có nghĩa là gì?",
        options: [
          "Khuyên dùng liều cao cho bệnh nhân suy thận nặng",
          "Chống chỉ định ở bệnh nhân suy thận nặng và cần thận trọng khi mang thai",
          "An toàn tuyệt đối cho phụ nữ có thai",
          "Chỉ dùng cho bệnh nhân suy gan cấp",
        ],
        correctIndex: 1,
        explanation:
          "'Contraindicated' = chống chỉ định, 'severe renal impairment' = suy thận nặng, 'used with caution during pregnancy' = thận trọng khi mang thai.",
      },
      {
        id: 10,
        skill: "reading",
        category: "Nghiên cứu khoa học (IMRaD)",
        question:
          "Trong cấu trúc bài báo y khoa chuẩn quốc tế, phần nào tóm tắt súc tích mục tiêu, phương pháp, kết quả chính và kết luận của nghiên cứu?",
        options: ["Appendix", "Abstract", "References", "Acknowledgement"],
        correctIndex: 1,
        explanation:
          "'Abstract' (Tóm tắt) là phần mở đầu quan trọng nhất của bài báo khoa học, tóm lược trọn vẹn 4 phần Background/Objective, Methods, Results, Conclusions.",
      },
    ],
    writing: {
      title: "Tóm tắt bệnh án cấp cứu bằng tiếng Anh",
      instruction:
        "Tình huống lâm sàng: Một bệnh nhân nam 58 tuổi nhập viện cấp cứu vì đau thắt ngực trái lan lên vai trái kéo dài 2 giờ, kèm khó thở và vã mồ hôi. Hãy viết một đoạn tóm tắt ngắn (50–120 từ) bằng tiếng Anh mô tả lý do nhập viện, triệu chứng chính và 2 bước xử trí ban đầu.",
      minWords: 50,
      maxWords: 120,
      hints: [
        "Gợi ý từ vựng: presented with, radiating to, dyspnea, diaphoresis, obtain an ECG, cardiac troponin.",
        "Giảng viên Wiser English sẽ chấm điểm & góp ý chi tiết bài viết này qua Zalo cho bạn.",
      ],
    },
  },

  vstep: {
    id: "vstep",
    title: "Thi thử Chuẩn Đầu Ra B1 - B2 VSTEP",
    shortTitle: "Chuẩn đầu ra B1 - B2 VSTEP",
    targetAudience: "Dành cho SV xét tốt nghiệp & Sau đại học",
    subtitle:
      "3 câu Nghe thông báo & hội thoại chuẩn VSTEP, 7 câu Ngữ pháp – Từ vựng – Đọc hiểu B1/B2, và 1 bài Viết đoạn văn ngắn.",
    durationSeconds: EXAM_DURATION_SECONDS,
    questions: [
      // ===== PHẦN 1: LISTENING (3 câu) =====
      {
        id: 1,
        skill: "listening",
        category: "Listening VSTEP · Thông báo lịch thi",
        audioTitle: "Audio VSTEP #1 (Thông báo phòng khảo thí)",
        audioLang: "en-US",
        audioScript:
          "Attention all candidates. The VSTEP computer-based examination will start at 8:00 AM sharp in Building B. Please arrive at least thirty minutes early and bring your original national ID card. Mobile phones must be turned off and left outside the exam room.",
        question: "Thí sinh dự thi VSTEP cần có mặt lúc mấy giờ?",
        options: [
          "Đúng 8:00 sáng",
          "Ít nhất 7:30 sáng (sớm 30 phút)",
          "8:30 sáng tại tòa nhà A",
          "7:00 sáng kèm theo điện thoại di động",
        ],
        correctIndex: 1,
        explanation:
          "Thông báo nói: 'start at 8:00 AM sharp... Please arrive at least thirty minutes early' → có mặt ít nhất lúc 7:30 sáng.",
      },
      {
        id: 2,
        skill: "listening",
        category: "Listening VSTEP · Hội thoại sinh viên",
        audioTitle: "Audio VSTEP #2 (Hội thoại về hội thảo kỹ năng)",
        audioLang: "en-GB",
        audioScript:
          "Woman: Are you going to the academic writing workshop this Friday afternoon? Man: I really wanted to, because I need help with VSTEP essays, but I have a hospital rotation until 5 PM. Luckily, the instructor said a video recording will be uploaded on Saturday morning.",
        question:
          "Tại sao bạn nam không thể tham dự buổi workshop vào chiều thứ Sáu?",
        options: [
          "Bạn ấy không thích kỹ năng viết luận",
          "Buổi workshop đã bị hủy bỏ",
          "Bạn ấy có lịch trực/đi lâm sàng bệnh viện đến 5 giờ chiều",
          "Bạn ấy đã thi đậu chứng chỉ B2 rồi",
        ],
        correctIndex: 2,
        explanation:
          "Bạn nam giải thích: 'I have a hospital rotation until 5 PM' (có lịch đi lâm sàng tại bệnh viện đến 5 giờ chiều).",
      },
      {
        id: 3,
        skill: "listening",
        category: "Listening VSTEP · Thư viện đại học",
        audioTitle: "Audio VSTEP #3 (Hướng dẫn sử dụng thư viện)",
        audioLang: "en-US",
        audioScript:
          "Welcome to the university library. Postgraduate students may borrow up to ten reference books for three weeks. If you wish to renew your books, simply log in to the online portal before the due date to avoid late fees.",
        question: "Học viên sau đại học cần làm gì để gia hạn sách mượn mà không bị phạt?",
        options: [
          "Mang sách trực tiếp đến quầy sau ngày hết hạn",
          "Đăng nhập cổng thông tin trực tuyến trước ngày hết hạn",
          "Gọi điện thoại cho bảo vệ thư viện",
          "Chỉ được mượn tối đa 3 quyển sách",
        ],
        correctIndex: 1,
        explanation:
          "Audio nêu rõ: 'log in to the online portal before the due date to avoid late fees' (đăng nhập cổng trực tuyến trước hạn trả).",
      },

      // ===== PHẦN 2: GRAMMAR, VOCABULARY & READING (7 câu) =====
      {
        id: 4,
        skill: "reading",
        category: "Ngữ pháp (Thì hoàn thành)",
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
          "Cấu trúc 'By the time + hiện tại đơn (chỉ tương lai), S + will have + V3/ed' (tương lai hoàn thành) diễn tả hành động hoàn tất trước một mốc tương lai.",
      },
      {
        id: 5,
        skill: "reading",
        category: "Ngữ pháp (Câu điều kiện)",
        question:
          "If she ______ the VSTEP B2 certificate last month, she would have been eligible for the postgraduate program.",
        options: ["obtains", "obtained", "had obtained", "would obtain"],
        correctIndex: 2,
        explanation:
          "Câu điều kiện loại 3 (trái với quá khứ 'last month'): If + S + had + V3/ed, S + would have + V3/ed.",
      },
      {
        id: 6,
        skill: "reading",
        category: "Từ vựng B1-B2",
        question:
          "Regular exercise and a balanced diet can significantly ______ the risk of cardiovascular disease.",
        options: ["reduce", "refuse", "reject", "remove"],
        correctIndex: 0,
        explanation:
          "Collocation chuẩn trong học thuật và đề thi VSTEP là 'reduce the risk of + N' (giảm nguy cơ mắc...).",
      },
      {
        id: 7,
        skill: "reading",
        category: "Liên từ nhượng bộ",
        question:
          "______ having a hectic clinical rotation schedule, Minh still dedicated an hour every evening to practicing VSTEP Speaking.",
        options: ["Although", "Despite", "Because", "However"],
        correctIndex: 1,
        explanation:
          "Sau chỗ trống là cụm V-ing ('having...'), cần giới từ 'Despite' (= In spite of). 'Although' phải đi với mệnh đề S + V.",
      },
      {
        id: 8,
        skill: "reading",
        category: "Mệnh đề quan hệ",
        question:
          "The lecturer ______ workshop we attended yesterday specializes in academic writing for health sciences.",
        options: ["who", "whom", "whose", "which"],
        correctIndex: 2,
        explanation:
          "Sau chỗ trống là danh từ 'workshop' thuộc sở hữu của 'the lecturer', nên dùng đại từ quan hệ sở hữu 'whose'.",
      },
      {
        id: 9,
        skill: "reading",
        category: "Đọc hiểu VSTEP (Tìm ý chính)",
        passage:
          "While digital flashcards help learners memorize isolated vocabulary quickly, studies show that long-term retention improves markedly when words are practiced in authentic clinical contexts.",
        question: "Ý chính của đoạn văn trên là gì?",
        options: [
          "Flashcard điện tử hoàn toàn không hiệu quả khi học từ vựng.",
          "Học từ vựng trong ngữ cảnh thực tế giúp ghi nhớ lâu hơn nhiều so với học rời rạc.",
          "Sinh viên y khoa không nên sử dụng ứng dụng học tiếng Anh.",
          "Chỉ cần học thuộc danh sách từ đơn lẻ là đủ để giao tiếp lâm sàng.",
        ],
        correctIndex: 1,
        explanation:
          "Đoạn văn nhấn mạnh khả năng nhớ lâu ('long-term retention') tăng rõ rệt khi luyện trong ngữ cảnh thực tế ('authentic clinical contexts').",
      },
      {
        id: 10,
        skill: "reading",
        category: "Đọc hiểu VSTEP (Từ đồng nghĩa)",
        passage:
          "...studies show that long-term retention improves markedly when words are practiced in authentic clinical contexts.",
        question:
          "Trong đoạn trích trên, từ 'markedly' có nghĩa gần nhất với từ nào?",
        options: ["slightly", "noticeably", "rarely", "accidentally"],
        correctIndex: 1,
        explanation:
          "'Markedly' = một cách rõ rệt, đáng kể, đồng nghĩa với 'noticeably' hoặc 'significantly'.",
      },
    ],
    writing: {
      title: "Viết đoạn văn ngắn chuẩn VSTEP (50–120 từ)",
      instruction:
        "Chủ đề VSTEP: Nhiều sinh viên Y Dược cho rằng học tiếng Anh trực tuyến qua Zoom giúp cân bằng tốt hơn với lịch học và đi lâm sàng bận rộn. Hãy viết một đoạn văn ngắn (50–120 từ) bằng tiếng Anh nêu quan điểm của bạn kèm ít nhất 2 lý do.",
      minWords: 50,
      maxWords: 120,
      hints: [
        "Gợi ý cấu trúc: Câu mở đầu nêu quan điểm (In my opinion...) → Lý do 1 (First,...) → Lý do 2 (Second,...) → Câu kết ngắn.",
        "Giảng viên Wiser English sẽ chấm điểm bài Viết theo tiêu chí VSTEP và gửi nhận xét qua Zalo cho bạn.",
      ],
    },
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
  totalScore: number,
): LevelResult {
  if (testId === "medical") {
    if (totalScore <= 4) {
      return {
        levelLabel: "Cơ bản (Nền tảng Y khoa)",
        badgeColor: "bg-amber-100 text-amber-800",
        summary:
          "Bạn mới làm quen với thuật ngữ Y khoa và kỹ năng nghe lâm sàng. Xây lại gốc từ giải phẫu cùng mẫu câu hỏi bệnh cơ bản sẽ giúp bạn bứt phá rất nhanh.",
        recommendedCourse: "Anh Văn Chuyên Ngành Y Khoa (Y - RHM - Dược)",
      };
    }
    if (totalScore <= 7) {
      return {
        levelLabel: "Trung cấp (Ứng dụng khá)",
        badgeColor: "bg-medical-light text-medical-dark",
        summary:
          "Bạn đã nắm được nền tảng thuật ngữ quan trọng. Luyện thêm kỹ năng nghe hội thoại bệnh viện, đọc hiểu case study và viết Abstract sẽ giúp bạn tự tin thực chiến.",
        recommendedCourse: "Anh Văn Chuyên Ngành Y Khoa (Y - RHM - Dược)",
      };
    }
    return {
      levelLabel: "Khá giỏi (Sẵn sàng chuyên sâu)",
      badgeColor: "bg-emerald-100 text-emerald-800",
      summary:
        "Nền tảng tiếng Anh Y khoa của bạn rất ấn tượng! Bạn có thể nâng tầm phản xạ giao tiếp hội thảo quốc tế hoặc chinh phục chứng chỉ B2 VSTEP điểm cao.",
      recommendedCourse: "Tiếng Anh Giao Tiếp Ứng Dụng",
    };
  }

  // Bộ đề VSTEP
  if (totalScore <= 4) {
    return {
      levelLabel: "Cơ bản (A2 – Tiền B1)",
      badgeColor: "bg-amber-100 text-amber-800",
      summary:
        "Bạn cần củng cố nhanh ngữ pháp cốt lõi, kỹ năng bắt từ khóa khi Nghe và khung bài Viết chuẩn trước khi vào giai đoạn luyện đề cấp tốc.",
      recommendedCourse: "Luyện Thi Chứng Chỉ B1 - B2 VSTEP Cấp Tốc",
    };
  }
  if (totalScore <= 7) {
    return {
      levelLabel: "Trung cấp (Tiệm cận B1 – B2)",
      badgeColor: "bg-medical-light text-medical-dark",
      summary:
        "Bạn có nền tảng khá vững. Với lộ trình ôn trúng trọng tâm 4 kỹ năng và chiến lược phòng thi tại Wiser English, bạn hoàn toàn có thể đạt B1/B2 ngay trong 1 khóa.",
      recommendedCourse: "Luyện Thi Chứng Chỉ B1 - B2 VSTEP Cấp Tốc",
    };
  }
  return {
    levelLabel: "Khá giỏi (Tiệm cận B2+)",
    badgeColor: "bg-emerald-100 text-emerald-800",
    summary:
      "Khả năng Nghe – Đọc và ngữ pháp của bạn rất tốt! Chỉ cần rèn thêm cấu trúc Viết & Nói theo tiêu chí chấm điểm VSTEP là bạn tự tin chốt chứng chỉ B2 điểm cao.",
    recommendedCourse: "Luyện Thi Chứng Chỉ B1 - B2 VSTEP Cấp Tốc",
  };
}
