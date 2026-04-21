"use client";

import * as React from "react";
import {
  Calculator,
  Beaker,
  BookOpen,
  Group,
  Download,
  Calendar,
} from "lucide-react";
import { ClassCard } from "@/features/classes/components/ClassCard";
import { TodayTaskCard } from "@/features/classes/components/TodayTaskCard";
import { SidebarSchedule } from "@/features/classes/components/SidebarSchedule";
import { Button } from "@/components/ui/button";

const classesData = [
  {
    title: "Matematika Tingkat Lanjut",
    icon: Calculator,
    iconBgColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
    metricValue: "94%",
    metricLabel: "3,5%",
    description: "Kehadiran 30 hari terakhir: 26 dari 28 sesi dihadiri.",
    progressValue: 75,
    progressLabel: "Penyelesaian Mata Kuliah",
  },
  {
    title: "Kimia Organik",
    icon: Beaker,
    iconBgColor: "bg-teal-50",
    iconColor: "text-teal-600",
    metricValue: "88%",
    metricLabel: "1,2%",
    description: "Kehadiran lab sempurna semester ini. Pertahankan!",
    progressValue: 45,
    progressLabel: "Jam lab tercatat",
  },
  {
    title: "Sastra & Seni",
    icon: BookOpen,
    iconBgColor: "bg-pink-50",
    iconColor: "text-pink-600",
    metricValue: "92%",
    metricLabel: "2,4%",
    description: "Top 3 mahasiswa paling aktif dalam diskusi forum.",
    progressValue: 60,
    progressLabel: "Progres membaca",
  },
];

export default function ClassesPage() {
  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Manajemen Kelas
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <Group size={12} />
                Portal Ruang Kelas
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400">
              Pantau progres belajar, tugas harian, dan jadwal perkuliahan Anda
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
            >
              <Download size={14} />
              Unduh Laporan
            </Button>
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2">
              <Calendar size={16} />
              Jadwal Kuliah
            </Button>
          </div>
        </div>

        {/* Class Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-4 lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {classesData.map((cls, i) => (
                <ClassCard key={i} {...cls} />
              ))}
            </div>
            <TodayTaskCard />
          </div>
          <div className="space-y-6">
            <SidebarSchedule />
          </div>
        </div>
      </div>
    </div>
  );
}
