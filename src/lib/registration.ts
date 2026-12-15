/**
 * Lưu khóa học người dùng đã chọn để form Đăng ký (Chặng 3) tự điền sẵn.
 *
 * - Lưu vào sessionStorage với key `SELECTED_COURSE_KEY`
 * - Phát sự kiện `COURSE_SELECTED_EVENT` trên window (detail: CourseSelection)
 * - Cuộn mượt tới mục #dang-ky (nếu chưa có thì cuộn tới #lien-he)
 */

export const SELECTED_COURSE_KEY = "wiser:selected-course";
export const COURSE_SELECTED_EVENT = "wiser:course-selected";
export const NAVIGATE_EVENT = "wiser:navigate";
export const REGISTER_SECTION_ID = "dang-ky";

export type CourseSelection = {
  /** Tên khóa học / ưu đãi đã chọn */
  course: string;
  /** Thông tin lớp cụ thể (hình thức, ngày khai giảng...) nếu có */
  classInfo?: string;
  /** Ghi chú tự động điền vào form (kết quả test, tên tài liệu PDF...) */
  note?: string;
  /** Vị trí người dùng bấm (để theo dõi chuyển đổi) */
  source:
    | "course-card"
    | "curriculum-modal"
    | "schedule"
    | "promo-banner"
    | "placement-test"
    | "blog-pdf";
  selectedAt: number;
};

export function saveCourseSelection(
  selection: Omit<CourseSelection, "selectedAt">,
): CourseSelection {
  const data: CourseSelection = { ...selection, selectedAt: Date.now() };
  try {
    window.sessionStorage.setItem(SELECTED_COURSE_KEY, JSON.stringify(data));
  } catch {
    // Trình duyệt chặn storage (chế độ ẩn danh...) – vẫn phát sự kiện bên dưới
  }
  window.dispatchEvent(
    new CustomEvent<CourseSelection>(COURSE_SELECTED_EVENT, { detail: data }),
  );
  return data;
}

export function readCourseSelection(): CourseSelection | null {
  try {
    const raw = window.sessionStorage.getItem(SELECTED_COURSE_KEY);
    return raw ? (JSON.parse(raw) as CourseSelection) : null;
  } catch {
    return null;
  }
}

export function scrollToRegister() {
  const target = document.getElementById(REGISTER_SECTION_ID);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${REGISTER_SECTION_ID}`);
    return;
  }

  // Nếu đang ở trang con không có form #dang-ky, chuyển mượt sang /lien-he qua Next Router
  window.dispatchEvent(
    new CustomEvent<string>(NAVIGATE_EVENT, {
      detail: `/lien-he#${REGISTER_SECTION_ID}`,
    }),
  );
}

export function selectCourseAndScroll(
  selection: Omit<CourseSelection, "selectedAt">,
) {
  saveCourseSelection(selection);
  scrollToRegister();
}
