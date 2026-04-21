"use client";

import * as React from "react";
import { Activity, Calendar, Download, Sparkles } from "lucide-react";
import { KegiatanCard } from "@/features/kegiatan/components/KegiatanCard";
import { Button } from "@/components/ui/button";
import { useGetLevelKegiatan } from "@/features/kegiatan/hooks/useGetLevelKegiatan";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";

// Icon mapping for different kegiatan levels
const iconMap = [
  {
    icon: Activity,
    iconBgColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
  {
    icon: Sparkles,
    iconBgColor: "bg-teal-50",
    iconColor: "text-teal-600",
  },
  {
    icon: Calendar,
    iconBgColor: "bg-pink-50",
    iconColor: "text-pink-600",
  },
];

export default function KegiatanPage() {
  const { data, isLoading, isError, error } = useGetLevelKegiatan({
    limit: 10,
  });

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Manajemen Kegiatan
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <Activity size={12} />
                Portal Kegiatan
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400">
              Kelola dan pantau berbagai tingkat kegiatan mahasiswa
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
              Tambah Kegiatan
            </Button>
          </div>
        </div>

        {/* Error State */}
        {isError && (
          <Alert variant="destructive">
            <AlertDescription>
              Gagal memuat data kegiatan:{" "}
              {error?.message || "Terjadi kesalahan"}
            </AlertDescription>
          </Alert>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-[180px] w-full rounded-xl" />
              </div>
            ))}
          </div>
        )}

        {/* Kegiatan Cards */}
        {!isLoading && !isError && data?.data && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.data.map((kegiatan, index) => {
              const iconConfig = iconMap[index % iconMap.length];
              return (
                <KegiatanCard
                  key={kegiatan.id}
                  title={kegiatan.namaLevelkegiatan}
                  description={`Dibuat pada: ${new Date(kegiatan.createdAt).toLocaleDateString("id-ID")}`}
                  {...iconConfig}
                />
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && data?.data?.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Activity className="h-12 w-12 text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-600 mb-2">
              Belum Ada Kegiatan
            </h3>
            <p className="text-sm text-slate-400">
              Mulai tambahkan kegiatan untuk melihatnya di sini
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
