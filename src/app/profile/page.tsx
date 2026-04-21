"use client";

import * as React from "react";
import {
  User,
  Mail,
  MapPin,
  Phone,
  GraduationCap,
  ShieldCheck,
  Settings,
  Camera,
  Edit3,
  Globe,
  Github as GithubIcon,
  Twitter,
  Linkedin,
  BookOpen,
  Trophy,
  Clock,
  ChevronRight,
  CreditCard,
  Calendar,
  Star as StarIcon,
  Sparkles as SparklesIcon,
  Shield,
  Zap,
  FlaskConical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  return (
    <div className="p-6">
      <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Profile Header Card */}
        <div className="relative group">
          <div className="absolute inset-0 bg-linear-to-r from-indigo-600 to-violet-600 rounded-[32px] blur-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-500" />
          <div className="relative bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative">
                <Avatar className="h-32 w-32 border-4 border-slate-50 shadow-xl ring-1 ring-slate-100">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Lukmon" />
                  <AvatarFallback>RI</AvatarFallback>
                </Avatar>
                <Button
                  size="icon"
                  className="absolute bottom-0 right-0 h-9 w-9 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg border-2 border-white transition-transform hover:scale-110"
                >
                  <Camera size={16} />
                </Button>
              </div>

              <div className="flex-1 space-y-4 text-center md:text-left">
                <div className="space-y-1">
                  <h1 className="text-3xl font-black text-slate-800 tracking-tight">
                    Raid Abdurahman Ikram
                  </h1>
                  <p className="text-sm font-bold text-indigo-600 uppercase tracking-widest flex items-center justify-center md:justify-start gap-2">
                    <GraduationCap size={16} />
                    Sarjana Ilmu Komputer
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                  <Badge
                    variant="secondary"
                    className="bg-slate-50 text-slate-500 font-bold text-[10px] uppercase tracking-wider py-1 px-3 rounded-xl border-slate-100 flex items-center gap-1.5"
                  >
                    <CreditCard size={12} className="text-indigo-500" />
                    NIM: 2024-8831
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-indigo-50 text-indigo-600 font-bold text-[10px] uppercase tracking-wider py-1 px-3 rounded-xl border-none ring-1 ring-indigo-100 flex items-center gap-1.5"
                  >
                    <Calendar size={12} className="text-indigo-500" />
                    4th Semester
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="bg-teal-50 text-teal-600 font-bold text-[10px] uppercase tracking-wider py-1 px-3 rounded-xl border-none ring-1 ring-teal-100 flex items-center gap-1.5"
                  >
                    <StarIcon size={12} className="text-teal-500" />
                    IPK: 3.92 / 4.0
                  </Badge>
                </div>

                <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
                  <Button
                    variant="outline"
                    className="h-10 rounded-xl px-6 font-bold text-xs gap-2 border-slate-200 text-slate-600 hover:bg-slate-50 transition-all"
                  >
                    <Edit3 size={14} />
                    Edit Profil
                  </Button>
                  <div className="h-10 w-px bg-slate-100 mx-2" />
                  <div className="flex items-center gap-2">
                    {[Globe, GithubIcon, Twitter, Linkedin].map((Icon, i) => (
                      <Button
                        key={i}
                        variant="ghost"
                        size="icon"
                        className="h-9 w-9 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
                      >
                        <Icon size={18} />
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="hidden lg:block w-px h-24 bg-slate-100" />

              <div className="hidden lg:flex flex-col items-end gap-2 text-right">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Kelengkapan Akun
                </p>
                <div className="flex items-center gap-3 w-40">
                  <Progress
                    value={85}
                    className="h-2 bg-slate-50 border border-slate-100"
                  />
                  <span className="text-xs font-black text-slate-800">85%</span>
                </div>
                <p className="text-[11px] font-medium text-slate-400 italic">
                  Lengkapi biodata Anda untuk mencapai 100%
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column (Personal & Security) */}
          <div className="lg:col-span-4 space-y-8">
            <Card className="rounded-[32px] border-slate-100 shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50/50 p-6 border-b border-slate-100/50">
                <CardTitle className="text-sm font-bold text-slate-800 flex items-center gap-2">
                  <User size={18} className="text-indigo-600" />
                  Informasi Pribadi
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-4">
                  {[
                    {
                      icon: Mail,
                      label: "Alamat Email",
                      value: "ikramraid@mora.com",
                      color: "text-indigo-600",
                      bg: "bg-indigo-50",
                    },
                    {
                      icon: Phone,
                      label: "Nomor Telepon",
                      value: "+1 (555) 001-2234",
                      color: "text-rose-600",
                      bg: "bg-rose-50",
                    },
                    {
                      icon: MapPin,
                      label: "Lokasi Kampus",
                      value: "Main Campus, Block C",
                      color: "text-teal-600",
                      bg: "bg-teal-50",
                    },
                    {
                      icon: GraduationCap,
                      label: "Program Studi",
                      value: "Computer Science & Engineering",
                      color: "text-amber-600",
                      bg: "bg-amber-50",
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 group/item">
                      <div
                        className={cn(
                          "h-11 w-11 rounded-2xl flex items-center justify-center transition-all duration-300",
                          item.bg,
                          item.color,
                          "shadow-xs ring-1 ring-white/10 group-hover/item:scale-110",
                        )}
                      >
                        <item.icon size={20} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          {item.label}
                        </p>
                        <p className="text-xs font-black text-slate-700 truncate">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-[32px] border-slate-100 shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50/50 p-6 border-b border-slate-100/50">
                <CardTitle className="text-sm font-bold text-slate-800 flex items-center gap-2">
                  <Trophy size={18} className="text-yellow-600" />
                  Sertifikasi & Lencana
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 px-0">
                <div className="flex px-6 items-center gap-4 mb-6">
                  <div className="flex -space-x-3 overflow-hidden">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="h-10 w-10 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center shadow-sm"
                      >
                        <Trophy size={16} className="text-yellow-500" />
                      </div>
                    ))}
                  </div>
                  <div className="text-xs font-bold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                    +12 lagi
                  </div>
                </div>
                <div className="border-t border-slate-100 pt-4 px-6">
                  <Button
                    variant="ghost"
                    className="w-full justify-between h-10 group text-indigo-600 font-bold text-xs p-0 hover:bg-transparent"
                  >
                    Lihat Galeri Pencapaian
                    <ChevronRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-[32px] border-slate-100 shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50/50 p-6 border-b border-slate-100/50">
                <CardTitle className="text-sm font-bold text-slate-800 flex items-center gap-2">
                  <ShieldCheck size={18} className="text-teal-600" />
                  Keamanan Akun
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="p-4 rounded-2xl bg-teal-50/50 border border-teal-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-teal-700">
                      Autentikasi Dua Faktor
                    </span>
                    <Badge className="bg-teal-600 text-white border-none text-[9px] uppercase tracking-widest py-0.5">
                      Aktif
                    </Badge>
                  </div>
                  <p className="text-[10px] font-medium text-teal-600 leading-relaxed">
                    Akun Anda diamankan dengan 2FA menggunakan Google
                    Authenticator.
                  </p>
                </div>
                <Button
                  variant="outline"
                  className="w-full h-10 rounded-xl font-bold text-xs border-slate-100 hover:bg-slate-50 transition-all"
                >
                  Atur Ulang Kata Sandi
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Right Column (Academic & Settings) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Academic Progress */}
              <Card className="rounded-[32px] border-slate-100 shadow-sm overflow-hidden transition-all hover:shadow-md">
                <CardHeader className="p-6 pb-0">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-2xl bg-indigo-50 text-indigo-600 shadow-inner">
                      <BookOpen size={20} />
                    </div>
                    <Badge
                      variant="secondary"
                      className="bg-indigo-500/10 text-indigo-600 border-none font-bold text-[10px] flex items-center gap-1.5"
                    >
                      <SparklesIcon size={12} className="text-indigo-500" />
                      SEMESTER INI
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-xl font-black text-slate-800 tracking-tight">
                      Kemajuan Akademik
                    </h3>
                    <p className="text-xs font-bold text-slate-400">
                      Bachelor of Computer Science & Engineering
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        SKS Selesai
                      </p>
                      <div className="flex items-end gap-2 text-slate-800">
                        <span className="text-2xl font-black">124</span>
                        <span className="text-xs font-black text-slate-400 mb-1">
                          / 148
                        </span>
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        Peringkat Semester
                      </p>
                      <div className="flex items-end gap-2 text-indigo-600">
                        <span className="text-2xl font-black">#04</span>
                        <span className="text-xs font-black text-slate-400 mb-1">
                          Tebaik 2%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <p className="text-[10px] font-black text-slate-800 uppercase tracking-widest">
                        Kelulusan Program
                      </p>
                      <p className="text-xs font-black text-indigo-600">
                        83.7%
                      </p>
                    </div>
                    <Progress
                      value={84}
                      className="h-2.5 bg-slate-50 border border-slate-100"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Current Courses */}
              <Card className="rounded-[32px] border-slate-100 shadow-sm overflow-hidden transition-all hover:shadow-md">
                <CardHeader className="p-6 border-b border-slate-100/50 flex flex-row items-center justify-between">
                  <CardTitle className="text-sm font-bold text-slate-800">
                    Perkuliahan Aktif
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400 hover:text-indigo-600"
                  >
                    <Clock size={16} />
                  </Button>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-100 max-h-[300px] overflow-y-auto scrollbar-hide">
                    {[
                      {
                        name: "Advanced Algorithms",
                        code: "CS-401",
                        credits: 4,
                        type: "Core",
                      },
                      {
                        name: "Deep Learning Intro",
                        code: "AI-302",
                        credits: 3,
                        type: "Elective",
                      },
                      {
                        name: "Cloud Infrastructure",
                        code: "SYS-405",
                        credits: 3,
                        type: "Lab",
                      },
                      {
                        name: "Cybersecurity Ops",
                        code: "SEC-331",
                        credits: 4,
                        type: "Core",
                      },
                    ].map((course, i) => (
                      <div
                        key={i}
                        className="p-4 px-6 hover:bg-slate-50/50 transition-colors flex items-center justify-between group"
                      >
                        <div className="space-y-1 min-w-0">
                          <h4 className="text-xs font-bold text-slate-800 truncate group-hover:text-indigo-600 transition-colors">
                            {course.name}
                          </h4>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                              {course.code}
                            </span>
                            <span className="w-1 h-1 bg-slate-200 rounded-full" />
                            <span className="text-[10px] font-bold text-slate-400 italic">
                              {course.credits} SKS
                            </span>
                          </div>
                        </div>
                        <Badge
                          variant="secondary"
                          className={cn(
                            "border-none text-[10px] font-bold rounded-lg flex items-center gap-1 px-2.5 py-1",
                            course.type === "Core" &&
                            "bg-rose-50 text-rose-600",
                            course.type === "Pilihan" &&
                            "bg-amber-50 text-amber-600",
                            course.type === "Praktikum" &&
                            "bg-blue-50 text-blue-600",
                          )}
                        >
                          {course.type === "Wajib" && <Shield size={10} />}
                          {course.type === "Pilihan" && <Zap size={10} />}
                          {course.type === "Praktikum" && (
                            <FlaskConical size={10} />
                          )}
                          {course.type}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="rounded-[32px] border-slate-100 shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50/50 p-6 border-b border-slate-100/50 flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-bold text-slate-800 flex items-center gap-2">
                  <Settings size={18} className="text-indigo-600" />
                  Pengaturan Profil
                </CardTitle>
                <Button
                  variant="ghost"
                  className="h-8 px-3 rounded-lg text-indigo-600 font-bold text-[10px] uppercase tracking-wider hover:bg-indigo-50"
                >
                  Simpan Perubahan
                </Button>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-slate-700">
                          Profil Publik
                        </p>
                        <p className="text-[10px] font-medium text-slate-400">
                          Buat detail profil Anda dapat dilihat oleh mahasiswa
                          lain.
                        </p>
                      </div>
                      <div className="w-10 h-5 bg-indigo-600 rounded-full relative cursor-pointer">
                        <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between opacity-50 grayscale cursor-not-allowed">
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-slate-700">
                          Notifikasi Email
                        </p>
                        <p className="text-[10px] font-medium text-slate-400">
                          Terima laporan aktivitas akademik mingguan.
                        </p>
                      </div>
                      <div className="w-10 h-5 bg-slate-200 rounded-full relative">
                        <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-slate-700">
                          Tampilkan Penghargaan Akademik
                        </p>
                        <p className="text-[10px] font-medium text-slate-400">
                          Tampilkan lencana dan sertifikasi di bagian atas.
                        </p>
                      </div>
                      <div className="w-10 h-5 bg-indigo-600 rounded-full relative cursor-pointer">
                        <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 p-6 rounded-3xl bg-linear-to-r from-indigo-600 to-violet-700 text-white relative overflow-hidden group border-none shadow-2xl shadow-indigo-500/30">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-[80px] group-hover:bg-white/20 transition-colors duration-700" />
                  <div className="relative z-10 space-y-4">
                    <div>
                      <h4 className="text-base font-bold tracking-tight">
                        Preferensi Sistem
                      </h4>
                      <p className="text-xs font-medium text-indigo-100">
                        Sesuaikan perilaku platform MORA untuk akun Anda.
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <Button className="h-9 px-6 rounded-xl bg-white text-indigo-600 hover:bg-indigo-50 font-bold text-[10px] uppercase tracking-wider border-none shadow-lg transition-all">
                        Pengaturan UI Lanjut
                      </Button>
                      <Button
                        variant="outline"
                        className="h-9 px-6 rounded-xl bg-white/10 border-white/20 text-white font-bold text-[10px] uppercase tracking-wider hover:bg-white/20 transition-all"
                      >
                        Ekspor Data
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
