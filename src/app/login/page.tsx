"use client";

import * as React from "react";
import {
  Sparkles,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Chrome,
  AlertCircle,
  ShieldCheck,
  LayoutDashboard,
  GraduationCap,
  Bell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const DEMO_ACCOUNTS = [
  { label: "Admin", email: "ikramraid@mora.com", password: "bujel123" },
  { label: "Dosen", email: "dosen1@gmail.com", password: "password" },
  { label: "Mahasiswa", email: "msh34@gmail.com", password: "password" },
] as const;

const FEATURES = [
  {
    icon: LayoutDashboard,
    iconBg: "bg-indigo-500/15",
    iconColor: "text-indigo-400",
    title: "Dashboard Terpadu",
    desc: "Pantau semua aktivitas akademik dalam satu tampilan ringkas.",
  },
  {
    icon: GraduationCap,
    iconBg: "bg-teal-500/15",
    iconColor: "text-teal-400",
    title: "Manajemen Kelas",
    desc: "Kelola mata kuliah, jadwal, dan nilai dengan mudah.",
  },
  {
    icon: Bell,
    iconBg: "bg-violet-500/15",
    iconColor: "text-violet-400",
    title: "Notifikasi Real-time",
    desc: "Tetap terhubung dengan pengumuman dan update terbaru.",
  },
  {
    icon: ShieldCheck,
    iconBg: "bg-pink-500/15",
    iconColor: "text-pink-400",
    title: "Akses Berbasis Peran",
    desc: "Hak akses aman untuk Admin, Dosen, dan Mahasiswa.",
  },
];

export default function LoginPage() {
  const [email, setEmail] = React.useState<string>(DEMO_ACCOUNTS[0].email);
  const [password, setPassword] = React.useState<string>(
    DEMO_ACCOUNTS[0].password
  );
  const [showPassword, setShowPassword] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      setError(null);
      const { authService } = await import("@/services/authService");
      const loginData = await authService.login({ email, password });

      if (loginData.accessToken) {
        localStorage.setItem("token", loginData.accessToken);

        let role = "mahasiswa";
        let name = loginData.email.split("@")[0];
        try {
          const base64Url = loginData.accessToken.split(".")[1];
          const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
          const jsonPayload = decodeURIComponent(
            atob(base64)
              .split("")
              .map(
                (c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)
              )
              .join("")
          );
          const decoded = JSON.parse(jsonPayload);
          if (decoded.role) role = decoded.role;
          if (decoded.namaLengkap) name = decoded.namaLengkap;
        } catch (e) {
          console.error("Failed to decode token", e);
        }

        localStorage.setItem(
          "user",
          JSON.stringify({ email: loginData.email, name, role })
        );
        setIsLoading(false);
        window.location.href = "/dashboard";
      }
    } catch (err: unknown) {
      setIsLoading(false);
      const message =
        err && typeof err === "object" && "response" in err
          ? (err as { response?: { data?: { message?: string } } }).response
              ?.data?.message
          : null;
      setError(
        message ||
          (err instanceof Error
            ? err.message
            : "Invalid email address or password. Please try again.")
      );
    }
  };

  return (
    <div className="min-h-screen w-full flex font-sans">
      {/* ── Left Panel ── */}
      <div className="hidden lg:flex lg:w-[55%] xl:w-[60%] flex-col bg-slate-950 relative overflow-hidden">
        {/* Ambient glows */}
        <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-[-15%] right-[-5%] w-[45%] h-[45%] bg-violet-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-[40%] right-[20%] w-[25%] h-[25%] bg-teal-600/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Dot-grid overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[length:28px_28px] pointer-events-none" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3 px-10 pt-10">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30">
            <Sparkles className="text-white" size={22} />
          </div>
          <span className="text-white text-xl font-black tracking-tight">
            MORA
          </span>
        </div>

        {/* Hero section */}
        <div className="relative z-10 flex-1 flex flex-col justify-center px-10 xl:px-16 pb-10">
          <p className="text-[11px] font-black uppercase tracking-widest text-indigo-400 mb-4">
            Platform Akademik Terpadu
          </p>
          <h2 className="text-3xl xl:text-4xl font-black text-white leading-tight tracking-tight mb-4">
            Satu platform untuk
            <br />
            <span className="text-indigo-400">semua kebutuhan</span>
            <br />
            akademikmu
          </h2>
          <p className="text-sm text-slate-400 font-medium max-w-sm leading-relaxed mb-12">
            MORA menghubungkan mahasiswa, dosen, dan admin dalam ekosistem
            akademik yang terintegrasi dan efisien.
          </p>

          {/* Feature list */}
          <div className="flex flex-col gap-5 max-w-sm">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="flex items-start gap-4">
                  <div
                    className={`w-9 h-9 shrink-0 ${f.iconBg} rounded-xl flex items-center justify-center mt-0.5`}
                  >
                    <Icon className={f.iconColor} size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white leading-tight mb-0.5">
                      {f.title}
                    </p>
                    <p className="text-xs font-medium text-slate-500 leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom status bar */}
        <div className="relative z-10 flex items-center gap-6 px-10 pb-8">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-pulse" />
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              System Live
            </span>
          </div>
          <div className="w-px h-3 bg-slate-800" />
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            v2.4.0 Stable
          </span>
        </div>
      </div>

      {/* ── Right Panel (Login Form) ── */}
      <div className="w-full lg:w-[45%] xl:w-[40%] flex flex-col items-center justify-center bg-slate-50 px-6 py-10 relative">
        {/* Mobile-only logo */}
        <div className="lg:hidden flex items-center gap-3 mb-10 self-start">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30">
            <Sparkles className="text-white" size={18} />
          </div>
          <span className="text-slate-800 text-lg font-black tracking-tight">
            MORA
          </span>
        </div>

        {/* Card */}
        <div className="w-full max-w-[400px] animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm shadow-indigo-100/20 overflow-hidden">
            {/* Card Header */}
            <div className="px-8 pt-8 pb-6 border-b border-slate-50">
              <h1 className="text-xl font-black text-slate-800 tracking-tight mb-1">
                Selamat Datang
              </h1>
              <p className="text-sm font-medium text-slate-400">
                Masukkan kredensial untuk mengakses portal
              </p>
            </div>

            {/* Card Body */}
            <div className="px-8 py-6">
              {/* Role quick-select */}
              <div className="flex gap-2 mb-6">
                {DEMO_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.label}
                    type="button"
                    onClick={() => {
                      setEmail(acc.email);
                      setPassword(acc.password);
                      setError(null);
                    }}
                    className={`flex-1 text-[10px] font-black uppercase tracking-widest py-1.5 rounded-xl border transition-all ${
                      email === acc.email
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-200"
                        : "bg-slate-50 text-slate-400 border-slate-100 hover:border-indigo-200 hover:text-indigo-500"
                    }`}
                  >
                    {acc.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                {/* Email */}
                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Email Address
                  </Label>
                  <div className="relative group/input">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/input:text-indigo-500 transition-colors">
                      <Mail size={16} />
                    </div>
                    <Input
                      type="email"
                      placeholder="name@university.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-11 bg-slate-50 border-slate-100 rounded-xl pl-10 text-slate-800 placeholder:text-slate-300 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-400 transition-all text-sm font-medium"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Password
                    </Label>
                    <a
                      href="#"
                      className="text-[10px] font-bold text-indigo-500 hover:text-indigo-600 transition-colors"
                    >
                      Forgot password?
                    </a>
                  </div>
                  <div className="relative group/input">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/input:text-indigo-500 transition-colors">
                      <Lock size={16} />
                    </div>
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-11 bg-slate-50 border-slate-100 rounded-xl pl-10 pr-11 text-slate-800 placeholder:text-slate-300 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-400 transition-all text-sm font-medium"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div className="bg-red-50 border border-red-100 rounded-xl p-3 flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                    <AlertCircle className="text-red-400 shrink-0" size={16} />
                    <p className="text-xs font-bold text-red-500 leading-tight">
                      {error}
                    </p>
                  </div>
                )}

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md shadow-indigo-100 transition-all active:scale-[0.98] group flex items-center justify-center gap-2 text-xs uppercase tracking-widest"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Sign In to Dashboard
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </>
                  )}
                </Button>
              </form>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-100" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest">
                  <span className="bg-white px-4 text-slate-300">
                    Or continue with
                  </span>
                </div>
              </div>

              {/* Google */}
              <Button
                variant="outline"
                className="h-10 w-full bg-white border-slate-100 text-slate-600 hover:bg-slate-50 hover:text-slate-800 rounded-xl font-bold text-xs gap-2.5 transition-all shadow-sm"
              >
                <Chrome size={16} />
                Continue with Google
              </Button>
            </div>

            {/* Card Footer */}
            <div className="px-8 py-4 bg-slate-50/50 border-t border-slate-50 text-center">
              <p className="text-xs font-medium text-slate-400">
                Don&apos;t have an account?{" "}
                <a
                  href="#"
                  className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors"
                >
                  Contact IT Support
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
