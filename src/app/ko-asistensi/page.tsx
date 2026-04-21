"use client";

import * as React from "react";
import { ClerkshipStats } from "@/features/ko-asistensi/components/ClerkshipStats";
import { RotationSchedules } from "@/features/ko-asistensi/components/RotationSchedules";
import { ClerkshipLogs } from "@/features/ko-asistensi/components/ClerkshipLogs";
import { ClerkshipEvaluations } from "@/features/ko-asistensi/components/ClerkshipEvaluations";
import { BookMarked, Download, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function KoAsistensi() {
  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              KO Asistensi
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <BookMarked size={12} />
                Portal Mahasiswa
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400">
              Pantau kemajuan rotasi klinis, lengkapi logbook, dan tinjau
              evaluasi preseptor
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
            >
              <Download size={14} />
              Unduh Riwayat
            </Button>
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2">
              <Plus size={16} />
              Log Aktivitas Baru
            </Button>
          </div>
        </div>

        {/* Header Stats */}
        <ClerkshipStats />

        {/* Main Grid Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Column: Rotations List */}
          <div className="lg:col-span-4 xl:col-span-3 min-h-[500px]">
            <RotationSchedules />
          </div>

          {/* Middle Column: Activity Logs */}
          <div className="lg:col-span-8 xl:col-span-6 min-h-[500px]">
            <ClerkshipLogs />
          </div>

          {/* Right Column: Evaluations & Stats Summary */}
          <div className="lg:col-span-12 xl:col-span-3 min-h-[500px] space-y-4">
            <ClerkshipEvaluations />
          </div>
        </section>

        {/* Quick Action Card - Full Width */}
        <div className="bg-indigo-600 rounded-2xl p-6 text-white overflow-hidden relative group shadow-lg shadow-indigo-100">
          <div className="absolute -right-4 -bottom-4 w-full h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight">
                Butuh Verifikasi Segera?
              </h3>
              <p className="text-[11px] text-indigo-100 opacity-80 leading-relaxed">
                Kirim pengingat ke preceptor Anda untuk verifikasi logbook yang
                tertunda. Pastikan aktivitas klinis Anda tercatat dengan benar.
              </p>
            </div>
            <button className="bg-white text-indigo-600 text-[10px] font-black px-6 py-3 rounded-xl hover:bg-yellow-400 hover:text-white transition-all transform active:scale-95 whitespace-nowrap shadow-xl shadow-indigo-900/10">
              KIRIM PENGINGAT SEKARANG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
