"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, KeyRound, Lock, Mail, Sparkles } from "lucide-react";
import Logo from "@/components/Logo";

const DEMO_EMAIL = "admin@wiserenglish.info";
const DEMO_PASS = "Wiser@2026";

type AdminLoginProps = {
  onSuccess: () => void;
};

export default function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASS) {
      setError(null);
      onSuccess();
      return;
    }
    setError(
      "Sai email hoặc mật khẩu. Dùng tài khoản mặc định hoặc bấm Đăng nhập nhanh (Chế độ Demo).",
    );
  };

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-linear-to-br from-medical-light/60 via-slate-50 to-white px-4 py-14">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-navy/10">
        <div className="bg-linear-to-r from-navy to-medical-dark px-7 py-6 text-white">
          <Logo inverted />
          <h1 className="mt-5 font-heading text-xl font-extrabold sm:text-2xl">
            Cổng Quản Trị Admin
          </h1>
          <p className="mt-1 text-xs text-slate-200 sm:text-sm">
            Quản lý học viên đăng ký, chấm bài Test Writing, học phí &amp; lịch
            khai giảng.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-7">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="admin-email"
              className="block text-sm font-bold text-navy"
            >
              Email quản trị
            </label>
            <div className="relative mt-1.5">
              <Mail
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={DEMO_EMAIL}
                className="w-full rounded-xl border border-slate-300 py-2.5 pr-4 pl-10 text-sm text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-bold text-navy"
            >
              Mật khẩu
            </label>
            <div className="relative mt-1.5">
              <Lock
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-300 py-2.5 pr-4 pl-10 text-sm text-navy outline-none transition focus:border-medical focus:ring-2 focus:ring-medical/20"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-extrabold text-white transition-colors hover:bg-medical-dark"
          >
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            Đăng nhập quản trị
          </button>

          <div className="relative py-1 text-center">
            <span className="absolute inset-x-0 top-1/2 h-px bg-slate-200" />
            <span className="relative bg-white px-3 text-xs font-semibold text-slate-400">
              hoặc
            </span>
          </div>

          <button
            type="button"
            onClick={onSuccess}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-extrabold text-navy shadow-md shadow-accent/30 transition-colors hover:bg-accent-dark hover:text-white"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Đăng nhập nhanh (Chế độ Demo)
          </button>

          <p className="rounded-xl bg-slate-50 p-3 text-center text-xs text-slate-500 ring-1 ring-slate-100">
            Tài khoản mặc định: <strong>{DEMO_EMAIL}</strong> · Mật khẩu:{" "}
            <strong>{DEMO_PASS}</strong>
          </p>
        </form>
      </div>
    </section>
  );
}
