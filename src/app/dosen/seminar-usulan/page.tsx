"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Presentation, BookMarked } from "lucide-react";
import { SeminarStats } from "@/features/dosen-seminar-usulan/components/SeminarStats";
import { SeminarFilters } from "@/features/dosen-seminar-usulan/components/SeminarFilters";
import { SeminarTable } from "@/features/dosen-seminar-usulan/components/SeminarTable";
import { SeminarUsulan, SeminarUsulanFilters } from "@/features/dosen-seminar-usulan/types";
import { dosenTugasAkhirService } from "@/features/dosen-tugas-akhir/services/dosenTugasAkhirService";
import type { SeminarFilterParams, Seminar } from "@/features/dosen-tugas-akhir/types/dosenTugasAkhir";

// ==================
// DUMMY DATA (for demonstration when API returns empty)
// ==================

const DUMMY_SEMINARS: SeminarUsulan[] = [
  {
    idTugasAkhirSeminar: 1,
    idJudulTugasAkhir: 101,
    nim: "230102001",
    namaMahasiswa: "Ahmad Rizky Pratama",
    judul: "Implementasi Machine Learning untuk Prediksi Harga Saham Menggunakan LSTM Neural Network",
    jenis: "usulan",
    jadwal: "2025-03-15T08:00:00",
    status: "scheduled",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-03-01T10:00:00",
    updatedAt: "2025-03-10T14:30:00",
  },
  {
    idTugasAkhirSeminar: 2,
    idJudulTugasAkhir: 102,
    nim: "230102002",
    namaMahasiswa: "Sarah Putri Amelia",
    judul: "Pengembangan Aplikasi E-Commerce Berbasis Progressive Web App dengan Fitur Offline Capability",
    jenis: "usulan",
    jadwal: "2025-03-20T10:00:00",
    status: "scheduled",
    myRoles: ["Penelaah"],
    createdAt: "2025-03-02T09:00:00",
    updatedAt: "2025-03-11T11:20:00",
  },
  {
    idTugasAkhirSeminar: 3,
    idJudulTugasAkhir: 103,
    nim: "230102003",
    namaMahasiswa: "Budi Santoso",
    judul: "Analisis Sentimen Publik terhadap Kebijakan Digital Nasional Menggunakan Social Media Mining",
    jenis: "usulan",
    status: "approved",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-02-28T08:30:00",
    updatedAt: "2025-03-12T16:45:00",
  },
  {
    idTugasAkhirSeminar: 4,
    idJudulTugasAkhir: 104,
    nim: "230102004",
    namaMahasiswa: "Dewi Lestari",
    judul: "Design Thinking dalam Pengembangan User Interface untuk Aplikasi Kesehatan Mental",
    jenis: "usulan",
    jadwal: "2025-02-28T13:00:00",
    status: "completed",
    myRoles: ["Wakil Komisi"],
    createdAt: "2025-02-20T11:00:00",
    updatedAt: "2025-02-28T15:00:00",
  },
  {
    idTugasAkhirSeminar: 5,
    idJudulTugasAkhir: 105,
    nim: "230102005",
    namaMahasiswa: "Eko Prasetyo",
    judul: "Optimasi Query Database menggunakan Indexing Strategy untuk Meningkatkan Performa Sistem",
    jenis: "usulan",
    status: "pending",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-03-05T14:00:00",
    updatedAt: "2025-03-05T14:00:00",
  },
  {
    idTugasAkhirSeminar: 6,
    idJudulTugasAkhir: 106,
    nim: "230102006",
    namaMahasiswa: "Fitriani",
    judul: "Penerapan Microservices Architecture pada Enterprise Application untuk Scalability",
    jenis: "usulan",
    jadwal: "2025-03-25T14:00:00",
    status: "scheduled",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-03-06T10:30:00",
    updatedAt: "2025-03-13T09:15:00",
  },
  {
    idTugasAkhirSeminar: 7,
    idJudulTugasAkhir: 107,
    nim: "230102007",
    namaMahasiswa: "Gunawan Wibowo",
    judul: "Cybersecurity Threat Detection Menggunakan Anomaly Detection Algorithm",
    jenis: "usulan",
    status: "submitted",
    myRoles: ["Penelaah"],
    createdAt: "2025-03-07T08:00:00",
    updatedAt: "2025-03-14T12:30:00",
  },
  {
    idTugasAkhirSeminar: 8,
    idJudulTugasAkhir: 108,
    nim: "230102008",
    namaMahasiswa: "Hesti Kusuma",
    judul: "IoT-based Smart Home System dengan Integrasi Voice Control dan Energy Monitoring",
    jenis: "usulan",
    jadwal: "2025-03-10T09:00:00",
    status: "completed",
    myRoles: ["Wakil Komisi"],
    createdAt: "2025-02-25T13:00:00",
    updatedAt: "2025-03-10T11:00:00",
  },
  {
    idTugasAkhirSeminar: 9,
    idJudulTugasAkhir: 109,
    nim: "230102009",
    namaMahasiswa: "Indra Wijaya",
    judul: "Cloud Computing Cost Optimization dengan Automated Resource Scaling",
    jenis: "usulan",
    status: "approved",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-02-27T09:30:00",
    updatedAt: "2025-03-15T10:00:00",
  },
  {
    idTugasAkhirSeminar: 10,
    idJudulTugasAkhir: 110,
    nim: "230102010",
    namaMahasiswa: "Joko Susilo",
    judul: "Natural Language Processing untuk Document Classification pada Sistem Manajemen Arsip Digital",
    jenis: "usulan",
    jadwal: "2025-03-30T08:00:00",
    status: "scheduled",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-03-08T11:00:00",
    updatedAt: "2025-03-16T14:45:00",
  },
  {
    idTugasAkhirSeminar: 11,
    idJudulTugasAkhir: 111,
    nim: "230102011",
    namaMahasiswa: "Kartika Sari",
    judul: "Augmented Reality untuk Visualisasi Produk pada E-commerce Fashion",
    jenis: "usulan",
    status: "pending",
    myRoles: ["Penelaah"],
    createdAt: "2025-03-09T10:00:00",
    updatedAt: "2025-03-09T10:00:00",
  },
  {
    idTugasAkhirSeminar: 12,
    idJudulTugasAkhir: 112,
    nim: "230102012",
    namaMahasiswa: "Lukman Hakim",
    judul: "Big Data Analytics untuk Customer Segmentation pada Industri Retail",
    jenis: "usulan",
    jadwal: "2025-03-22T13:00:00",
    status: "scheduled",
    myRoles: ["Wakil Komisi"],
    createdAt: "2025-03-10T08:30:00",
    updatedAt: "2025-03-17T15:30:00",
  },
  {
    idTugasAkhirSeminar: 13,
    idJudulTugasAkhir: 113,
    nim: "230102013",
    namaMahasiswa: "Maya Indah",
    judul: "Blockchain Implementation untuk Supply Chain Transparency pada Industri Makanan",
    jenis: "usulan",
    status: "submitted",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-03-11T09:00:00",
    updatedAt: "2025-03-18T11:00:00",
  },
  {
    idTugasAkhirSeminar: 14,
    idJudulTugasAkhir: 114,
    nim: "230102014",
    namaMahasiswa: "Novi Anggraeni",
    judul: "Robotic Process Automation untuk Streamlining Business Processes pada Perusahaan",
    jenis: "usulan",
    jadwal: "2025-03-05T10:00:00",
    status: "completed",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-02-22T11:30:00",
    updatedAt: "2025-03-05T12:00:00",
  },
  {
    idTugasAkhirSeminar: 15,
    idJudulTugasAkhir: 115,
    nim: "230102015",
    namaMahasiswa: "Oscar Pratama",
    judul: "Mobile App Development dengan Flutter untuk Financial Management System",
    jenis: "usulan",
    status: "approved",
    myRoles: ["Penelaah"],
    createdAt: "2025-02-26T14:00:00",
    updatedAt: "2025-03-19T13:45:00",
  },
  {
    idTugasAkhirSeminar: 16,
    idJudulTugasAkhir: 116,
    nim: "230102016",
    namaMahasiswa: "Putri Ayu",
    judul: "Data Visualization Dashboard dengan Interactive Charts untuk Business Intelligence",
    jenis: "usulan",
    jadwal: "2025-04-01T09:00:00",
    status: "scheduled",
    myRoles: ["Wakil Komisi"],
    createdAt: "2025-03-12T08:00:00",
    updatedAt: "2025-03-20T10:30:00",
  },
  {
    idTugasAkhirSeminar: 17,
    idJudulTugasAkhir: 117,
    nim: "230102017",
    namaMahasiswa: "Qori Rahma",
    judul: "Edge Computing Implementation untuk Real-time Data Processing pada IoT Devices",
    jenis: "usulan",
    status: "pending",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-03-13T09:30:00",
    updatedAt: "2025-03-13T09:30:00",
  },
  {
    idTugasAkhirSeminar: 18,
    idJudulTugasAkhir: 118,
    nim: "230102018",
    namaMahasiswa: "Rendi Saputra",
    judul: "Software Testing Automation untuk Quality Assurance pada Agile Development",
    jenis: "usulan",
    status: "submitted",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-03-14T10:00:00",
    updatedAt: "2025-03-21T14:15:00",
  },
  {
    idTugasAkhirSeminar: 19,
    idJudulTugasAkhir: 119,
    nim: "230102019",
    namaMahasiswa: "Siti Nurhaliza",
    judul: "Virtual Reality Application untuk Corporate Training dan Employee Onboarding",
    jenis: "usulan",
    jadwal: "2025-03-18T11:00:00",
    status: "completed",
    myRoles: ["Penelaah"],
    createdAt: "2025-02-28T12:00:00",
    updatedAt: "2025-03-18T13:00:00",
  },
  {
    idTugasAkhirSeminar: 20,
    idJudulTugasAkhir: 120,
    nim: "230102020",
    namaMahasiswa: "Tio Ferdian",
    judul: "DevOps Pipeline Automation dengan CI/CD untuk Faster Deployment",
    jenis: "usulan",
    jadwal: "2025-04-05T08:00:00",
    status: "scheduled",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-03-15T08:30:00",
    updatedAt: "2025-03-22T11:45:00",
  },
];

// ==================
// MAIN PAGE COMPONENT
// ==================

export default function SeminarUsulanPage() {
  const [filters, setFilters] = useState<SeminarUsulanFilters>({
    search: "",
    status: "all",
    startDate: "",
    endDate: "",
  });

  // Fetch seminar data
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["seminars", "usulan", filters],
    queryFn: async () => {
      try {
        const params: SeminarFilterParams = {
          type: "usulan",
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

  const seminars = (data || []) as SeminarUsulan[];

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
  const handleViewDetail = (seminar: SeminarUsulan) => {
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
              Seminar Usulan
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <BookMarked size={12} />
                Portal Dosen
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400 mt-1">
              Monitoring dan penilaian seminar usulan (Proposal) tugas akhir
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <SeminarStats seminars={seminars} />

        {/* Filters Section */}
        <SeminarFilters filters={filters} onFiltersChange={setFilters} />

        {/* Data Table Section */}
        <SeminarTable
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
                Panduan Penilaian Seminar Usulan
              </h3>
              <p className="text-[11px] text-indigo-100 opacity-80 leading-relaxed">
                Pastikan semua penilaian seminar usulan diisi secara objektif dan
                sesuai dengan kriteria yang telah ditetapkan. Gunakan form penilaian
                yang tersedia untuk memberikan nilai dan feedback kepada mahasiswa.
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
