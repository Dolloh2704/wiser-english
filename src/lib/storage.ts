/**
 * Kho lưu trữ dữ liệu động toàn trang dùng localStorage (đồng bộ giữa người dùng & Admin).
 * Kèm dữ liệu mẫu thực tế ban đầu để giao diện Admin hiển thị sinh động ngay khi mở.
 */

import { COURSES, type Course } from "./courses";
import type { TestSetId } from "./placementTest";

export const EXAM_SUBMISSIONS_KEY = "wiser:exam-submissions:v2";
export const LEADS_KEY = "wiser:leads:v1";
export const COURSES_KEY = "wiser:courses:v1";
export const SCHEDULES_KEY = "wiser:schedules:v1";
export const STORAGE_UPDATED_EVENT = "wiser:storage-updated";

/* ===================== 1. KẾT QUẢ TEST & WRITING ===================== */

export type SubmissionStatus =
  | "Chờ chấm & tư vấn"
  | "Đã gửi kết quả Zalo"
  | "Đã đăng ký học";

export type ExamSubmission = {
  id: string;
  fullName: string;
  phone: string;
  majorGoal: string;
  testId: TestSetId;
  testTitle: string;
  listeningScore: number;
  listeningTotal: number;
  readingScore: number;
  readingTotal: number;
  totalScore: number;
  totalQuestions: number;
  levelLabel: string;
  recommendedCourse: string;
  writingPromptTitle: string;
  writingText: string;
  writingWordCount: number;
  teacherFeedback: string;
  submittedAt: string;
  status: SubmissionStatus;
};

const SEED_SUBMISSIONS: ExamSubmission[] = [
  {
    id: "seed-test-1",
    fullName: "Nguyễn Minh Khôi",
    phone: "0918 452 310",
    majorGoal: "SV Y đa khoa – Cần qua học phần AVCN",
    testId: "medical",
    testTitle: "Đánh giá Năng lực Tiếng Anh Chuyên Ngành Y Khoa",
    listeningScore: 2,
    listeningTotal: 3,
    readingScore: 5,
    readingTotal: 7,
    totalScore: 7,
    totalQuestions: 10,
    levelLabel: "Trung cấp (Ứng dụng khá)",
    recommendedCourse: "Anh Văn Chuyên Ngành Y Khoa (Y - RHM - Dược)",
    writingPromptTitle: "Tóm tắt bệnh án cấp cứu bằng tiếng Anh",
    writingText:
      "A 58-year-old male presented to the emergency department with severe left-sided chest pain radiating to his left shoulder for two hours, accompanied by dyspnea and diaphoresis. Initial management includes obtaining an ECG within 10 minutes, administering oxygen if SpO2 is below 94%, checking cardiac troponin levels, and consulting cardiology immediately.",
    writingWordCount: 53,
    teacherFeedback: "",
    submittedAt: "2026-12-14T09:20:00.000Z",
    status: "Chờ chấm & tư vấn",
  },
  {
    id: "seed-test-2",
    fullName: "Lê Thị Thanh Trúc",
    phone: "0766 219 884",
    majorGoal: "SV Dược năm cuối – Thi B1/B2 VSTEP tốt nghiệp",
    testId: "vstep",
    testTitle: "Thi thử Chuẩn Đầu Ra B1 - B2 VSTEP",
    listeningScore: 2,
    listeningTotal: 3,
    readingScore: 4,
    readingTotal: 7,
    totalScore: 6,
    totalQuestions: 10,
    levelLabel: "Trung cấp (Tiệm cận B1 – B2)",
    recommendedCourse: "Luyện Thi Chứng Chỉ B1 - B2 VSTEP Cấp Tốc",
    writingPromptTitle: "Viết đoạn văn ngắn chuẩn VSTEP (50–120 từ)",
    writingText:
      "In my opinion, online English courses are very helpful for medical and pharmacy students who have busy clinical schedules. First, we can study in the evening after hospital shifts without spending time commuting. Second, recorded lessons allow students to review medical vocabulary and VSTEP writing templates whenever needed, making exam preparation much more efficient.",
    writingWordCount: 56,
    teacherFeedback:
      "Bố cục rõ ràng, lập luận mạch lạc, ngữ pháp tốt. Cần mở rộng thêm 1 ví dụ cụ thể để đạt điểm B2+ phần Writing.",
    submittedAt: "2026-12-14T14:45:00.000Z",
    status: "Đã gửi kết quả Zalo",
  },
  {
    id: "seed-test-3",
    fullName: "BS. Phạm Quốc Bảo",
    phone: "0939 774 125",
    majorGoal: "Bác sĩ trẻ – Viết Abstract & giao tiếp hội thảo",
    testId: "medical",
    testTitle: "Đánh giá Năng lực Tiếng Anh Chuyên Ngành Y Khoa",
    listeningScore: 3,
    listeningTotal: 3,
    readingScore: 6,
    readingTotal: 7,
    totalScore: 9,
    totalQuestions: 10,
    levelLabel: "Khá giỏi (Sẵn sàng chuyên sâu)",
    recommendedCourse: "Tiếng Anh Giao Tiếp Ứng Dụng",
    writingPromptTitle: "Tóm tắt bệnh án cấp cứu bằng tiếng Anh",
    writingText:
      "The patient is a 58-year-old man admitted with acute substernal chest pain radiating to the left arm and shortness of breath. Given the high suspicion of acute coronary syndrome, we performed a 12-lead ECG, established intravenous access, administered chewable aspirin, and ordered serial high-sensitivity troponin tests while preparing for urgent percutaneous coronary intervention.",
    writingWordCount: 55,
    teacherFeedback:
      "Thuật ngữ tim mạch rất chuẩn xác, văn phong y khoa chuyên nghiệp. Đã xếp lớp Giao tiếp & Viết Abstract.",
    submittedAt: "2026-12-15T08:10:00.000Z",
    status: "Đã đăng ký học",
  },
];

/* ===================== 2. DANH SÁCH ĐĂNG KÝ TƯ VẤN (LEADS) ===================== */

export type LeadStatus = "Chờ tư vấn" | "Đã liên hệ Zalo" | "Đã đăng ký học";

export type LeadRecord = {
  id: string;
  fullName: string;
  phone: string;
  audience: string;
  courseOrService: string;
  note: string;
  source: "Form Tư vấn / Học thử" | "Form Báo giá Dịch thuật";
  createdAt: string;
  status: LeadStatus;
};

const SEED_LEADS: LeadRecord[] = [
  {
    id: "seed-lead-1",
    fullName: "Trần Ngọc Hân",
    phone: "0907 312 654",
    audience: "Sinh viên Y / RHM / Dược",
    courseOrService: "Anh Văn Chuyên Ngành Y Khoa (Y - RHM - Dược)",
    note: "Lớp quan tâm: YK-CT01 · Trực tiếp KDC 91B · 19:30 - 21:00 (Thứ 3, 5, CN)",
    source: "Form Tư vấn / Học thử",
    createdAt: "2026-12-15T07:30:00.000Z",
    status: "Chờ tư vấn",
  },
  {
    id: "seed-lead-2",
    fullName: "Huỳnh Tấn Phát",
    phone: "0856 901 234",
    audience: "Sinh viên Y / RHM / Dược",
    courseOrService: "Combo Anh Văn Y Khoa + VSTEP (Giảm 500.000đ)",
    note: "Em là SV Dược K47, muốn đăng ký combo giữ suất voucher 500k.",
    source: "Form Tư vấn / Học thử",
    createdAt: "2026-12-14T18:15:00.000Z",
    status: "Đã liên hệ Zalo",
  },
  {
    id: "seed-lead-3",
    fullName: "BS. Võ Thị Kim Ngân",
    phone: "0944 812 009",
    audience: "Bác sĩ / Nhân viên y tế",
    courseOrService: "Dịch bài báo khoa học (Abstract / Full-text)",
    note: "Cần hiệu đính Abstract tiếng Anh 300 từ nộp hội nghị Sản phụ khoa.",
    source: "Form Báo giá Dịch thuật",
    createdAt: "2026-12-14T11:05:00.000Z",
    status: "Chờ tư vấn",
  },
  {
    id: "seed-lead-4",
    fullName: "Đặng Hoàng Nam",
    phone: "0766 551 402",
    audience: "Sinh viên Y / RHM / Dược",
    courseOrService: "Luyện Thi TOEIC 4 Kỹ Năng Thực Chiến",
    note: "Muốn học lớp Online Zoom buổi tối 3-5-7.",
    source: "Form Tư vấn / Học thử",
    createdAt: "2026-12-13T20:40:00.000Z",
    status: "Đã đăng ký học",
  },
];

/* ===================== 3. LỊCH KHAI GIẢNG ===================== */

export type ClassFormat = "offline" | "online";
export type ClassStatus = "Đang tuyển sinh" | "Sắp đầy" | "Đã đủ học viên";

export type ScheduleItem = {
  id: string;
  courseName: string;
  classCode: string;
  format: ClassFormat;
  location: string;
  schedule: string;
  startDate: string;
  slotsLeft: number;
  status: ClassStatus;
};

export const DEFAULT_SCHEDULES: ScheduleItem[] = [
  {
    id: "yk-off-1",
    courseName: "Anh Văn Chuyên Ngành Y Khoa (Y - RHM - Dược)",
    classCode: "YK-CT01",
    format: "offline",
    location: "Cơ sở KDC 91B, Ninh Kiều, Cần Thơ",
    schedule: "19:30 - 21:00 (Thứ 3, 5, CN)",
    startDate: "Khai giảng hằng tháng",
    slotsLeft: 3,
    status: "Sắp đầy",
  },
  {
    id: "yk-on-1",
    courseName: "Anh Văn Chuyên Ngành Y Khoa (Y - RHM - Dược)",
    classCode: "YK-ON02",
    format: "online",
    location: "Online tương tác trực tiếp qua Zoom",
    schedule: "19:30 - 21:00 (Thứ 2, 4, 6)",
    startDate: "Khai giảng hằng tháng",
    slotsLeft: 4,
    status: "Đang tuyển sinh",
  },
  {
    id: "vstep-off-1",
    courseName: "Luyện Thi Chứng Chỉ B1 - B2 VSTEP Cấp Tốc",
    classCode: "VS-CT01",
    format: "offline",
    location: "Cơ sở KDC 91B, Ninh Kiều, Cần Thơ",
    schedule: "18:00 - 19:30 (Thứ 2, 4, 6)",
    startDate: "Nhận ghi danh đợt mới",
    slotsLeft: 3,
    status: "Sắp đầy",
  },
  {
    id: "toeic-on-1",
    courseName: "Luyện Thi TOEIC 4 Kỹ Năng Thực Chiến",
    classCode: "TO-ON01",
    format: "online",
    location: "Online tương tác trực tiếp qua Zoom",
    schedule: "19:30 - 21:00 (Thứ 3, 5, 7)",
    startDate: "Nhận ghi danh đợt mới",
    slotsLeft: 5,
    status: "Đang tuyển sinh",
  },
  {
    id: "gt-off-1",
    courseName: "Tiếng Anh Giao Tiếp Ứng Dụng",
    classCode: "GT-CT01",
    format: "offline",
    location: "Cơ sở KDC 91B, Ninh Kiều, Cần Thơ",
    schedule: "18:00 - 19:30 (Thứ 3, 5, CN)",
    startDate: "Nhận ghi danh đợt mới",
    slotsLeft: 4,
    status: "Đang tuyển sinh",
  },
];

/* ===================== TIỆN ÍCH STORAGE ===================== */

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function notifyStorageUpdated() {
  if (isBrowser()) {
    window.dispatchEvent(new Event(STORAGE_UPDATED_EVENT));
  }
}

function readJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      window.localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    notifyStorageUpdated();
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage
  }
}

/* ----- API Bài thi (testSubmissions) ----- */

export function getExamSubmissions(): ExamSubmission[] {
  return readJson<ExamSubmission[]>(EXAM_SUBMISSIONS_KEY, SEED_SUBMISSIONS);
}

export function addExamSubmission(
  input: Omit<
    ExamSubmission,
    "id" | "submittedAt" | "status" | "teacherFeedback"
  >,
): ExamSubmission {
  const newRecord: ExamSubmission = {
    ...input,
    id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    teacherFeedback: "",
    submittedAt: new Date().toISOString(),
    status: "Chờ chấm & tư vấn",
  };
  const updated = [newRecord, ...getExamSubmissions()];
  writeJson(EXAM_SUBMISSIONS_KEY, updated);
  return newRecord;
}

export function updateExamSubmission(
  id: string,
  patch: Partial<Pick<ExamSubmission, "status" | "teacherFeedback">>,
): ExamSubmission[] {
  const updated = getExamSubmissions().map((item) =>
    item.id === id ? { ...item, ...patch } : item,
  );
  writeJson(EXAM_SUBMISSIONS_KEY, updated);
  return updated;
}

export function deleteExamSubmission(id: string): ExamSubmission[] {
  const updated = getExamSubmissions().filter((item) => item.id !== id);
  writeJson(EXAM_SUBMISSIONS_KEY, updated);
  return updated;
}

/* ----- API Đăng ký tư vấn (leads) ----- */

export function getLeads(): LeadRecord[] {
  return readJson<LeadRecord[]>(LEADS_KEY, SEED_LEADS);
}

export function addLead(
  input: Omit<LeadRecord, "id" | "createdAt" | "status">,
): LeadRecord {
  const newLead: LeadRecord = {
    ...input,
    id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    status: "Chờ tư vấn",
  };
  const updated = [newLead, ...getLeads()];
  writeJson(LEADS_KEY, updated);
  return newLead;
}

export function updateLeadStatus(id: string, status: LeadStatus): LeadRecord[] {
  const updated = getLeads().map((lead) =>
    lead.id === id ? { ...lead, status } : lead,
  );
  writeJson(LEADS_KEY, updated);
  return updated;
}

export function deleteLead(id: string): LeadRecord[] {
  const updated = getLeads().filter((lead) => lead.id !== id);
  writeJson(LEADS_KEY, updated);
  return updated;
}

/* ----- API Khóa học (courses) ----- */

export function getManagedCourses(): Course[] {
  return readJson<Course[]>(COURSES_KEY, COURSES);
}

export function updateManagedCourse(
  id: string,
  patch: Partial<Pick<Course, "price" | "schedule" | "duration" | "promo">>,
): Course[] {
  const updated = getManagedCourses().map((course) =>
    course.id === id ? { ...course, ...patch } : course,
  );
  writeJson(COURSES_KEY, updated);
  return updated;
}

/* ----- API Lịch khai giảng (schedules) ----- */

export function getSchedules(): ScheduleItem[] {
  return readJson<ScheduleItem[]>(SCHEDULES_KEY, DEFAULT_SCHEDULES);
}

export function addSchedule(
  input: Omit<ScheduleItem, "id">,
): ScheduleItem[] {
  const newItem: ScheduleItem = {
    ...input,
    id: `cls-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  };
  const updated = [newItem, ...getSchedules()];
  writeJson(SCHEDULES_KEY, updated);
  return updated;
}

export function updateSchedule(
  id: string,
  patch: Partial<Omit<ScheduleItem, "id">>,
): ScheduleItem[] {
  const updated = getSchedules().map((item) =>
    item.id === id ? { ...item, ...patch } : item,
  );
  writeJson(SCHEDULES_KEY, updated);
  return updated;
}

export function deleteSchedule(id: string): ScheduleItem[] {
  const updated = getSchedules().filter((item) => item.id !== id);
  writeJson(SCHEDULES_KEY, updated);
  return updated;
}
