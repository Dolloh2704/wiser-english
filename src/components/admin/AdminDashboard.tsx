"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  Users,
  ExternalLink,
} from "lucide-react";
import { COURSES, type Course } from "@/lib/courses";
import {
  addSchedule,
  DEFAULT_SCHEDULES,
  deleteExamSubmission,
  deleteLead,
  deleteSchedule,
  getExamSubmissions,
  getLeads,
  getManagedCourses,
  getSchedules,
  STORAGE_UPDATED_EVENT,
  updateExamSubmission,
  updateLeadStatus,
  updateManagedCourse,
  updateSchedule,
  type ExamSubmission,
  type LeadRecord,
  type ScheduleItem,
} from "@/lib/storage";
import AdminLogin from "./AdminLogin";
import AdminOverviewTab from "./AdminOverviewTab";
import AdminTestsTab from "./AdminTestsTab";
import AdminLeadsTab from "./AdminLeadsTab";
import AdminCoursesTab from "./AdminCoursesTab";

const ADMIN_AUTH_KEY = "wiser:admin-authenticated";

type AdminTab = "overview" | "tests" | "leads" | "courses";

const TABS: {
  id: AdminTab;
  label: string;
  shortLabel: string;
  icon: typeof LayoutDashboard;
}[] = [
  {
    id: "overview",
    label: "Tổng quan (Dashboard)",
    shortLabel: "Tổng quan",
    icon: LayoutDashboard,
  },
  {
    id: "tests",
    label: "Kết quả Test & Writing",
    shortLabel: "Bài Test",
    icon: ClipboardCheck,
  },
  {
    id: "leads",
    label: "Danh sách Tư vấn (Leads)",
    shortLabel: "Leads",
    icon: Users,
  },
  {
    id: "courses",
    label: "Khóa học & Lịch khai giảng",
    shortLabel: "Khóa học",
    icon: BookOpen,
  },
];

export default function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [submissions, setSubmissions] = useState<ExamSubmission[]>([]);
  const [courses, setCourses] = useState<Course[]>(COURSES);
  const [schedules, setSchedules] = useState<ScheduleItem[]>(DEFAULT_SCHEDULES);

  const syncAll = () => {
    setLeads(getLeads());
    setSubmissions(getExamSubmissions());
    setCourses(getManagedCourses());
    setSchedules(getSchedules());
  };

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      try {
        if (window.sessionStorage.getItem(ADMIN_AUTH_KEY) === "1") {
          setAuthenticated(true);
        }
      } catch {
        // Bỏ qua nếu sessionStorage bị chặn
      }
      syncAll();
    });

    window.addEventListener(STORAGE_UPDATED_EVENT, syncAll);
    window.addEventListener("storage", syncAll);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener(STORAGE_UPDATED_EVENT, syncAll);
      window.removeEventListener("storage", syncAll);
    };
  }, []);

  const handleLoginSuccess = () => {
    try {
      window.sessionStorage.setItem(ADMIN_AUTH_KEY, "1");
    } catch {
      // Bỏ qua
    }
    syncAll();
    setAuthenticated(true);
  };

  const handleLogout = () => {
    try {
      window.sessionStorage.removeItem(ADMIN_AUTH_KEY);
    } catch {
      // Bỏ qua
    }
    setAuthenticated(false);
  };

  if (!authenticated) {
    return <AdminLogin onSuccess={handleLoginSuccess} />;
  }

  return (
    <section className="min-h-[80vh] bg-slate-100/80 py-6 lg:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Sidebar bên trái */}
          <aside className="rounded-3xl border border-slate-200 bg-navy p-5 text-white shadow-lg lg:sticky lg:top-24 lg:col-span-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-bold tracking-wider text-accent uppercase">
                  Wiser English Admin
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  admin@wiserenglish.info
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                title="Đăng xuất"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/10 text-slate-200 transition-colors hover:bg-rose-500 hover:text-white"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Menu điều hướng Admin */}
            <nav
              aria-label="Menu quản trị"
              className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1"
            >
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                const badgeCount =
                  tab.id === "tests"
                    ? submissions.filter(
                        (s) => s.status === "Chờ chấm & tư vấn",
                      ).length
                    : tab.id === "leads"
                      ? leads.filter((l) => l.status === "Chờ tư vấn").length
                      : 0;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition-colors sm:text-sm ${
                      active
                        ? "bg-medical text-white shadow-md"
                        : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <tab.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="hidden lg:inline">{tab.label}</span>
                      <span className="lg:hidden">{tab.shortLabel}</span>
                    </span>
                    {badgeCount > 0 && (
                      <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-extrabold text-navy">
                        {badgeCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-5 border-t border-white/10 pt-4">
              <Link
                href="/"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/15"
              >
                Xem website ngoài
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>

          {/* Nội dung chính bên phải */}
          <div className="lg:col-span-9">
            {activeTab === "overview" && (
              <AdminOverviewTab
                leads={leads}
                submissions={submissions}
                courses={courses}
                schedules={schedules}
                onSwitchTab={(tab) => setActiveTab(tab)}
              />
            )}

            {activeTab === "tests" && (
              <AdminTestsTab
                submissions={submissions}
                onUpdate={(id, patch) =>
                  setSubmissions(updateExamSubmission(id, patch))
                }
                onDelete={(id) => setSubmissions(deleteExamSubmission(id))}
              />
            )}

            {activeTab === "leads" && (
              <AdminLeadsTab
                leads={leads}
                onStatusChange={(id, status) =>
                  setLeads(updateLeadStatus(id, status))
                }
                onDelete={(id) => setLeads(deleteLead(id))}
              />
            )}

            {activeTab === "courses" && (
              <AdminCoursesTab
                courses={courses}
                schedules={schedules}
                onUpdateCourse={(id, patch) =>
                  setCourses(updateManagedCourse(id, patch))
                }
                onAddSchedule={(item) => setSchedules(addSchedule(item))}
                onUpdateSchedule={(id, patch) =>
                  setSchedules(updateSchedule(id, patch))
                }
                onDeleteSchedule={(id) => setSchedules(deleteSchedule(id))}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
