"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FlaskConical } from "lucide-react";
import { PraktikumStats } from "@/features/dosen-praktikum/components/PraktikumStats";
import { PraktikumFilters } from "@/features/dosen-praktikum/components/PraktikumFilters";
import { PraktikumTable } from "@/features/dosen-praktikum/components/PraktikumTable";
import { PraktikumDetailModal } from "@/features/dosen-praktikum/components/PraktikumDetailModal";
import { PraktikumDosen, PraktikumFilters as PraktikumFiltersType } from "@/features/dosen-praktikum/types";
import axiosInstance from "@/services/axiosInstance";

// ==================
// API SERVICE
// ==================

const BASE = "/akademik/dosen/list-jadwal-praktikum";

const praktikumService = {
  getPraktikum: async (params?: Record<string, unknown>): Promise<{ data: PraktikumDosen[] }> => {
    const response = await axiosInstance.get(BASE, { params });
    return response.data;
  },
};

// ==================
// DUMMY DATA (for demonstration when API returns empty)
// ==================

const DUMMY_PRAKTIKUMS: PraktikumDosen[] = [];

// ==================
// MAIN PAGE COMPONENT
// ==================

export default function PraktikumDosenPage() {
  const [filters, setFilters] = useState<PraktikumFiltersType>({
    search: "",
    mataKuliah: "all",
    status: "all",
    semester: "all",
  });
  const [selectedPraktikum, setSelectedPraktikum] = useState<PraktikumDosen | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Fetch praktikum data
  const { data, isLoading } = useQuery({
    queryKey: ["praktikum-dosen"],
    queryFn: async () => {
      try {
        const response = await praktikumService.getPraktikum();
        return response.data || [];
      } catch (error) {
        // Return empty array if API fails
        return [];
      }
    },
  });

  const praktikums = data || [];

  // Get unique kelompok PBL options
  const kelompokOptions = Array.from(
    new Set(praktikums.map((p) => p.kelompokPbl).filter(Boolean))
  ).sort();

  // Filter data
  const filteredPraktikums = praktikums.filter((item) => {
    const matchesSearch =
      item.topik?.toLowerCase().includes(filters.search.toLowerCase()) ||
      item.kodeJadwal?.toLowerCase().includes(filters.search.toLowerCase()) ||
      item.kelompokPbl?.toLowerCase().includes(filters.search.toLowerCase()) ||
      item.lokasi?.toLowerCase().includes(filters.search.toLowerCase());
    return matchesSearch;
  });

  // Handle view detail
  const handleViewDetail = (praktikum: PraktikumDosen) => {
    setSelectedPraktikum(praktikum);
    setIsDetailModalOpen(true);
  };

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Manajemen Praktikum
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <FlaskConical size={12} />
                Portal Dosen
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400 mt-1">
              Kelola kehadiran dan nilai praktikum mahasiswa
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <PraktikumStats praktikums={filteredPraktikums} />

        {/* Filters Section */}
        <PraktikumFilters
          filters={filters}
          mataKuliahOptions={kelompokOptions}
          onFiltersChange={setFilters}
        />

        {/* Data Table Section */}
        <PraktikumTable
          praktikums={filteredPraktikums}
          isLoading={isLoading}
          onView={handleViewDetail}
        />

        {/* Quick Action Card - Full Width */}
        <div className="bg-indigo-600 rounded-2xl p-6 text-white overflow-hidden relative group shadow-lg shadow-indigo-100">
          <div className="absolute -right-4 -bottom-4 w-full h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight">
                Butuh Bantuan Mengelola Praktikum?
              </h3>
              <p className="text-[11px] text-indigo-100 opacity-80 leading-relaxed">
                Pastikan semua praktikum sudah terjadwal dengan benar. Kelola kehadiran
                dan nilai mahasiswa secara real-time. Hubungi IT support jika mengalami
                kendala.
              </p>
            </div>
            <button className="bg-white text-indigo-600 text-[10px] font-black px-6 py-3 rounded-xl hover:bg-yellow-400 hover:text-white transition-all transform active:scale-95 whitespace-nowrap shadow-xl shadow-indigo-900/10">
              KONTAK SUPPORT
            </button>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <PraktikumDetailModal
        open={isDetailModalOpen}
        onOpenChange={setIsDetailModalOpen}
        praktikum={selectedPraktikum}
      />
    </div>
  );
}
