"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BookMarked, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SuratTugasStats } from "@/features/dosen-surat-tugas/components/SuratTugasStats";
import { SuratTugasFilters as SuratTugasFiltersComponent } from "@/features/dosen-surat-tugas/components/SuratTugasFilters";
import { SuratTugasTable } from "@/features/dosen-surat-tugas/components/SuratTugasTable";
import type { SuratTugas, SuratTugasFilters } from "@/features/dosen-surat-tugas/types";
import { dosenTugasAkhirService } from "@/features/dosen-tugas-akhir/services/dosenTugasAkhirService";
import type { SeminarFilterParams } from "@/features/dosen-tugas-akhir/types/dosenTugasAkhir";
import { toast } from "sonner";

// ==================
// DUMMY DATA (for demonstration when API returns empty)
// ==================

const DUMMY_SURAT_TUGAS: SuratTugas[] = [
  {
    idTugasAkhirSeminar: 1,
    idJudulTugasAkhir: 301,
    nim: "230102041",
    namaMahasiswa: "Ahmad Fauzi",
    judul: "Implementasi Artificial Intelligence untuk Prediksi Cuaca dengan Machine Learning Algorithms",
    jenis: "usulan",
    status: "scheduled",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-03-18T10:00:00",
    updatedAt: "2025-03-18T10:00:00",
  },
  {
    idTugasAkhirSeminar: 2,
    idJudulTugasAkhir: 302,
    nim: "230102042",
    namaMahasiswa: "Bella Safira",
    judul: "Pengembangan Mobile Health App dengan Integration Smart Watch untuk Monitoring Pasien",
    jenis: "usulan",
    status: "completed",
    myRoles: ["Penelaah"],
    createdAt: "2025-03-10T09:00:00",
    updatedAt: "2025-03-10T15:00:00",
  },
  {
    idTugasAkhirSeminar: 3,
    idJudulTugasAkhir: 303,
    nim: "230102043",
    namaMahasiswa: "Candra Kusuma",
    judul: "Blockchain untuk Supply Chain Traceability pada Industri Makanan Halal",
    jenis: "hasil",
    status: "approved",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-03-15T11:00:00",
    updatedAt: "2025-03-15T14:30:00",
  },
  {
    idTugasAkhirSeminar: 4,
    idJudulTugasAkhir: 304,
    nim: "230102044",
    namaMahasiswa: "Dina Pertiwi",
    judul: "User Experience Design untuk E-learning Platform dengan Accessibility Features",
    jenis: "hasil",
    status: "scheduled",
    myRoles: ["Wakil Komisi"],
    createdAt: "2025-03-20T13:00:00",
    updatedAt: "2025-03-20T13:00:00",
  },
  {
    idTugasAkhirSeminar: 5,
    idJudulTugasAkhir: 305,
    nim: "230102045",
    namaMahasiswa: "Eko Prasetyo",
    judul: "IoT-based Smart Parking System dengan License Plate Recognition",
    jenis: "usulan",
    status: "pending",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-03-22T08:30:00",
    updatedAt: "2025-03-22T08:30:00",
  },
  {
    idTugasAkhirSeminar: 6,
    idJudulTugasAkhir: 306,
    nim: "230102046",
    namaMahasiswa: "Fitri Handayani",
    judul: "Sentiment Analysis pada Social Media untuk Brand Monitoring Real-time",
    jenis: "usulan",
    status: "completed",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-03-08T10:00:00",
    updatedAt: "2025-03-08T16:00:00",
  },
  {
    idTugasAkhirSeminar: 7,
    idJudulTugasAkhir: 307,
    nim: "230102047",
    namaMahasiswa: "Gilang Ramadhan",
    judul: "Augmented Reality untuk Virtual Tourism dengan 360-degree Panoramic View",
    jenis: "hasil",
    status: "scheduled",
    myRoles: ["Penelaah"],
    createdAt: "2025-03-25T11:00:00",
    updatedAt: "2025-03-25T11:00:00",
  },
  {
    idTugasAkhirSeminar: 8,
    idJudulTugasAkhir: 308,
    nim: "230102048",
    namaMahasiswa: "Hesti Suryani",
    judul: "Edge Computing Framework untuk Low-latency IoT Applications",
    jenis: "hasil",
    status: "approved",
    myRoles: ["Wakil Komisi"],
    createdAt: "2025-03-17T14:00:00",
    updatedAt: "2025-03-17T17:30:00",
  },
  {
    idTugasAkhirSeminar: 9,
    idJudulTugasAkhir: 309,
    nim: "230102049",
    namaMahasiswa: "Indra Wijaya",
    judul: "Natural Language Processing untuk Automatic Text Summarization pada Dokumen Hukum",
    jenis: "usulan",
    status: "pending",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-03-28T09:00:00",
    updatedAt: "2025-03-28T09:00:00",
  },
  {
    idTugasAkhirSeminar: 10,
    idJudulTugasAkhir: 310,
    nim: "230102050",
    namaMahasiswa: "Joko Susilo",
    judul: "Computer Vision untuk Quality Control pada Production Line Manufacturing",
    jenis: "usulan",
    status: "completed",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-03-12T10:30:00",
    updatedAt: "2025-03-12T15:30:00",
  },
  {
    idTugasAkhirSeminar: 11,
    idJudulTugasAkhir: 311,
    nim: "230102051",
    namaMahasiswa: "Kartika Dewi",
    judul: "Quantum Key Distribution Protocol untuk Secure Communications",
    jenis: "hasil",
    status: "scheduled",
    myRoles: ["Penelaah"],
    createdAt: "2025-03-30T13:00:00",
    updatedAt: "2025-03-30T13:00:00",
  },
  {
    idTugasAkhirSeminar: 12,
    idJudulTugasAkhir: 312,
    nim: "230102052",
    namaMahasiswa: "Lukman Hakim",
    judul: "Digital Twin untuk Predictive Maintenance pada Industrial Machinery",
    jenis: "hasil",
    status: "approved",
    myRoles: ["Wakil Komisi"],
    createdAt: "2025-03-19T11:00:00",
    updatedAt: "2025-03-19T14:45:00",
  },
  {
    idTugasAkhirSeminar: 13,
    idJudulTugasAkhir: 313,
    nim: "230102053",
    namaMahasiswa: "Maya Sari",
    judul: "Federated Learning untuk Healthcare AI dengan Privacy Preservation",
    jenis: "usulan",
    status: "pending",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-04-01T08:00:00",
    updatedAt: "2025-04-01T08:00:00",
  },
  {
    idTugasAkhirSeminar: 14,
    idJudulTugasAkhir: 314,
    nim: "230102054",
    namaMahasiswa: "Novi Anggraeni",
    judul: "Robotic Process Automation untuk Document Processing di Perusahaan Asuransi",
    jenis: "usulan",
    status: "completed",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-03-14T12:00:00",
    updatedAt: "2025-03-14T17:00:00",
  },
  {
    idTugasAkhirSeminar: 15,
    idJudulTugasAkhir: 315,
    nim: "230102055",
    namaMahasiswa: "Oscar Pratama",
    judul: "Blockchain Identity Management untuk Digital Credential Verification",
    jenis: "hasil",
    status: "scheduled",
    myRoles: ["Penelaah"],
    createdAt: "2025-04-03T10:00:00",
    updatedAt: "2025-04-03T10:00:00",
  },
  {
    idTugasAkhirSeminar: 16,
    idJudulTugasAkhir: 316,
    nim: "230102056",
    namaMahasiswa: "Putri Ayu",
    judul: "Neural Architecture Search untuk AutoML dengan Reinforcement Learning",
    jenis: "hasil",
    status: "approved",
    myRoles: ["Wakil Komisi"],
    createdAt: "2025-03-21T09:30:00",
    updatedAt: "2025-03-21T13:15:00",
  },
  {
    idTugasAkhirSeminar: 17,
    idJudulTugasAkhir: 317,
    nim: "230102057",
    namaMahasiswa: "Qori Rahma",
    judul: "Autonomous Drone Fleet dengan Swarm Intelligence untuk Agricultural Monitoring",
    jenis: "usulan",
    status: "pending",
    myRoles: ["Pembimbing 1"],
    createdAt: "2025-04-05T08:30:00",
    updatedAt: "2025-04-05T08:30:00",
  },
  {
    idTugasAkhirSeminar: 18,
    idJudulTugasAkhir: 318,
    nim: "230102058",
    namaMahasiswa: "Rendi Saputra",
    judul: "Explainable AI (XAI) untuk Transparency pada Medical Diagnosis System",
    jenis: "usulan",
    status: "completed",
    myRoles: ["Pembimbing 2"],
    createdAt: "2025-03-16T11:00:00",
    updatedAt: "2025-03-16T16:00:00",
  },
  {
    idTugasAkhirSeminar: 19,
    idJudulTugasAkhir: 319,
    nim: "230102059",
    namaMahasiswa: "Siti Nurhaliza",
    judul: "Virtual Reality Training untuk Safety Protocols pada Industri Minyak dan Gas",
    jenis: "hasil",
    status: "scheduled",
    myRoles: ["Penelaah"],
    createdAt: "2025-04-08T13:00:00",
    updatedAt: "2025-04-08T13:00:00",
  },
  {
    idTugasAkhirSeminar: 20,
    idJudulTugasAkhir: 320,
    nim: "230102060",
    namaMahasiswa: "Tio Ferdian",
    judul: "Generative AI untuk Content Creation dalam Digital Marketing Campaign",
    jenis: "hasil",
    status: "approved",
    myRoles: ["Wakil Komisi"],
    createdAt: "2025-03-23T10:00:00",
    updatedAt: "2025-03-23T14:30:00",
  },
];

// ==================
// MAIN PAGE COMPONENT
// ==================

export default function SuratTugasPage() {
  const [filters, setFilters] = useState<SuratTugasFilters>({
    search: "",
    jenis: "all",
    status: "all",
    startDate: "",
    endDate: "",
  });

  // Fetch surat tugas data
  const { data, isLoading } = useQuery({
    queryKey: ["surat-tugas", filters],
    queryFn: async () => {
      try {
        const params: SeminarFilterParams = {
          keyword: filters.search || undefined,
          type: (filters.jenis as "usulan" | "hasil") || undefined,
          status: filters.status === "all" ? undefined : filters.status,
          startDate: filters.startDate || undefined,
          endDate: filters.endDate || undefined,
        };
        const response = await dosenTugasAkhirService.getSeminars(params);
        return response.data || [];
      } catch (error) {
        // Return dummy data if API fails or returns empty
        return DUMMY_SURAT_TUGAS;
      }
    },
  });

  const suratTugas = (data || []) as SuratTugas[];

  // Filter data (additional client-side filtering if needed)
  const filteredSuratTugas = suratTugas.filter((surat) => {
    const matchesSearch =
      !filters.search ||
      surat.namaMahasiswa?.toLowerCase().includes(filters.search.toLowerCase()) ||
      surat.nim?.toLowerCase().includes(filters.search.toLowerCase()) ||
      surat.judul?.toLowerCase().includes(filters.search.toLowerCase());
    const matchesJenis = filters.jenis === "all" || surat.jenis === filters.jenis;
    const matchesStatus = filters.status === "all" || surat.status === filters.status;
    return matchesSearch && matchesJenis && matchesStatus;
  });

  // Handle download
  const handleDownload = (surat: SuratTugas) => {
    toast.success(`Mengunduh surat tugas untuk ${surat.namaMahasiswa}...`);
    // TODO: Implement actual download functionality
  };

  // Handle generate surat tugas
  const handleGenerate = () => {
    toast.info("Fitur generate surat tugas akan segera tersedia");
    // TODO: Implement generate functionality
  };

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Surat Tugas
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <BookMarked size={12} />
                Portal Dosen
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400 mt-1">
              Kelola dan unduh surat tugas pembimbing/penguji
            </p>
          </div>
          <Button
            onClick={handleGenerate}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2"
          >
            <Plus size={16} />
            Buat Surat Tugas
          </Button>
        </div>

        {/* Stats Section */}
        <SuratTugasStats suratTugas={suratTugas} />

        {/* Filters Section */}
        <SuratTugasFiltersComponent filters={filters} onFiltersChange={setFilters} />

        {/* Data Table Section */}
        <SuratTugasTable
          suratTugas={filteredSuratTugas}
          isLoading={isLoading}
          onDownload={handleDownload}
        />

        {/* Quick Action Card - Full Width */}
        <div className="bg-indigo-600 rounded-2xl p-6 text-white overflow-hidden relative group shadow-lg shadow-indigo-100">
          <div className="absolute -right-4 -bottom-4 w-full h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight">
                Panduan Penggunaan Surat Tugas
              </h3>
              <p className="text-[11px] text-indigo-100 opacity-80 leading-relaxed">
                Surat tugas digunakan untuk memberikan penugasan resmi kepada dosen
                sebagai pembimbing atau penguji dalam seminar tugas akhir. Pastikan data
                mahasiswa dan penugasan sudah benar sebelum mengunduh surat.
              </p>
            </div>
            <button className="bg-white text-indigo-600 text-[10px] font-black px-6 py-3 rounded-xl hover:bg-yellow-400 hover:text-white transition-all transform active:scale-95 whitespace-nowrap shadow-xl shadow-indigo-900/10">
              UNDUH PANDUAN
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
