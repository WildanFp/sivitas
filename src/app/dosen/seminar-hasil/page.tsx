"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Presentation, BookMarked } from "lucide-react";
import { SeminarHasilStats } from "@/features/dosen-seminar-hasil/components/SeminarHasilStats";
import { SeminarHasilFilters as SeminarHasilFiltersComponent } from "@/features/dosen-seminar-hasil/components/SeminarHasilFilters";
import { SeminarHasilTable } from "@/features/dosen-seminar-hasil/components/SeminarHasilTable";
import type { SeminarHasil, SeminarHasilFilters } from "@/features/dosen-seminar-hasil/types";
import { dosenTugasAkhirService } from "@/features/dosen-tugas-akhir/services/dosenTugasAkhirService";
import type { SeminarFilterParams } from "@/features/dosen-tugas-akhir/types/dosenTugasAkhir";

// ==================
// DUMMY DATA (for demonstration when API returns empty)
// ==================

const DUMMY_SEMINARS: SeminarHasil[] = [
  {
    idTugasAkhirSeminar: 1,
    idJudulTugasAkhir: 201,
    nim: "230102021",
    namaMahasiswa: "Andi Wijaya",
    judul: "Implementasi Deep Learning untuk Deteksi Penyakit Daun Tanaman Padi menggunakan Convolutional Neural Network",
    jenis: "hasil",
    jadwal: "2025-03-18T08:00:00",
    status: "scheduled",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-03-05T10:00:00",
    updatedAt: "2025-03-12T14:30:00",
  },
  {
    idTugasAkhirSeminar: 2,
    idJudulTugasAkhir: 202,
    nim: "230102022",
    namaMahasiswa: "Belinda Putri",
    judul: "Analisis Sentimen Berita Ekonomi Indonesia dengan Natural Language Processing dan Time Series Analysis",
    jenis: "hasil",
    jadwal: "2025-03-21T10:00:00",
    status: "scheduled",
    myRoles: ["Penelaah"],
    createdAt: "2025-03-06T09:00:00",
    updatedAt: "2025-03-13T11:20:00",
  },
  {
    idTugasAkhirSeminar: 3,
    idJudulTugasAkhir: 203,
    nim: "230102023",
    namaMahasiswa: "Caesar Pratama",
    judul: "Pengembangan Sistem Rekomendasi Film dengan Collaborative Filtering berbasis User Preferences",
    jenis: "hasil",
    status: "approved",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-03-02T08:30:00",
    updatedAt: "2025-03-14T16:45:00",
  },
  {
    idTugasAkhirSeminar: 4,
    idJudulTugasAkhir: 204,
    nim: "230102024",
    namaMahasiswa: "Dina Marlina",
    judul: "Evaluasi User Experience pada Aplikasi E-Commerce Mobile dengan Heuristic Evaluation",
    jenis: "hasil",
    jadwal: "2025-03-10T13:00:00",
    status: "completed",
    myRoles: ["Wakil Komisi"],
    createdAt: "2025-03-01T11:00:00",
    updatedAt: "2025-03-10T15:00:00",
  },
  {
    idTugasAkhirSeminar: 5,
    idJudulTugasAkhir: 205,
    nim: "230102025",
    namaMahasiswa: "Eko Susanto",
    judul: "Optimasi Algoritma Sorting untuk Big Data Processing menggunakan Parallel Computing",
    jenis: "hasil",
    status: "pending",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-03-07T14:00:00",
    updatedAt: "2025-03-07T14:00:00",
  },
  {
    idTugasAkhirSeminar: 6,
    idJudulTugasAkhir: 206,
    nim: "230102026",
    namaMahasiswa: "Feri Anggara",
    judul: "Internet of Things untuk Monitoring Kesehatan Lansia dengan Fitur Emergency Alert",
    jenis: "hasil",
    jadwal: "2025-03-26T14:00:00",
    status: "scheduled",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-03-08T10:30:00",
    updatedAt: "2025-03-15T09:15:00",
  },
  {
    idTugasAkhirSeminar: 7,
    idJudulTugasAkhir: 207,
    nim: "230102027",
    namaMahasiswa: "Gita Permata",
    judul: "Analisis Performa Cloud Storage dengan berbagai Konfigurasi RAID untuk Enterprise",
    jenis: "hasil",
    status: "submitted",
    myRoles: ["Penelaah"],
    createdAt: "2025-03-09T08:00:00",
    updatedAt: "2025-03-16T12:30:00",
  },
  {
    idTugasAkhirSeminar: 8,
    idJudulTugasAkhir: 208,
    nim: "230102028",
    namaMahasiswa: "Hendra Gunawan",
    judul: "Virtual Reality Training Simulator untuk Operator Alat Berat di Industri Pertambangan",
    jenis: "hasil",
    jadwal: "2025-03-15T09:00:00",
    status: "completed",
    myRoles: ["Wakil Komisi"],
    createdAt: "2025-03-03T13:00:00",
    updatedAt: "2025-03-15T11:00:00",
  },
  {
    idTugasAkhirSeminar: 9,
    idJudulTugasAkhir: 209,
    nim: "230102029",
    namaMahasiswa: "Indri Lestari",
    judul: "Blockchain-based Certificate Verification System untuk Institusi Pendidikan",
    jenis: "hasil",
    status: "approved",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-03-04T09:30:00",
    updatedAt: "2025-03-17T10:00:00",
  },
  {
    idTugasAkhirSeminar: 10,
    idJudulTugasAkhir: 210,
    nim: "230102030",
    namaMahasiswa: "Joko Anwar",
    judul: "Real-time Object Detection untuk Monitoring Lalu Lintas dengan YOLOv8 dan Edge Computing",
    jenis: "hasil",
    jadwal: "2025-04-02T08:00:00",
    status: "scheduled",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-03-10T11:00:00",
    updatedAt: "2025-03-18T14:45:00",
  },
  {
    idTugasAkhirSeminar: 11,
    idJudulTugasAkhir: 211,
    nim: "230102031",
    namaMahasiswa: "Kartika Dewi",
    judul: "Personalized Learning Path dengan Knowledge Graph dan Adaptive Testing",
    jenis: "hasil",
    status: "pending",
    myRoles: ["Penelaah"],
    createdAt: "2025-03-11T10:00:00",
    updatedAt: "2025-03-11T10:00:00",
  },
  {
    idTugasAkhirSeminar: 12,
    idJudulTugasAkhir: 212,
    nim: "230102032",
    namaMahasiswa: "Lukman Prakoso",
    judul: "Multi-modal Fusion untuk Sentiment Analysis pada Video dengan Audio dan Text",
    jenis: "hasil",
    jadwal: "2025-03-28T13:00:00",
    status: "scheduled",
    myRoles: ["Wakil Komisi"],
    createdAt: "2025-03-12T08:30:00",
    updatedAt: "2025-03-19T15:30:00",
  },
  {
    idTugasAkhirSeminar: 13,
    idJudulTugasAkhir: 213,
    nim: "230102033",
    namaMahasiswa: "Maya Sari",
    judul: "Energy Harvesting dari Vibrasi Mekanik untuk IoT Devices menggunakan Piezoelectric",
    jenis: "hasil",
    status: "submitted",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-03-13T09:00:00",
    updatedAt: "2025-03-20T11:00:00",
  },
  {
    idTugasAkhirSeminar: 14,
    idJudulTugasAkhir: 214,
    nim: "230102034",
    namaMahasiswa: "Novi Ramadhani",
    judul: "Autonomous Drone Navigation dengan Computer Vision dan SLAM untuk Indoor Mapping",
    jenis: "hasil",
    jadwal: "2025-03-08T10:00:00",
    status: "completed",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-03-02T11:30:00",
    updatedAt: "2025-03-08T12:00:00",
  },
  {
    idTugasAkhirSeminar: 15,
    idJudulTugasAkhir: 215,
    nim: "230102035",
    namaMahasiswa: "Oscar Kurniawan",
    judul: "Distributed Ledger Technology untuk Supply Chain Management pada Perusahaan Manufaktur",
    jenis: "hasil",
    status: "approved",
    myRoles: ["Penelaah"],
    createdAt: "2025-03-03T14:00:00",
    updatedAt: "2025-03-21T13:45:00",
  },
  {
    idTugasAkhirSeminar: 16,
    idJudulTugasAkhir: 216,
    nim: "230102036",
    namaMahasiswa: "Putri Wulandari",
    judul: "Federated Learning Framework untuk Healthcare Data dengan Privacy Preservation",
    jenis: "hasil",
    jadwal: "2025-04-05T09:00:00",
    status: "scheduled",
    myRoles: ["Wakil Komisi"],
    createdAt: "2025-03-14T08:00:00",
    updatedAt: "2025-03-22T10:30:00",
  },
  {
    idTugasAkhirSeminar: 17,
    idJudulTugasAkhir: 217,
    nim: "230102037",
    namaMahasiswa: "Qori Aulia",
    judul: "3D Reconstruction dari 2D Images dengan Neural Radiance Fields (NeRF)",
    jenis: "hasil",
    status: "pending",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-03-15T09:30:00",
    updatedAt: "2025-03-15T09:30:00",
  },
  {
    idTugasAkhirSeminar: 18,
    idJudulTugasAkhir: 218,
    nim: "230102038",
    namaMahasiswa: "Rendi Hartono",
    judul: "Software-defined Networking untuk Network Orchestration pada Cloud Infrastructure",
    jenis: "hasil",
    status: "submitted",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-03-16T10:00:00",
    updatedAt: "2025-03-23T14:15:00",
  },
  {
    idTugasAkhirSeminar: 19,
    idJudulTugasAkhir: 219,
    nim: "230102039",
    namaMahasiswa: "Siti Aminah",
    judul: "Augmented Reality untuk Remote Assistance pada Maintenance Industri dengan Hand Tracking",
    jenis: "hasil",
    jadwal: "2025-03-22T11:00:00",
    status: "completed",
    myRoles: ["Penelaah"],
    createdAt: "2025-03-04T12:00:00",
    updatedAt: "2025-03-22T13:00:00",
  },
  {
    idTugasAkhirSeminar: 20,
    idJudulTugasAkhir: 220,
    nim: "230102040",
    namaMahasiswa: "Tio Kurniawan",
    judul: "Quantum-resistant Cryptography dengan Lattice-based Algorithms untuk Secure Communications",
    jenis: "hasil",
    jadwal: "2025-04-08T08:00:00",
    status: "scheduled",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-03-17T08:30:00",
    updatedAt: "2025-03-24T11:45:00",
  },
];

// ==================
// MAIN PAGE COMPONENT
// ==================

export default function SeminarHasilPage() {
  const [filters, setFilters] = useState<SeminarHasilFilters>({
    search: "",
    status: "all",
    startDate: "",
    endDate: "",
  });

  // Fetch seminar data
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["seminars", "hasil", filters],
    queryFn: async () => {
      try {
        const params: SeminarFilterParams = {
          type: "hasil",
          keyword: filters.search || undefined,
          status: filters.status === "all" ? undefined : filters.status,
          startDate: filters.startDate || undefined,
          endDate: filters.endDate || undefined,
        };
        const response = await dosenTugasAkhirService.getSeminars(params);
        return response.data || [];
      } catch (error) {
        // Return dummy data if API fails or returns empty
        return DUMMY_SEMINARS;
      }
    },
  });

  const seminars = (data || []) as SeminarHasil[];

  // Filter data (additional client-side filtering if needed)
  const filteredSeminars = seminars.filter((seminar) => {
    const matchesSearch =
      !filters.search ||
      seminar.namaMahasiswa?.toLowerCase().includes(filters.search.toLowerCase()) ||
      seminar.nim?.toLowerCase().includes(filters.search.toLowerCase()) ||
      seminar.judul?.toLowerCase().includes(filters.search.toLowerCase());
    const matchesStatus = filters.status === "all" || seminar.status === filters.status;
    return matchesSearch && matchesStatus;
  });

  // Handle view detail
  const handleViewDetail = (seminar: SeminarHasil) => {
    console.log("View seminar detail:", seminar);
    // TODO: Navigate to detail page or open modal
  };

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Seminar Hasil
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <BookMarked size={12} />
                Portal Dosen
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400 mt-1">
              Monitoring dan penilaian seminar hasil tugas akhir
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <SeminarHasilStats seminars={seminars} />

        {/* Filters Section */}
        <SeminarHasilFiltersComponent filters={filters} onFiltersChange={setFilters} />

        {/* Data Table Section */}
        <SeminarHasilTable
          seminars={filteredSeminars}
          isLoading={isLoading}
          onViewDetail={handleViewDetail}
        />

        {/* Quick Action Card - Full Width */}
        <div className="bg-indigo-600 rounded-2xl p-6 text-white overflow-hidden relative group shadow-lg shadow-indigo-100">
          <div className="absolute -right-4 -bottom-4 w-full h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight">
                Panduan Penilaian Seminar Hasil
              </h3>
              <p className="text-[11px] text-indigo-100 opacity-80 leading-relaxed">
                Pastikan semua penilaian seminar hasil diisi secara objektif dan
                sesuai dengan kriteria yang telah ditetapkan. Evaluasi hasil penelitian,
                analisis data, dan kesimpulan mahasiswa secara mendalam.
              </p>
            </div>
            <button className="bg-white text-indigo-600 text-[10px] font-black px-6 py-3 rounded-xl hover:bg-yellow-400 hover:text-white transition-all transform active:scale-95 whitespace-nowrap shadow-xl shadow-indigo-900/10">
              PANDUAN PENILAIAN
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
