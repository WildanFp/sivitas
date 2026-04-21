"use client";

import { Award, Building2, Download, GraduationCap } from "lucide-react";
import { BeasiswaCard } from "@/features/beasiswa/components/BeasiswaCard";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { MOCK_DATA } from "@/features/beasiswa/services/beasiswaService";

export default function BeasiswaPage() {
  // Use static data directly
  const data = { data: MOCK_DATA };

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Informasi Beasiswa
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <Award size={12} />
                Portal Beasiswa
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400">
              Temukan dan lamar peluang beasiswa untuk masa depanmu
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
            >
              <Download size={14} />
              Panduan Beasiswa
            </Button>
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2">
              <Building2 size={16} />
              Mitra Beasiswa
            </Button>
          </div>
        </div>

        {/* Content */}
        {data.data && (
          <div className="space-y-8">
            {/* Beasiswa Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.data.map((beasiswa) => (
                <BeasiswaCard key={beasiswa.id} {...beasiswa} />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {data.data.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <GraduationCap className="h-12 w-12 text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-600 mb-2">
              Belum Ada Informasi Beasiswa
            </h3>
            <p className="text-sm text-slate-400">
              Saat ini belum ada beasiswa yang tersedia. Cek lagi nanti!
            </p>
          </div>
        )}
      </div>
      <Toaster />
    </div>
  );
}
