"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BookMarked } from "lucide-react";
import { NilaiSkripsiStats } from "@/features/dosen-nilai-skripsi/components/NilaiSkripsiStats";
import { NilaiSkripsiFilters } from "@/features/dosen-nilai-skripsi/components/NilaiSkripsiFilters";
import { NilaiSkripsiTable } from "@/features/dosen-nilai-skripsi/components/NilaiSkripsiTable";
import type { NilaiSkripsi, NilaiSkripsiFilters as NilaiSkripsiFiltersType } from "@/features/dosen-nilai-skripsi/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, Calendar, FileText, CheckCircle2, Clock } from "lucide-react";
import axiosInstance from "@/services/axiosInstance";

// ==================
// DUMMY DATA (for demonstration when API returns empty)
// ==================

const DUMMY_NILAI: NilaiSkripsi[] = [
  {
    idNilaiSkripsi: 1,
    nim: "230102001",
    namaMahasiswa: "Ahmad Fauzi",
    email: "ahmad.fauzi@unsoed.ac.id",
    periode: "Genap 2024/2025",
    judul: "Implementasi Artificial Intelligence untuk Prediksi Cuaca dengan Machine Learning Algorithms",
    konsentrasi: "Artificial Intelligence",
    pembimbing1: "Dr. Budi Santoso, M.Kom",
    pembimbing2: "Prof. Siti Aminah, M.TI",
    penelaah: "Dr. Hendra Gunawan, M.TI",
    pembimbingAkademik: "Dr. Rina Marlina, M.TI",
    nilaiSemproPembimbing: 85.5,
    nilaiSemproPenguji: 82.0,
    nilaiSemproPA: 80.0,
    nilaiSemhasPembimbing: 87.5,
    nilaiSemhasPenguji: 84.0,
    nilaiSemhasPA: 82.5,
    nilaiAkhir: 84.25,
    hurufMutu: "A",
    status: "completed",
    tanggalUjian: "2025-03-15",
    createdAt: "2025-03-10T10:00:00",
    updatedAt: "2025-03-15T14:00:00",
  },
  {
    idNilaiSkripsi: 2,
    nim: "230102002",
    namaMahasiswa: "Bella Safira",
    email: "bella.safira@unsoed.ac.id",
    periode: "Ganjil 2024/2025",
    judul: "Pengembangan Mobile Health App dengan Integration Smart Watch untuk Monitoring Pasien",
    konsentrasi: "Mobile Computing",
    pembimbing1: "Dr. Hendra Gunawan, M.TI",
    pembimbing2: "Dr. Rina Marlina, M.TI",
    penelaah: "Prof. Siti Aminah, M.TI",
    pembimbingAkademik: "Dr. Budi Santoso, M.Kom",
    nilaiSemproPembimbing: 78.0,
    nilaiSemproPenguji: 75.5,
    nilaiSemproPA: 76.0,
    nilaiSemhasPembimbing: 80.0,
    nilaiSemhasPenguji: 77.5,
    nilaiSemhasPA: 78.0,
    nilaiAkhir: 77.75,
    hurufMutu: "B",
    status: "completed",
    tanggalUjian: "2025-02-20",
    createdAt: "2025-02-10T11:00:00",
    updatedAt: "2025-02-20T16:00:00",
  },
  {
    idNilaiSkripsi: 3,
    nim: "230102003",
    namaMahasiswa: "Candra Kusuma",
    email: "candra.kusuma@unsoed.ac.id",
    periode: "Genap 2024/2025",
    judul: "Blockchain untuk Supply Chain Traceability pada Industri Makanan Halal",
    konsentrasi: "Blockchain Technology",
    pembimbing1: "Dr. Budi Santoso, M.Kom",
    pembimbing2: "Prof. Siti Aminah, M.TI",
    penelaah: "Dr. Hendra Gunawan, M.TI",
    nilaiSemproPembimbing: 65.0,
    nilaiSemproPenguji: 62.5,
    nilaiSemproPA: 64.0,
    nilaiAkhir: 63.83,
    hurufMutu: "C",
    status: "revisi",
    createdAt: "2025-03-20T10:00:00",
    updatedAt: "2025-03-25T09:00:00",
  },
  {
    idNilaiSkripsi: 4,
    nim: "230102004",
    namaMahasiswa: "Dina Pertiwi",
    email: "dina.pertiwi@unsoed.ac.id",
    periode: "Ganjil 2024/2025",
    judul: "User Experience Design untuk E-learning Platform dengan Accessibility Features",
    konsentrasi: "Human-Computer Interaction",
    pembimbing1: "Prof. Siti Aminah, M.TI",
    pembimbing2: "Dr. Hendra Gunawan, M.TI",
    penelaah: "Dr. Rina Marlina, M.TI",
    nilaiSemproPembimbing: 88.0,
    nilaiSemproPenguji: 86.5,
    nilaiSemproPA: 87.0,
    status: "pending",
    createdAt: "2025-03-22T08:30:00",
    updatedAt: "2025-03-22T08:30:00",
  },
];

// ==================
// API SERVICE
// ==================

const BASE = "/akademik/tugas-akhir/nilai-skripsi";

const nilaiSkripsiService = {
  getNilaiSkripsi: async (params?: any): Promise<{ data: NilaiSkripsi[] }> => {
    const { data } = await axiosInstance.get(BASE, { params });
    return data;
  },
};

// ==================
// HELPER FUNCTIONS
// ==================

const getStatusBadge = (status: string) => {
  switch (status) {
    case "pending":
      return (
        <Badge className="bg-yellow-50 text-yellow-600 border border-yellow-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Pending
        </Badge>
      );
    case "completed":
      return (
        <Badge className="bg-green-50 text-green-600 border border-green-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Selesai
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

const getGradeBadge = (huruf: string) => {
  if (!huruf) {
    return (
      <Badge variant="outline" className="font-semibold text-[10px] px-2.5 py-0.5 rounded-md">
        -
      </Badge>
    );
  }
  switch (huruf.toUpperCase()) {
    case "A":
      return (
        <Badge className="bg-green-600 text-white font-bold">
          A
        </Badge>
      );
    case "B":
      return (
        <Badge className="bg-blue-600 text-white font-bold">
          B
        </Badge>
      );
    case "C":
      return (
        <Badge className="bg-yellow-600 text-white font-bold">
          C
        </Badge>
      );
    case "D":
      return (
        <Badge className="bg-orange-600 text-white font-bold">
          D
        </Badge>
      );
    case "E":
      return (
        <Badge className="bg-red-600 text-white font-bold">
          E
        </Badge>
      );
    default:
      return (
        <Badge className="font-bold text-[10px] px-2.5 py-0.5 rounded-md">
          {huruf}
        </Badge>
      );
  }
};

const formatDate = (dateString?: string) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

// ==================
// MAIN PAGE COMPONENT
// ==================

export default function NilaiSkripsiPage() {
  const [filters, setFilters] = useState<NilaiSkripsiFiltersType>({
    search: "",
    status: "all",
    periode: "all",
    hurufMutu: "all",
  });
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [selectedNilai, setSelectedNilai] = useState<NilaiSkripsi | null>(null);

  // Fetch nilai data
  const { data, isLoading } = useQuery({
    queryKey: ["nilai-skripsi", filters],
    queryFn: async () => {
      try {
        const params: any = {};
        if (filters.search) params.keyword = filters.search;
        if (filters.status !== "all") params.status = filters.status;
        if (filters.periode !== "all") params.periode = filters.periode;
        if (filters.hurufMutu !== "all") params.hurufMutu = filters.hurufMutu;
        const response = await nilaiSkripsiService.getNilaiSkripsi(params);
        return response.data || [];
      } catch (error) {
        // Return dummy data if API fails or returns empty
        return DUMMY_NILAI;
      }
    },
  });

  const nilaiData = data || [];

  // Filter data (additional client-side filtering if needed)
  const filteredNilai = nilaiData.filter((nilai) => {
    const matchesSearch =
      !filters.search ||
      nilai.nim.toLowerCase().includes(filters.search.toLowerCase()) ||
      nilai.namaMahasiswa.toLowerCase().includes(filters.search.toLowerCase()) ||
      nilai.judul.toLowerCase().includes(filters.search.toLowerCase());
    const matchesStatus = filters.status === "all" || nilai.status === filters.status;
    const matchesPeriode = filters.periode === "all" || nilai.periode.includes(filters.periode);
    const matchesHuruf = filters.hurufMutu === "all" || nilai.hurufMutu === filters.hurufMutu;
    return matchesSearch && matchesStatus && matchesPeriode && matchesHuruf;
  });

  // Handle view detail
  const handleViewDetail = (nilai: NilaiSkripsi) => {
    setSelectedNilai(nilai);
    setIsDetailDialogOpen(true);
  };

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Nilai Skripsi
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <BookMarked size={12} />
                Portal Dosen
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400 mt-1">
              Kelola nilai skripsi mahasiswa
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <NilaiSkripsiStats nilaiSkripsi={nilaiData} />

        {/* Filters Section */}
        <NilaiSkripsiFilters filters={filters} onFiltersChange={setFilters} />

        {/* Data Table Section */}
        <NilaiSkripsiTable
          nilaiSkripsi={filteredNilai}
          isLoading={isLoading}
          onViewDetail={handleViewDetail}
        />

        {/* Quick Action Card - Full Width */}
        <div className="bg-indigo-600 rounded-2xl p-6 text-white overflow-hidden relative group shadow-lg shadow-indigo-100">
          <div className="absolute -right-4 -bottom-4 w-full h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight">
                Panduan Penilaian Skripsi
              </h3>
              <p className="text-[11px] text-indigo-100 opacity-80 leading-relaxed">
                Nilai skripsi dihitung dari nilai seminar usulan, seminar hasil,
                dan sidang akhir. Pastikan semua nilai telah diinput dengan benar
                sebelum proses validasi nilai.
              </p>
            </div>
            <button className="bg-white text-indigo-600 text-[10px] font-black px-6 py-3 rounded-xl hover:bg-yellow-400 hover:text-white transition-all transform active:scale-95 whitespace-nowrap shadow-xl shadow-indigo-900/10">
              PANDUAN PENILAIAN
            </button>
          </div>
        </div>
      </div>

      {/* Detail Dialog */}
      <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
        <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
          <DialogHeader className="space-y-1">
            <DialogTitle className="text-lg font-semibold text-slate-800">
              Detail Nilai Skripsi
            </DialogTitle>
            <DialogDescription className="text-sm text-slate-500">
              Informasi lengkap nilai skripsi mahasiswa.
            </DialogDescription>
          </DialogHeader>
          {selectedNilai && (
            <div className="grid gap-6 py-4">
              {/* Informasi Mahasiswa */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-800">Informasi Mahasiswa</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">NIM</p>
                    <p className="text-sm font-semibold text-slate-800">{selectedNilai.nim}</p>
                  </div>
                  <div className="p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Nama</p>
                    <p className="text-sm font-medium text-slate-800">{selectedNilai.namaMahasiswa}</p>
                  </div>
                  <div className="col-span-2 p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Email</p>
                    <p className="text-sm font-medium text-slate-800">{selectedNilai.email}</p>
                  </div>
                  <div className="p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Periode</p>
                    <p className="text-sm font-medium text-slate-800">{selectedNilai.periode || "-"}</p>
                  </div>
                  <div className="p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Konsentrasi</p>
                    <p className="text-sm font-medium text-slate-800">{selectedNilai.konsentrasi || "-"}</p>
                  </div>
                </div>
              </div>

              {/* Informasi Skripsi */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-800">Informasi Skripsi</h3>
                <div className="p-4 rounded-xl border bg-slate-50">
                  <div className="flex items-start gap-2">
                    <FileText size={16} className="text-slate-400 shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-slate-800">{selectedNilai.judul}</p>
                  </div>
                </div>
              </div>

              {/* Tim Pembimbing & Penelaah */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-800">Tim Dosen</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Pembimbing 1</p>
                    <p className="text-sm font-medium text-slate-800">{selectedNilai.pembimbing1 || "-"}</p>
                  </div>
                  <div className="p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Pembimbing 2</p>
                    <p className="text-sm font-medium text-slate-800">{selectedNilai.pembimbing2 || "-"}</p>
                  </div>
                  <div className="p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Penelaah</p>
                    <p className="text-sm font-medium text-slate-800">{selectedNilai.penelaah || "-"}</p>
                  </div>
                  <div className="p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Pembimbing Akademik</p>
                    <p className="text-sm font-medium text-slate-800">{selectedNilai.pembimbingAkademik || "-"}</p>
                  </div>
                </div>
              </div>

              {/* Nilai Seminar Usulan */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-800">Nilai Seminar Usulan</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Pembimbing</p>
                    <p className="text-2xl font-bold text-slate-800">
                      {selectedNilai.nilaiSemproPembimbing !== undefined ? selectedNilai.nilaiSemproPembimbing.toFixed(2) : "-"}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Penguji</p>
                    <p className="text-2xl font-bold text-slate-800">
                      {selectedNilai.nilaiSemproPenguji !== undefined ? selectedNilai.nilaiSemproPenguji.toFixed(2) : "-"}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">PA</p>
                    <p className="text-2xl font-bold text-slate-800">
                      {selectedNilai.nilaiSemproPA !== undefined ? selectedNilai.nilaiSemproPA.toFixed(2) : "-"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Nilai Seminar Hasil */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-800">Nilai Seminar Hasil</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Pembimbing</p>
                    <p className="text-2xl font-bold text-slate-800">
                      {selectedNilai.nilaiSemhasPembimbing !== undefined ? selectedNilai.nilaiSemhasPembimbing.toFixed(2) : "-"}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Penguji</p>
                    <p className="text-2xl font-bold text-slate-800">
                      {selectedNilai.nilaiSemhasPenguji !== undefined ? selectedNilai.nilaiSemhasPenguji.toFixed(2) : "-"}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg border bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">PA</p>
                    <p className="text-2xl font-bold text-slate-800">
                      {selectedNilai.nilaiSemhasPA !== undefined ? selectedNilai.nilaiSemhasPA.toFixed(2) : "-"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Nilai Akhir */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-800">Nilai Akhir</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border-2 border-indigo-100 bg-gradient-to-br from-indigo-50 to-white">
                    <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-1">Nilai Angka</p>
                    <p className="text-3xl font-black text-indigo-600">
                      {selectedNilai.nilaiAkhir !== undefined ? selectedNilai.nilaiAkhir.toFixed(2) : "-"}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl border-2 bg-gradient-to-br from-slate-50 to-white">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Huruf Mutu</p>
                    <div className="flex items-center gap-2">
                      {getGradeBadge(selectedNilai.hurufMutu || "-")}
                    </div>
                  </div>
                </div>
              </div>

              {/* Status & Tanggal */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-800">Status</h3>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    {getStatusBadge(selectedNilai.status)}
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-800">Tanggal Ujian</h3>
                  <div className="flex items-center gap-2 p-4 bg-slate-50 rounded-xl">
                    <Calendar size={16} className="text-slate-400" />
                    <p className="text-sm font-medium text-slate-800">
                      {formatDate(selectedNilai.tanggalUjian)}
                    </p>
                  </div>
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
  );
}
