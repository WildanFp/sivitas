"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BookMarked } from "lucide-react";
import { BimbinganDosenStats } from "@/features/dosen-bimbingan/components/BimbinganDosenStats";
import { BimbinganDosenFilters as BimbinganDosenFiltersComponent } from "@/features/dosen-bimbingan/components/BimbinganDosenFilters";
import { BimbinganDosenTable } from "@/features/dosen-bimbingan/components/BimbinganDosenTable";
import type { BimbinganDosen, BimbinganDosenFilters } from "@/features/dosen-bimbingan/types";
import { useSeminars } from "@/features/dosen-tugas-akhir/hooks/useDosenTugasAkhir";
import type { SeminarFilterParams } from "@/features/dosen-tugas-akhir/types/dosenTugasAkhir";

// ==================
// DUMMY DATA (for demonstration when API returns empty)
// ==================

const DUMMY_BIMBINGAN: BimbinganDosen[] = [
  {
    idTugasAkhirSeminar: 1,
    idJudulTugasAkhir: 101,
    nim: "230101001",
    namaMahasiswa: "Ahmad Fauzi",
    judul: "Implementasi Artificial Intelligence untuk Prediksi Cuaca dengan Machine Learning Algorithms",
    jenis: "usulan",
    status: "scheduled",
    jadwal: "2025-04-01T08:00:00",
    createdAt: "2025-03-18T10:00:00",
    updatedAt: "2025-03-18T10:00:00",
  },
  {
    idTugasAkhirSeminar: 2,
    idJudulTugasAkhir: 102,
    nim: "230101002",
    namaMahasiswa: "Bella Safira",
    judul: "Pengembangan Mobile Health App dengan Integration Smart Watch untuk Monitoring Pasien",
    jenis: "usulan",
    status: "completed",
    jadwal: "2025-03-25T10:00:00",
    createdAt: "2025-03-10T09:00:00",
    updatedAt: "2025-03-25T15:00:00",
  },
  {
    idTugasAkhirSeminar: 3,
    idJudulTugasAkhir: 103,
    nim: "230101003",
    namaMahasiswa: "Candra Kusuma",
    judul: "Blockchain untuk Supply Chain Traceability pada Industri Makanan Halal",
    jenis: "hasil",
    status: "approved",
    createdAt: "2025-03-15T11:00:00",
    updatedAt: "2025-03-15T14:30:00",
  },
  {
    idTugasAkhirSeminar: 4,
    idJudulTugasAkhir: 104,
    nim: "230101004",
    namaMahasiswa: "Dina Pertiwi",
    judul: "User Experience Design untuk E-learning Platform dengan Accessibility Features",
    jenis: "hasil",
    status: "scheduled",
    jadwal: "2025-04-02T13:00:00",
    createdAt: "2025-03-20T13:00:00",
    updatedAt: "2025-03-20T13:00:00",
  },
  {
    idTugasAkhirSeminar: 5,
    idJudulTugasAkhir: 105,
    nim: "230101005",
    namaMahasiswa: "Eko Prasetyo",
    judul: "IoT-based Smart Parking System dengan License Plate Recognition",
    jenis: "usulan",
    status: "pending",
    createdAt: "2025-03-22T08:30:00",
    updatedAt: "2025-03-22T08:30:00",
  },
  {
    idTugasAkhirSeminar: 6,
    idJudulTugasAkhir: 106,
    nim: "230101006",
    namaMahasiswa: "Fitri Handayani",
    judul: "Sentiment Analysis pada Social Media untuk Brand Monitoring Real-time",
    jenis: "usulan",
    status: "completed",
    jadwal: "2025-03-20T14:00:00",
    createdAt: "2025-03-08T10:00:00",
    updatedAt: "2025-03-20T16:00:00",
  },
  {
    idTugasAkhirSeminar: 7,
    idJudulTugasAkhir: 107,
    nim: "230101007",
    namaMahasiswa: "Gilang Ramadhan",
    judul: "Augmented Reality untuk Virtual Tourism dengan 360-degree Panoramic View",
    jenis: "hasil",
    status: "scheduled",
    jadwal: "2025-04-05T11:00:00",
    createdAt: "2025-03-25T11:00:00",
    updatedAt: "2025-03-25T11:00:00",
  },
  {
    idTugasAkhirSeminar: 8,
    idJudulTugasAkhir: 108,
    nim: "230101008",
    namaMahasiswa: "Hesti Suryani",
    judul: "Edge Computing Framework untuk Low-latency IoT Applications",
    jenis: "hasil",
    status: "approved",
    createdAt: "2025-03-17T14:00:00",
    updatedAt: "2025-03-17T17:30:00",
  },
  {
    idTugasAkhirSeminar: 9,
    idJudulTugasAkhir: 109,
    nim: "230101009",
    namaMahasiswa: "Indra Wijaya",
    judul: "Natural Language Processing untuk Automatic Text Summarization pada Dokumen Hukum",
    jenis: "usulan",
    status: "pending",
    createdAt: "2025-03-28T09:00:00",
    updatedAt: "2025-03-28T09:00:00",
  },
  {
    idTugasAkhirSeminar: 10,
    idJudulTugasAkhir: 110,
    nim: "230101010",
    namaMahasiswa: "Joko Susilo",
    judul: "Computer Vision untuk Quality Control pada Production Line Manufacturing",
    jenis: "usulan",
    status: "completed",
    jadwal: "2025-03-12T10:30:00",
    createdAt: "2025-03-10T11:00:00",
    updatedAt: "2025-03-12T15:30:00",
  },
];

// ==================
// MAIN PAGE COMPONENT
// ==================

export default function BimbinganDosenPage() {
  const [filters, setFilters] = useState<BimbinganDosenFilters>({
    search: "",
    status: "all",
  });

  // Fetch bimbingan data
  const { data, isLoading } = useQuery({
    queryKey: ["bimbingan", filters],
    queryFn: async () => {
      try {
        const params: SeminarFilterParams = {
          keyword: filters.search || undefined,
          status: filters.status === "all" ? undefined : filters.status,
        };
        const response = await useSeminars({
          status: params.status,
          keyword: params.keyword,
        });
        return response.data || [];
      } catch (error) {
        // Return dummy data if API fails or returns empty
        return DUMMY_BIMBINGAN;
      }
    },
  });

  const bimbingan = (data || []) as BimbinganDosen[];

  // Filter data (additional client-side filtering if needed)
  const filteredBimbingan = bimbingan.filter((bimbingan) => {
    const matchesSearch =
      !filters.search ||
      bimbingan.namaMahasiswa?.toLowerCase().includes(filters.search.toLowerCase()) ||
      bimbingan.nim?.toLowerCase().includes(filters.search.toLowerCase()) ||
      bimbingan.judul?.toLowerCase().includes(filters.search.toLowerCase());
    const matchesStatus = filters.status === "all" || bimbingan.status === filters.status;
    return matchesSearch && matchesStatus;
  });

  // Handle view profile
  const handleViewProfile = (bimbingan: BimbinganDosen) => {
    console.log("View profile:", bimbingan);
    // TODO: Navigate to profile page or open modal
  };

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Bimbingan Skripsi
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <BookMarked size={12} />
                Portal Dosen
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400 mt-1">
              Kelola bimbingan dan penilaian seminar mahasiswa
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <BimbinganDosenStats bimbingan={bimbingan} />

        {/* Filters Section */}
        <BimbinganDosenFiltersComponent filters={filters} onFiltersChange={setFilters} />

        {/* Data Table Section */}
        <BimbinganDosenTable
          bimbingan={filteredBimbingan}
          isLoading={isLoading}
          onViewProfile={handleViewProfile}
        />

        {/* Quick Action Card - Full Width */}
        <div className="bg-indigo-600 rounded-2xl p-6 text-white overflow-hidden relative group shadow-lg shadow-indigo-100">
          <div className="absolute -right-4 -bottom-4 w-full h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight">
                Panduan Pembimbingan Skripsi
              </h3>
              <p className="text-[11px] text-indigo-100 opacity-80 leading-relaxed">
                Dalam pembimbingan skripsi, dosen bertanggung jawab membimbing
                mahasiswa dari awal hingga selesai. Pastikan memberikan bimbingan yang
                konstruktif dan mendukung perkembangan akademik mahasiswa.
              </p>
            </div>
            <button className="bg-white text-indigo-600 text-[10px] font-black px-6 py-3 rounded-xl hover:bg-yellow-400 hover:text-white transition-all transform active:scale-95 whitespace-nowrap shadow-xl shadow-indigo-900/10">
              PANDUAN PEMBIMBINGAN
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
