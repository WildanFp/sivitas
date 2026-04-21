"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BookMarked } from "lucide-react";
import { MonitoringSkripsiStats } from "@/features/dosen-monitoring-skripsi/components/MonitoringSkripsiStats";
import { MonitoringSkripsiFilters as MonitoringSkripsiFiltersComponent } from "@/features/dosen-monitoring-skripsi/components/MonitoringSkripsiFilters";
import { MonitoringSkripsiTable } from "@/features/dosen-monitoring-skripsi/components/MonitoringSkripsiTable";
import type { MonitoringSkripsi, MonitoringSkripsiFilters } from "@/features/dosen-monitoring-skripsi/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import axiosInstance from "@/services/axiosInstance";

// ==================
// DUMMY DATA (for demonstration when API returns empty)
// ==================

const DUMMY_MONITORING: MonitoringSkripsi[] = [
  {
    idTugasAkhirJudul: 1,
    nim: "230102001",
    namaMahasiswa: "Ahmad Fauzi",
    email: "ahmad.fauzi@unsoed.ac.id",
    periode: "Genap 2024/2025",
    judul: "Implementasi Artificial Intelligence untuk Prediksi Cuaca dengan Machine Learning Algorithms",
    konsentrasi: "Artificial Intelligence",
    jenisSeminar: "usulan",
    statusSeminarUsulan: "scheduled",
    statusSeminarHasil: null,
    statusJudul: "disetujui",
    pembimbing1: "Dr. Budi Santoso, M.Kom",
    pembimbing2: "Prof. Siti Aminah, M.TI",
    progress: 45,
    tanggalPengajuan: "2025-03-10",
    createdAt: "2025-03-10T10:00:00",
    updatedAt: "2025-03-10T10:00:00",
  },
  {
    idTugasAkhirJudul: 2,
    nim: "230102002",
    namaMahasiswa: "Bella Safira",
    email: "bella.safira@unsoed.ac.id",
    periode: "Ganjil 2024/2025",
    judul: "Pengembangan Mobile Health App dengan Integration Smart Watch untuk Monitoring Pasien",
    konsentrasi: "Mobile Computing",
    jenisSeminar: "hasil",
    statusSeminarUsulan: "completed",
    statusSeminarHasil: "completed",
    statusJudul: "disetujui",
    pembimbing1: "Dr. Hendra Gunawan, M.TI",
    pembimbing2: "Dr. Rina Marlina, M.TI",
    progress: 85,
    tanggalPengajuan: "2025-02-15",
    createdAt: "2025-02-15T11:00:00",
    updatedAt: "2025-04-02T14:00:00",
  },
  {
    idTugasAkhirJudul: 3,
    nim: "230102003",
    namaMahasiswa: "Candra Kusuma",
    email: "candra.kusuma@unsoed.ac.id",
    periode: "Genap 2024/2025",
    judul: "Blockchain untuk Supply Chain Traceability pada Industri Makanan Halal",
    konsentrasi: "Blockchain Technology",
    jenisSeminar: null,
    statusSeminarUsulan: null,
    statusSeminarHasil: null,
    statusJudul: "diajukan",
    pembimbing1: "Dr. Budi Santoso, M.Kom",
    progress: 20,
    tanggalPengajuan: "2025-03-20",
    createdAt: "2025-03-20T10:00:00",
    updatedAt: "2025-03-20T10:00:00",
  },
  {
    idTugasAkhirJudul: 4,
    nim: "230102004",
    namaMahasiswa: "Dina Pertiwi",
    email: "dina.pertiwi@unsoed.ac.id",
    periode: "Ganjil 2024/2025",
    judul: "User Experience Design untuk E-learning Platform dengan Accessibility Features",
    konsentrasi: "Human-Computer Interaction",
    jenisSeminar: "usulan",
    statusSeminarUsulan: "pending",
    statusSeminarHasil: null,
    statusJudul: "disetujui",
    pembimbing1: "Prof. Siti Aminah, M.TI",
    pembimbing2: "Dr. Hendra Gunawan, M.TI",
    progress: 35,
    tanggalPengajuan: "2025-03-22",
    createdAt: "2025-03-22T08:30:00",
    updatedAt: "2025-03-22T08:30:00",
  },
];

// ==================
// HELPER FUNCTIONS
// ==================

const getStatusJudulBadge = (status: string) => {
  switch (status) {
    case "diajukan":
      return (
        <Badge className="bg-yellow-50 text-yellow-600 border border-yellow-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Diajukan
        </Badge>
      );
    case "disetujui":
      return (
        <Badge className="bg-green-50 text-green-600 border border-green-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Disetujui
        </Badge>
      );
    case "ditolak":
      return (
        <Badge className="bg-red-50 text-red-600 border border-red-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Ditolak
        </Badge>
      );
    case "revisi":
      return (
        <Badge className="bg-orange-50 text-orange-600 border border-orange-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Revisi
        </Badge>
      );
    default:
      return (
        <Badge className="font-bold text-[10px] px-2.5 py-0.5 rounded-md">
          {status}
        </Badge>
      );
  }
};

const getSeminarStatusBadge = (status: string | null, type: "usulan" | "hasil") => {
  if (!status) {
    return (
      <Badge variant="outline" className="font-semibold text-[10px] px-2.5 py-0.5 rounded-md">
        Belum
      </Badge>
    );
  }
  switch (status) {
    case "pending":
      return (
        <Badge className="bg-yellow-50 text-yellow-600 border border-yellow-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Pending
        </Badge>
      );
    case "scheduled":
      return (
        <Badge className="bg-blue-50 text-blue-600 border border-blue-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Terjadwal
        </Badge>
      );
    case "completed":
      return (
        <Badge className="bg-green-50 text-green-600 border border-green-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Selesai
        </Badge>
      );
    case "cancelled":
      return (
        <Badge className="bg-red-50 text-red-600 border border-red-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Batal
        </Badge>
      );
    default:
      return (
        <Badge className="font-bold text-[10px] px-2.5 py-0.5 rounded-md">
          {status}
        </Badge>
      );
  }
};

const getProgressBadge = (progress: number) => {
  let colorClass = "bg-slate-500";
  if (progress >= 80) colorClass = "bg-green-500";
  else if (progress >= 60) colorClass = "bg-blue-500";
  else if (progress >= 40) colorClass = "bg-yellow-500";
  else if (progress >= 20) colorClass = "bg-orange-500";

  return (
    <div className="flex items-center gap-3">
      <span className="text-3xl font-black text-slate-800">{progress}%</span>
      <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ${colorClass}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

// ==================
// API SERVICE
// ==================

const BASE = "/akademik/dosen/tugas-akhir/monitoring-skripsi";

const monitoringSkripsiService = {
  getMonitoring: async (params?: any): Promise<{ data: MonitoringSkripsi[] }> => {
    const { data } = await axiosInstance.get(BASE, { params });
    return data;
  },
};

// ==================
// MAIN PAGE COMPONENT
// ==================

export default function MonitoringSkripsiPage() {
  const [filters, setFilters] = useState<MonitoringSkripsiFilters>({
    search: "",
    statusJudul: "all",
    jenisSeminar: "all",
    statusSeminar: "all",
    periode: "all",
  });
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [selectedMonitoring, setSelectedMonitoring] = useState<MonitoringSkripsi | null>(null);

  // Fetch monitoring data
  const { data, isLoading } = useQuery({
    queryKey: ["monitoring-skripsi", filters],
    queryFn: async () => {
      try {
        const params: any = {};
        if (filters.search) params.keyword = filters.search;
        if (filters.statusJudul !== "all") params.statusJudul = filters.statusJudul;
        if (filters.jenisSeminar !== "all") params.jenisSeminar = filters.jenisSeminar;
        if (filters.statusSeminar !== "all") params.statusSeminar = filters.statusSeminar;
        if (filters.periode !== "all") params.periode = filters.periode;
        const response = await monitoringSkripsiService.getMonitoring(params);
        return response.data || [];
      } catch (error) {
        // Return dummy data if API fails or returns empty
        return DUMMY_MONITORING;
      }
    },
  });

  const monitoringData = data || [];

  // Filter data (additional client-side filtering if needed)
  const filteredMonitoring = monitoringData.filter((monitoring) => {
    const matchesSearch =
      !filters.search ||
      monitoring.nim.toLowerCase().includes(filters.search.toLowerCase()) ||
      monitoring.namaMahasiswa.toLowerCase().includes(filters.search.toLowerCase()) ||
      monitoring.email.toLowerCase().includes(filters.search.toLowerCase()) ||
      monitoring.judul.toLowerCase().includes(filters.search.toLowerCase());
    const matchesStatusJudul = filters.statusJudul === "all" || monitoring.statusJudul === filters.statusJudul;
    const matchesJenisSeminar = filters.jenisSeminar === "all" || monitoring.jenisSeminar === filters.jenisSeminar;
    const matchesStatusSeminar = filters.statusSeminar === "all" ||
      (filters.statusSeminar === "scheduled" && (monitoring.statusSeminarUsulan === "scheduled" || monitoring.statusSeminarHasil === "scheduled")) ||
      (filters.statusSeminar === "completed" && (monitoring.statusSeminarUsulan === "completed" || monitoring.statusSeminarHasil === "completed")) ||
      (filters.statusSeminar === "pending" && (monitoring.statusSeminarUsulan === "pending" || monitoring.statusSeminarHasil === "pending"));
    const matchesPeriode = filters.periode === "all" || monitoring.periode.includes(filters.periode);
    return matchesSearch && matchesStatusJudul && matchesJenisSeminar && matchesStatusSeminar && matchesPeriode;
  });

  // Handle view detail
  const handleViewDetail = (monitoring: MonitoringSkripsi) => {
    setSelectedMonitoring(monitoring);
    setIsDetailDialogOpen(true);
  };

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Monitoring Skripsi
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <BookMarked size={12} />
                Portal Dosen
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400 mt-1">
              Monitoring progress dan status skripsi mahasiswa
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <MonitoringSkripsiStats monitoringSkripsi={monitoringData} />

        {/* Filters Section */}
        <MonitoringSkripsiFiltersComponent filters={filters} onFiltersChange={setFilters} />

        {/* Data Table Section */}
        <MonitoringSkripsiTable
          monitoringSkripsi={filteredMonitoring}
          isLoading={isLoading}
          onViewDetail={handleViewDetail}
        />

        {/* Quick Action Card - Full Width */}
        <div className="bg-indigo-600 rounded-2xl p-6 text-white overflow-hidden relative group shadow-lg shadow-indigo-100">
          <div className="absolute -right-4 -bottom-4 w-full h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight">
                Panduan Monitoring Skripsi
              </h3>
              <p className="text-[11px] text-indigo-100 opacity-80 leading-relaxed">
                Monitoring skripsi membantu dosen memantau progress bimbingan
                dan status seminar mahasiswa. Pastikan memberikan feedback yang
                konstruktif dan tepat waktu untuk mendukung kelancaran
                proses skripsi mahasiswa.
              </p>
            </div>
            <button className="bg-white text-indigo-600 text-[10px] font-black px-6 py-3 rounded-xl hover:bg-yellow-400 hover:text-white transition-all transform active:scale-95 whitespace-nowrap shadow-xl shadow-indigo-900/10">
              PANDUAN MONITORING
            </button>
          </div>
        </div>

        {/* Detail Dialog */}
        <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
          <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
            <DialogHeader className="space-y-1">
              <DialogTitle className="text-lg font-semibold text-slate-800">
                Detail Monitoring Skripsi
              </DialogTitle>
              <DialogDescription className="text-sm text-slate-500">
                Informasi lengkap monitoring skripsi mahasiswa.
              </DialogDescription>
            </DialogHeader>
            {selectedMonitoring && (
              <div className="grid gap-4 py-4">
                {/* Informasi Mahasiswa */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-800">Informasi Mahasiswa</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">NIM</p>
                      <p className="text-sm font-medium text-slate-800">{selectedMonitoring.nim}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Nama</p>
                      <p className="text-sm font-medium text-slate-800">{selectedMonitoring.namaMahasiswa}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Email</p>
                      <p className="text-sm font-medium text-slate-800">{selectedMonitoring.email}</p>
                    </div>
                  </div>
                </div>

                {/* Informasi Skripsi */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-800">Informasi Skripsi</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Periode</p>
                      <p className="text-sm font-medium text-slate-800">{selectedMonitoring.periode}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Judul</p>
                      <p className="text-sm font-medium text-slate-800">{selectedMonitoring.judul}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Konsentrasi</p>
                      <p className="text-sm font-medium text-slate-800">{selectedMonitoring.konsentrasi || "-"}</p>
                    </div>
                  </div>
                </div>

                {/* Status Judul */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-800">Status Judul</h3>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-sm font-medium text-slate-800">{getStatusJudulBadge(selectedMonitoring.statusJudul)}</p>
                  </div>
                </div>

                {/* Status Seminar */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-800">Status Seminar</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Seminar Usulan</p>
                      <p className="text-sm font-medium">{getSeminarStatusBadge(selectedMonitoring.statusSeminarUsulan, "usulan")}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Seminar Hasil</p>
                      <p className="text-sm font-medium">{getSeminarStatusBadge(selectedMonitoring.statusSeminarHasil, "hasil")}</p>
                    </div>
                  </div>
                </div>

                {/* Tim Pembimbing */}
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-800">Tim Pembimbing</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Pembimbing 1</p>
                      <p className="text-sm font-medium text-slate-800">{selectedMonitoring.pembimbing1 || "-"}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Pembimbing 2</p>
                      <p className="text-sm font-medium text-slate-800">{selectedMonitoring.pembimbing2 || "-"}</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Progress</p>
                    {getProgressBadge(selectedMonitoring.progress || 0)}
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDetailDialogOpen(false)}>
                Tutup
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
