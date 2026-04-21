"use client";

import * as React from "react";
import {
  Archive,
  Download,
  Plus,
  Award,
  ShieldCheck,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CertificationStats } from "@/features/sertifikat/components/CertificationStats";
import { CertificationList } from "@/features/sertifikat/components/CertificationList";
import { CertificationForm } from "@/features/sertifikat/components/CertificationForm";

export default function SertifikatPage() {
  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Koleksi Sertifikasi
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <Archive size={12} />
                Portal Sertifikasi
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400">
              Kelola kredensial profesional, sertifikat keahlian, dan riwayat
              lisensi Anda
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
            >
              <Download size={14} />
              Ekspor Laporan
            </Button>
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2">
              <Plus size={16} />
              Ajukan Sertifikasi
            </Button>
          </div>
        </div>

        {/* Overview Stats */}
        <CertificationStats />

        {/* Main Management Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Certification List */}
          <div className="lg:col-span-12 xl:col-span-7">
            <CertificationList />
          </div>

          {/* Right Column: Form & Info */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-8">
            <CertificationForm />

            {/* Verification Tip Box */}
            <div className="bg-linear-to-br from-indigo-500/5 to-transparent border border-indigo-100 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-indigo-100 flex items-center justify-center text-indigo-600">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">
                    Sistem Verifikasi Otomatis
                  </h4>
                  <p className="text-xs font-medium text-slate-400">
                    Sertifikasi dari AHA & British Council akan diverifikasi
                    secara otomatis dalam 24 jam.
                  </p>
                </div>
              </div>
              <Button className="h-9 rounded-xl bg-white border border-indigo-100 text-indigo-600 hover:bg-indigo-50 font-bold text-xs shadow-none whitespace-nowrap px-6">
                Baca Selengkapnya
              </Button>
            </div>
          </div>
        </div>

        {/* Footer Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
          <div className="bg-indigo-600 rounded-2xl p-8 text-white relative overflow-hidden group shadow-lg shadow-indigo-200 border border-white/10">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:scale-125 transition-transform duration-700" />
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner border border-white/20 text-white shrink-0">
                <Award size={32} />
              </div>
              <div>
                <h3 className="text-lg font-black tracking-tight mb-1">
                  Butuh Bantuan Validasi?
                </h3>
                <p className="text-indigo-100 text-xs font-medium opacity-80 leading-relaxed mb-4">
                  Jika sertifikasi Anda tidak kunjung terverifikasi setelah 3
                  hari kerja, silakan hubungi pusat bantuan akademik.
                </p>
                <Button className="bg-white text-indigo-600 hover:bg-yellow-400 hover:text-white transition-all transform active:scale-95 text-[10px] font-black h-9 px-6 rounded-xl">
                  HUBUNGI AKADEMIK
                </Button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <FileText size={18} className="text-indigo-600" />
              <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest">
                Panduan Dokumen
              </h4>
            </div>
            <p className="text-xs font-medium text-slate-400 leading-relaxed mb-6">
              Unggah file dalam format PDF untuk kualitas terbaik. Pastikan
              resolusi scan minimal 300 DPI untuk memudahkan sistem OCR kami
              mengenali kredo sertifikat Anda.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Format PDF", "Maks 5MB", "Anti-Blur", "Scan Asli"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
