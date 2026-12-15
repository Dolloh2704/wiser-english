"use client";

import { useState } from "react";
import { Download, Search, Trash2 } from "lucide-react";
import type { LeadRecord, LeadStatus } from "@/lib/storage";

const LEAD_STATUS_OPTIONS: LeadStatus[] = [
  "Chờ tư vấn",
  "Đã liên hệ Zalo",
  "Đã đăng ký học",
];

type AdminLeadsTabProps = {
  leads: LeadRecord[];
  onStatusChange: (id: string, status: LeadStatus) => void;
  onDelete: (id: string) => void;
};

function escapeCsvCell(value: string): string {
  const safe = value.replace(/"/g, '""');
  return `"${safe}"`;
}

export default function AdminLeadsTab({
  leads,
  onStatusChange,
  onDelete,
}: AdminLeadsTabProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | LeadStatus>("all");

  const filtered = leads.filter((lead) => {
    const matchesStatus =
      statusFilter === "all" || lead.status === statusFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      lead.fullName.toLowerCase().includes(q) ||
      lead.phone.replace(/\s/g, "").includes(q.replace(/\s/g, "")) ||
      lead.courseOrService.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const handleExportCsv = () => {
    const headers = [
      "Họ và tên",
      "Số điện thoại / Zalo",
      "Đối tượng",
      "Khóa học / Dịch vụ quan tâm",
      "Nguồn",
      "Ghi chú",
      "Trạng thái",
      "Thời gian đăng ký",
    ];
    const rows = filtered.map((l) => [
      l.fullName,
      l.phone,
      l.audience,
      l.courseOrService,
      l.source,
      l.note,
      l.status,
      new Date(l.createdAt).toLocaleString("vi-VN"),
    ]);

    // Thêm UTF-8 BOM (\uFEFF) để Microsoft Excel hiển thị chuẩn tiếng Việt
    const csvContent =
      "\uFEFF" +
      [headers, ...rows]
        .map((row) => row.map((cell) => escapeCsvCell(String(cell))).join(","))
        .join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `wiser-english-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-4 border-b border-slate-100 p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="font-heading text-base font-extrabold text-navy">
            Danh sách Đăng ký Tư vấn &amp; Báo giá ({filtered.length})
          </h2>
          <p className="text-xs text-slate-500">
            Đồng bộ tự động từ Form trang chủ, trang Liên hệ và Form Báo giá
            dịch thuật.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-56 sm:flex-none">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo Tên / SĐT..."
              className="w-full rounded-xl border border-slate-300 py-2 pr-3 pl-9 text-xs text-navy outline-none focus:border-medical focus:ring-2 focus:ring-medical/20 sm:text-sm"
            />
          </div>

          <select
            aria-label="Lọc theo trạng thái"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as "all" | LeadStatus)
            }
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-navy outline-none focus:border-medical sm:text-sm"
          >
            <option value="all">Tất cả trạng thái</option>
            {LEAD_STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-emerald-700 sm:text-sm"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Xuất file CSV (Excel)
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50 text-xs font-bold text-slate-500 uppercase">
              <th className="px-6 py-3">Học viên</th>
              <th className="px-6 py-3">Khóa học / Dịch vụ</th>
              <th className="px-6 py-3">Ghi chú</th>
              <th className="px-6 py-3">Trạng thái</th>
              <th className="px-6 py-3 text-right">Xóa</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-10 text-center text-sm text-slate-500"
                >
                  Không tìm thấy học viên nào khớp bộ lọc hiện tại.
                </td>
              </tr>
            ) : (
              filtered.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50/70">
                  <td className="px-6 py-4">
                    <p className="font-bold text-navy">{lead.fullName}</p>
                    <p className="text-xs font-semibold text-medical-dark">
                      {lead.phone}
                    </p>
                    <p className="text-[11px] text-slate-400">{lead.audience}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-navy">
                      {lead.courseOrService}
                    </p>
                    <span className="mt-1 inline-block rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {lead.source}
                    </span>
                  </td>
                  <td className="max-w-xs px-6 py-4 text-xs leading-relaxed text-slate-600">
                    {lead.note || "—"}
                  </td>
                  <td className="px-6 py-4">
                    <select
                      aria-label={`Đổi trạng thái cho ${lead.fullName}`}
                      value={lead.status}
                      onChange={(e) =>
                        onStatusChange(lead.id, e.target.value as LeadStatus)
                      }
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-navy outline-none focus:border-medical"
                    >
                      {LEAD_STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onDelete(lead.id)}
                      aria-label={`Xóa đăng ký của ${lead.fullName}`}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
