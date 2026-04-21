"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Chrome,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Grainient from "@/components/Grainient";

const DEMO_ACCOUNTS = [
  { label: "Admin", email: "ikramraid@mora.com", password: "bujel123" },
  { label: "Dosen", email: "dosen1@gmail.com", password: "password" },
  { label: "Mahasiswa", email: "msh34@gmail.com", password: "password" },
] as const;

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
    <div className="min-h-screen w-full flex flex-col font-sans bg-[#f9f9f9] text-[#1a1c1c] antialiased relative overflow-hidden">
      {/* ── Grainient Background ── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Grainient
          color1="#a89fff"
          color2="#fffdc3"
          color3="#cccccc"
          timeSpeed={0.25}
          colorBalance={0}
          warpStrength={1}
          warpFrequency={5}
          warpSpeed={2}
          warpAmplitude={50}
          blendAngle={0}
          blendSoftness={0.05}
          rotationAmount={500}
          noiseScale={2}
          grainAmount={0.1}
          grainScale={2}
          grainAnimated={false}
          contrast={1.5}
          gamma={1}
          saturation={1}
          centerX={0}
          centerY={0}
          zoom={0.9}
        />
      </div>

      {/* ── Top Bar ── */}
      <header className="w-full px-6 md:px-10 pt-6 md:pt-8 flex items-center justify-between relative z-10">
        <Link
          href="/"
          className="flex items-center gap-2 font-black text-2xl tracking-tighter text-[#1a1c1c]"
        >
          <Image
            src="/assets/png hitam.png"
            alt="Mora Logo"
            width={40}
            height={40}
            className="object-contain"
          />
          mora
        </Link>

        <Link
          href="/"
          className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-md border border-white/60 text-xs font-bold uppercase tracking-widest text-[#1a1c1c] hover:text-[#4f39f6] hover:bg-white transition-all"
        >
          <ArrowLeft
            size={14}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Kembali
        </Link>
      </header>

      {/* ── Main ── */}
      <main className="flex-1 flex items-center justify-center px-6 py-10 relative z-10">
        <div className="w-full max-w-[440px] animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-black text-[#1a1c1c] tracking-tighter mb-2 drop-shadow-[0_1px_1px_rgba(255,255,255,0.6)]">
              Selamat Datang
            </h1>
            <p className="text-sm font-semibold text-[#1a1c1c]/70 drop-shadow-[0_1px_1px_rgba(255,255,255,0.6)]">
              Masuk untuk mengakses portal akademikmu
            </p>
          </div>

          {/* Card */}
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-white/60 shadow-[0_20px_60px_-15px_rgba(79,57,246,0.25)] overflow-hidden">
            <div className="px-7 py-7">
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
                    className={`flex-1 text-[10px] font-black uppercase tracking-widest py-2 rounded-full border-2 transition-all active:scale-95 ${
                      email === acc.email
                        ? "bg-[#4f39f6] text-white border-[#4f39f6]"
                        : "bg-white text-[#464556] border-[#e0e0e0] hover:border-[#4f39f6] hover:text-[#4f39f6]"
                    }`}
                  >
                    {acc.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                {/* Email */}
                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-[#464556]">
                    Email
                  </Label>
                  <div className="relative group/input">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#464556]/50 group-focus-within/input:text-[#4f39f6] transition-colors">
                      <Mail size={16} strokeWidth={2.5} />
                    </div>
                    <Input
                      type="email"
                      placeholder="name@university.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12 bg-[#f9f9f9] border border-[#e0e0e0]/60 rounded-2xl pl-11 text-[#1a1c1c] placeholder:text-[#464556]/40 focus-visible:ring-[#4f39f6]/20 focus-visible:border-[#4f39f6] transition-all text-sm font-semibold"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-[#464556]">
                      Password
                    </Label>
                    <a
                      href="#"
                      className="text-[10px] font-black text-[#4f39f6] hover:text-[#3504e0] uppercase tracking-widest transition-colors"
                    >
                      Lupa password?
                    </a>
                  </div>
                  <div className="relative group/input">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#464556]/50 group-focus-within/input:text-[#4f39f6] transition-colors">
                      <Lock size={16} strokeWidth={2.5} />
                    </div>
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-12 bg-[#f9f9f9] border border-[#e0e0e0]/60 rounded-2xl pl-11 pr-12 text-[#1a1c1c] placeholder:text-[#464556]/40 focus-visible:ring-[#4f39f6]/20 focus-visible:border-[#4f39f6] transition-all text-sm font-semibold"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#464556]/50 hover:text-[#1a1c1c] transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff size={16} strokeWidth={2.5} />
                      ) : (
                        <Eye size={16} strokeWidth={2.5} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Error */}
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-2xl p-3 flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                    <AlertCircle
                      className="text-red-500 shrink-0"
                      size={16}
                      strokeWidth={2.5}
                    />
                    <p className="text-xs font-bold text-red-600 leading-tight">
                      {error}
                    </p>
                  </div>
                )}

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 bg-[#4f39f6] hover:bg-[#3504e0] text-white font-black rounded-full transition-all active:scale-[0.98] group flex items-center justify-center gap-2 text-xs uppercase tracking-widest"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Masuk
                      <ArrowRight
                        size={16}
                        strokeWidth={2.5}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </>
                  )}
                </Button>
              </form>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-[#e0e0e0]/60" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest">
                  <span className="bg-white px-4 text-[#464556]/60">atau</span>
                </div>
              </div>

              {/* Google */}
              <Button
                variant="outline"
                className="h-12 w-full bg-white border border-[#e0e0e0]/60 text-[#1a1c1c] hover:bg-[#f0f0f5] hover:border-[#1a1c1c] rounded-full font-black text-xs uppercase tracking-widest gap-2.5 transition-all"
              >
                <Chrome size={16} strokeWidth={2.5} />
                Continue with Google
              </Button>
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-xs font-semibold text-[#1a1c1c]/70 mt-6 drop-shadow-[0_1px_1px_rgba(255,255,255,0.6)]">
            Belum punya akun?{" "}
            <a
              href="#"
              className="text-[#4f39f6] font-black hover:text-[#3504e0] transition-colors"
            >
              Hubungi IT Support
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
