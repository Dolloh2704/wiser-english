"use client";

import {
  BookOpen,
  ClipboardCheck,
  Clock,
  Users,
  ArrowUpRight,
} from "lucide-react";
import type { Course } from "@/lib/courses";
import type { ExamSubmission, LeadRecord, ScheduleItem } from "@/lib/storage";

type AdminOverviewTabProps = {
  leads: LeadRecord[];
  submissions: ExamSubmission[];
  courses: Course[];
  schedules: ScheduleItem[];
  onSwitchTab: (tab: "tests" | "leads" | "courses") => void;
};

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export default function AdminOverviewTab({
  leads,
  submissions,
  courses,
  schedules,
  onSwitchTab,
}: AdminOverviewTabProps) {
  const totalLeads = leads.length;
  const totalTests = submissions.length;
  const pendingLeads = leads.filter((l) => l.status === "Chờ tư vấn").length;
  const pendingTests = submissions.filter(
    (s) => s.status === "Chờ chấm & tư vấn",
  ).length;
  const totalPending = pendingLeads + pendingTests;
  const totalAll = totalLeads + totalTests;
  const pendingRatio =
    totalAll > 0 ? Math.round((totalPending / totalAll) * 100) : 0;
  const openClasses = schedules.filter(
    (s) => s.status !== "Đã đủ học viên",
  ).length;

  const stats = [
    {
      label: "Tổng học viên đăng ký",
      value: String(totalLeads),
      sub: `${pendingLeads} hồ sơ chờ tư vấn`,
      icon: Users,
      color: "bg-medical-light text-medical",
    },
    {
      label: "Lượt làm bài Test",
      value: String(totalTests),
      sub: `${pendingTests} bài chờ chấm Writing`,
      icon: ClipboardCheck,
      color: "bg-accent-light text-accent-dark",
    },
    {
      label: "Tỷ lệ chờ tư vấn",
      value: `${pendingRatio}%`,
      sub: `${totalPending}/${totalAll} yêu cầu cần xử lý`,
      icon: Clock,
      color: "bg-amber-100 text-amber-800",
    },
    {
      label: "Khóa học đang mở",
      value: `${courses.length} khóa`,
      sub: `${openClasses} lớp đang nhận ghi danh`,
      icon: BookOpen,
      color: "bg-emerald-100 text-emerald-700",
    },
  ];

  // Gộp hoạt động gần đây từ Leads và Test Submissions
  const activities = [
    ...leads.map((lead) => ({
      id: lead.id,
      type: "lead" as const,
      name: lead.fullName,
      phone: lead.phone,
      detail: `${lead.source}: ${lead.courseOrService}`,
      status: lead.status,
      time: lead.createdAt,
    })),
    ...submissions.map((sub) => ({
      id: sub.id,
      type: "test" as const,
      name: sub.fullName,
      phone: sub.phone,
      detail: `Nộp bài ${sub.testTitle} (${sub.totalScore}/${sub.totalQuestions} điểm)`,
      status: sub.status,
      time: sub.submittedAt,
    })),
  ]
    .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
    .slice(0, 8);

  return (
    <div className="space-y-6">
      {/* 4 thẻ thống kê */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-500 uppercase">
                {stat.label}
              </span>
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}
              >
                <stat.icon className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 font-heading text-3xl font-extrabold text-navy">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-slate-500">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Bảng hoạt động gần đây */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="font-heading text-base font-extrabold text-navy">
              Hoạt động gần đây
            </h2>
            <p className="text-xs text-slate-500">
              Cập nhật tự động từ Form đăng ký, Báo giá dịch thuật &amp; Phòng
              thi thử
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onSwitchTab("tests")}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-medical-light px-3.5 py-1.5 text-xs font-bold text-medical-dark hover:bg-medical hover:text-white"
            >
              Chấm bài Test
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onSwitchTab("leads")}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-bold text-navy hover:bg-navy hover:text-white"
            >
              Xem Leads
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs font-bold text-slate-500 uppercase">
                <th className="px-6 py-3">Loại</th>
                <th className="px-6 py-3">Học viên</th>
                <th className="px-6 py-3">Nội dung</th>
                <th className="px-6 py-3">Trạng thái</th>
                <th className="px-6 py-3 text-right">Thời gian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activities.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="px-6 py-3.5">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        item.type === "test"
                          ? "bg-accent-light text-accent-dark"
                          : "bg-medical-light text-medical-dark"
                      }`}
                    >
                      {item.type === "test" ? "Bài Test" : "Đăng ký"}
                    </span>
                  </td>
                  <td className="px-6 py-3.5">
                    <p className="font-bold text-navy">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.phone}</p>
                  </td>
                  <td className="max-w-xs truncate px-6 py-3.5 text-slate-600">
                    {item.detail}
                  </td>
                  <td className="px-6 py-3.5">
                    <span className="inline-block rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-right text-xs text-slate-500">
                    {formatDate(item.time)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
