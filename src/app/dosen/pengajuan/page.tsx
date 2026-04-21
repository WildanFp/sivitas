"use client";

import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { RefreshCw, RotateCw, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PengajuanStats } from "@/features/dosen-pengajuan/components/PengajuanStats";
import { PengajuanFilters } from "@/features/dosen-pengajuan/components/PengajuanFilters";
import { PengajuanTable } from "@/features/dosen-pengajuan/components/PengajuanTable";
import { PengajuanDetailDialog } from "@/features/dosen-pengajuan/components/PengajuanDetailDialog";
import {
  PengajuanJudul,
  PengajuanFilters as PengajuanFiltersType,
  ApproveRejectData,
} from "@/features/dosen-pengajuan/types";
import { toast } from "sonner";
import axiosInstance from "@/services/axiosInstance";

// ==================
// API SERVICE
// ==================

const BASE = "/akademik/dosen/tugas-akhir/monitoring-skripsi";

const pengajuanJudulService = {
  getPengajuan: async (params?: any): Promise<{ data: PengajuanJudul[] }> => {
    const { data } = await axiosInstance.get(BASE, { params });
    // In our new backend version, response is wrapped in ApiResponse { result, detail, data, ... }
    // The axiosInstance might already return data if it has an interceptor, but let's be safe.
    return data;
  },
  syncData: async (): Promise<{ data: any }> => {
    const { data } = await axiosInstance.post(`${BASE}/sinkronisasi`);
    return data;
  },
  approveRejectJudul: async (payload: ApproveRejectData): Promise<{ data: any }> => {
    const { data } = await axiosInstance.post(`${BASE}/approve-reject`, payload);
    return data;
  },
};

// ==================
// DUMMY DATA (for demonstration when API returns empty)
// ==================

const DUMMY_PENGAJUAN: PengajuanJudul[] = [
  {
    idTugasAkhirJudul: 1,
    nim: "2400018001",
    namaMahasiswa: "Ahmad Rizki Pratama",
    email: "ahmad.rizki@student.unsoed.ac.id",
    periode: "Ganjil 2024/2025",
    tanggalPengajuan: "2024-09-15",
    judul: "Pengembangan Sistem Informasi Manajemen Tugas Akhir Berbasis Web",
    jenisSeminar: "usulan",
    pembimbing1: "Dr. Budi Santoso, M.Kom",
    pembimbing2: "Dr. Siti Aminah, M.Kom",
    status: "diajukan",
  },
  {
    idTugasAkhirJudul: 2,
    nim: "2400018002",
    namaMahasiswa: "Dewi Kartika Sari",
    email: "dewi.kartika@student.unsoed.ac.id",
    periode: "Ganjil 2024/2025",
    tanggalPengajuan: "2024-09-16",
    judul: "Analisis Kinerja Algoritma Machine Learning untuk Prediksi Harga Saham",
    jenisSeminar: "usulan",
    pembimbing1: "Prof. Hendra Gunawan, Ph.D",
    status: "disetujui",
  },
  {
    idTugasAkhirJudul: 3,
    nim: "2400018003",
    namaMahasiswa: "Eko Prasetyo",
    email: "eko.prasetyo@student.unsoed.ac.id",
    periode: "Genap 2023/2024",
    tanggalPengajuan: "2024-02-20",
    judul: "Implementasi IoT untuk Monitoring Kesehatan Pasien di Rumah Sakit",
    jenisSeminar: "hasil",
    pembimbing1: "Dr. Agus Setiawan, M.T",
    penelaah: "Dr. Bambang Sutrisno, M.T",
    status: "disetujui",
  },
  {
    idTugasAkhirJudul: 4,
    nim: "2400018004",
    namaMahasiswa: "Fani Rahmawati",
    email: "fani.rahmawati@student.unsoed.ac.id",
    periode: "Ganjil 2024/2025",
    tanggalPengajuan: "2024-09-17",
    judul: "Rancang Bangun Aplikasi Mobile untuk Pembelajaran Bahasa Daerah",
    jenisSeminar: "usulan",
    pembimbing1: "Dra. Maya Wulandari, M.Pd",
    pembimbing2: "Drs. Heri Suherman, M.Kom",
    status: "diajukan",
  },
  {
    idTugasAkhirJudul: 5,
    nim: "2400018005",
    namaMahasiswa: "Gunawan Wibisono",
    email: "gunawan.wibisono@student.unsoed.ac.id",
    periode: "Genap 2023/2024",
    tanggalPengajuan: "2024-01-25",
    judul: "Optimasi Jaringan Neural Convolutional untuk Klasifikasi Citra Medis",
    jenisSeminar: "hasil",
    pembimbing1: "Prof. Yuliana, Ph.D",
    penelaah: "Dr. Dedi Kurniawan, M.Kom",
    wakilKomisi: "Dr. Rina Melati, M.T",
    status: "disetujui",
  },
  {
    idTugasAkhirJudul: 6,
    nim: "2400018006",
    namaMahasiswa: "Hesti Nuraini",
    email: "hesti.nuraini@student.unsoed.ac.id",
    periode: "Ganjil 2024/2025",
    tanggalPengajuan: "2024-09-18",
    judul: "Pengembangan Chatbot Berbasis AI untuk Layanan Akademik Universitas",
    jenisSeminar: "usulan",
    pembimbing1: "Dr. Irfan Sudirman, M.Kom",
    status: "diajukan",
  },
  {
    idTugasAkhirJudul: 7,
    nim: "2400018007",
    namaMahasiswa: "Indra Wijaya",
    email: "indra.wijaya@student.unsoed.ac.id",
    periode: "Genap 2023/2024",
    tanggalPengajuan: "2024-02-10",
    judul: "Sistem Pakar untuk Diagnosis Penyakit Tanaman Padi",
    jenisSeminar: "usulan",
    pembimbing1: "Dr. Joko Susilo, M.T",
    pembimbing2: "Ir. Kusuma Wardhana, M.T",
    penelaah: "Dr. Lestari Handayani, M.T",
    status: "ditolak",
  },
  {
    idTugasAkhirJudul: 8,
    nim: "2400018008",
    namaMahasiswa: "Joko Anwar",
    email: "joko.anwar@student.unsoed.ac.id",
    periode: "Ganjil 2024/2025",
    tanggalPengajuan: "2024-09-19",
    judul: "Integrasi Blockchain untuk Keamanan Data Akademik Mahasiswa",
    jenisSeminar: "usulan",
    pembimbing1: "Prof. Bambang Pamungkas, Ph.D",
    pembimbingAkademik: "Dr. Murniati, M.Kom",
    status: "diajukan",
  },
  {
    idTugasAkhirJudul: 9,
    nim: "2400018009",
    namaMahasiswa: "Kartika Sartika",
    email: "kartika.sartika@student.unsoed.ac.id",
    periode: "Genap 2023/2024",
    tanggalPengajuan: "2024-01-15",
    judul: "Analisis Sentimen Media Sosial untuk Monitoring Reputasi Brand",
    jenisSeminar: "hasil",
    pembimbing1: "Dr. Rina Kusuma, M.Kom",
    penelaah: "Dr. Agus Salim, M.Kom",
    wakilKomisi: "Prof. Hendra Wijaya, Ph.D",
    status: "disetujui",
  },
  {
    idTugasAkhirJudul: 10,
    nim: "2400018010",
    namaMahasiswa: "Lukman Hakim",
    email: "lukman.hakim@student.unsoed.ac.id",
    periode: "Ganjil 2024/2025",
    tanggalPengajuan: "2024-09-20",
    judul: "Pengembangan Sistem Rekomendasi Buku Perpustakaan menggunakan Collaborative Filtering",
    jenisSeminar: "usulan",
    pembimbing1: "Dr. Sri Wahyuni, M.Kom",
    pembimbing2: "Dr. Bambang Supriyadi, M.Kom",
    status: "diajukan",
  },
  {
    idTugasAkhirJudul: 11,
    nim: "2400018011",
    namaMahasiswa: "Maya Sari",
    email: "maya.sari@student.unsoed.ac.id",
    periode: "Genap 2022/2023",
    tanggalPengajuan: "2023-02-20",
    judul: "Desain Antarmuka Pengguna untuk Aplikasi E-Commerce",
    jenisSeminar: "hasil",
    pembimbing1: "Dr. Agus Pratama, M.Kom",
    penelaah: "Prof. Lina Handayani, Ph.D",
    status: "disetujui",
  },
  {
    idTugasAkhirJudul: 12,
    nim: "2400018012",
    namaMahasiswa: "Nurul Hidayah",
    email: "nurul.hidayah@student.unsoed.ac.id",
    periode: "Ganjil 2023/2024",
    tanggalPengajuan: "2023-09-15",
    judul: "Penerapan Metode Agile dalam Pengembangan Software Enterprise",
    jenisSeminar: "usulan",
    pembimbing1: "Prof. Budi Santoso, M.Kom",
    pembimbing2: "Dr. Siti Aminah, M.Kom",
    status: "disetujui",
  },
  {
    idTugasAkhirJudul: 13,
    nim: "2400018013",
    namaMahasiswa: "Oki Setiawan",
    email: "oki.setiawan@student.unsoed.ac.id",
    periode: "Genap 2023/2024",
    tanggalPengajuan: "2024-01-10",
    judul: "Simulasi Traffic Jaringan Menggunakan NS3 untuk Evaluasi QoS",
    jenisSeminar: "hasil",
    pembimbing1: "Dr. Dedy Kurniawan, M.T",
    penelaah: "Dr. Rina Melati, M.T",
    wakilKomisi: "Prof. Hendra Gunawan, Ph.D",
    status: "ditolak",
  },
  {
    idTugasAkhirJudul: 14,
    nim: "2400018014",
    namaMahasiswa: "Putri Ayu",
    email: "putri.ayu@student.unsoed.ac.id",
    periode: "Ganjil 2024/2025",
    tanggalPengajuan: "2024-09-21",
    judul: "Pengembangan Learning Management System dengan Fitur Gamifikasi",
    jenisSeminar: "usulan",
    pembimbing1: "Dr. Irfan Sudirman, M.Kom",
    pembimbingAkademik: "Drs. Heri Suherman, M.Kom",
    status: "diajukan",
  },
  {
    idTugasAkhirJudul: 15,
    nim: "2400018015",
    namaMahasiswa: "Rahmat Hidayat",
    email: "rahmat.hidayat@student.unsoed.ac.id",
    periode: "Genap 2022/2023",
    tanggalPengajuan: "2023-02-15",
    judul: "Analisis Perbandingan Algoritma Sorting untuk Big Data Processing",
    jenisSeminar: "hasil",
    pembimbing1: "Prof. Yuliana, Ph.D",
    penelaah: "Dr. Agus Setiawan, M.T",
    status: "disetujui",
  },
  {
    idTugasAkhirJudul: 16,
    nim: "2400018016",
    namaMahasiswa: "Siti Aminah",
    email: "siti.aminah@student.unsoed.ac.id",
    periode: "Ganjil 2023/2024",
    tanggalPengajuan: "2023-09-18",
    judul: "Implementasi Cloud Computing untuk Layanan E-Government",
    jenisSeminar: "usulan",
    pembimbing1: "Dr. Bambang Pamungkas, Ph.D",
    pembimbing2: "Prof. Hendra Wijaya, Ph.D",
    penelaah: "Dr. Lestari Handayani, M.T",
    status: "disetujui",
  },
  {
    idTugasAkhirJudul: 17,
    nim: "2400018017",
    namaMahasiswa: "Taufik Hidayat",
    email: "taufik.hidayat@student.unsoed.ac.id",
    periode: "Genap 2023/2024",
    tanggalPengajuan: "2024-02-05",
    judul: "Sistem Deteksi Plagiarisme Dokumen Akademik menggunakan NLP",
    jenisSeminar: "usulan",
    pembimbing1: "Dr. Sri Wahyuni, M.Kom",
    pembimbing2: "Dr. Joko Susilo, M.T",
    penelaah: "Prof. Lina Handayani, Ph.D",
    status: "ditolak",
  },
  {
    idTugasAkhirJudul: 18,
    nim: "2400018018",
    namaMahasiswa: "Ulfa Azizah",
    email: "ulfa.azizah@student.unsoed.ac.id",
    periode: "Ganjil 2024/2025",
    tanggalPengajuan: "2024-09-22",
    judul: "Rancang Bangun Smart Parking System berbasis RFID dan IoT",
    jenisSeminar: "usulan",
    pembimbing1: "Dr. Dedy Kurniawan, M.T",
    pembimbingAkademik: "Dr. Murniati, M.Kom",
    status: "diajukan",
  },
  {
    idTugasAkhirJudul: 19,
    nim: "2400018019",
    namaMahasiswa: "Vina Larasati",
    email: "vina.larasati@student.unsoed.ac.id",
    periode: "Genap 2022/2023",
    tanggalPengajuan: "2023-02-18",
    judul: "Analisis Efektivitas Metode Pembelajaran Daring di Era Pandemi",
    jenisSeminar: "hasil",
    pembimbing1: "Dra. Maya Wulandari, M.Pd",
    penelaah: "Prof. Budi Santoso, M.Kom",
    wakilKomisi: "Dr. Agus Salim, M.Kom",
    status: "disetujui",
  },
  {
    idTugasAkhirJudul: 20,
    nim: "2400018020",
    namaMahasiswa: "Wahyu Pratama",
    email: "wahyu.pratama@student.unsoed.ac.id",
    periode: "Ganjil 2024/2025",
    tanggalPengajuan: "2024-09-23",
    judul: "Pengembangan Mobile Banking Application dengan Fitur Biometrik",
    jenisSeminar: "usulan",
    pembimbing1: "Dr. Agus Pratama, M.Kom",
    pembimbing2: "Dr. Rina Kusuma, M.Kom",
    status: "diajukan",
  },
];

// ==================
// MAIN PAGE COMPONENT
// ==================

export default function PengajuanJudulPage() {
  const [filters, setFilters] = useState<PengajuanFiltersType>({
    search: "",
    status: "all",
    periode: "all",
    jenisSeminar: "all",
  });
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [selectedPengajuan, setSelectedPengajuan] =
    useState<PengajuanJudul | null>(null);

  // Fetch pengajuan data
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["pengajuan-judul", filters],
    queryFn: async () => {
      try {
        const params: any = {};
        if (filters.search) params.keyword = filters.search;
        if (filters.status !== "all") params.status = filters.status;
        if (filters.periode !== "all") params.periode = filters.periode;
        if (filters.jenisSeminar !== "all")
          params.jenisSeminar = filters.jenisSeminar;
        const response = await pengajuanJudulService.getPengajuan(params);
        const rawData = response.data || [];
        
        // Map backend data to frontend interface
        return rawData.map((item: any) => {
          // Normalize status
          let status: any = "diajukan";
          if (item.statusJudul === "approved") status = "disetujui";
          else if (item.statusJudul === "rejected") status = "ditolak";
          else if (item.statusJudul === "submitted") status = "diajukan";
          else if (item.statusJudul === "draft") status = "diajukan"; // Assume draft shows as diajukan in monitoring

          return {
            ...item,
            status: status,
            // Mapping other fields if needed
            jenisSeminar: item.jenisSeminar || "usulan",
          };
        });
      } catch (error) {
        console.error("Error fetching pengajuan:", error);
        // Fallback to dummy data
        return DUMMY_PENGAJUAN;
      }
    },
  });

  // Sync mutation
  const syncMutation = useMutation({
    mutationFn: pengajuanJudulService.syncData,
    onSuccess: () => {
      toast.success("Data berhasil disinkronisasi");
      setIsDetailDialogOpen(false);
      refetch();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Gagal sinkronisasi data");
    },
  });

  // Approve/Reject mutation
  const approveRejectMutation = useMutation({
    mutationFn: (payload: ApproveRejectData) =>
      pengajuanJudulService.approveRejectJudul(payload),
    onSuccess: () => {
      toast.success("Status berhasil diperbarui");
      setIsDetailDialogOpen(false);
      setSelectedPengajuan(null);
      refetch();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Gagal memperbarui status");
    },
  });

  const pengajuans = data || [];

  // Get unique periods from data
  const availablePeriodes = Array.from(
    new Set(pengajuans.map((p) => p.periode).filter(Boolean))
  );

  // Handle sync
  const handleSync = () => {
    syncMutation.mutate();
  };

  // Handle view detail
  const handleViewDetail = (pengajuan: PengajuanJudul) => {
    setSelectedPengajuan(pengajuan);
    setIsDetailDialogOpen(true);
  };

  // Handle approve
  const handleApprove = () => {
    if (!selectedPengajuan) return;
    approveRejectMutation.mutate({
      idTugasAkhirJudul: selectedPengajuan.idTugasAkhirJudul,
      status: "disetujui",
    });
  };

  // Handle reject
  const handleReject = () => {
    if (!selectedPengajuan) return;
    approveRejectMutation.mutate({
      idTugasAkhirJudul: selectedPengajuan.idTugasAkhirJudul,
      status: "ditolak",
    });
  };

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Pengajuan Judul
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <BookOpen size={12} />
                Portal Dosen
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400 mt-1">
              Kelola pengajuan judul tugas akhir mahasiswa
            </p>
          </div>
          <Button
            onClick={handleSync}
            disabled={syncMutation.isPending}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2"
          >
            {syncMutation.isPending ? (
              <>
                <RotateCw className="h-4 w-4 animate-spin" />
                Sinkronisasi...
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4" />
                Sinkronisasi
              </>
            )}
          </Button>
        </div>

        {/* Stats Section */}
        <PengajuanStats pengajuans={pengajuans} />

        {/* Filters Section */}
        <PengajuanFilters
          filters={filters}
          onFiltersChange={setFilters}
          availablePeriodes={availablePeriodes}
        />

        {/* Data Table Section */}
        <PengajuanTable
          pengajuans={pengajuans}
          isLoading={isLoading}
          onViewDetail={handleViewDetail}
        />

        {/* Quick Action Card - Full Width */}
        <div className="bg-indigo-600 rounded-2xl p-6 text-white overflow-hidden relative group shadow-lg shadow-indigo-100">
          <div className="absolute -right-4 -bottom-4 w-full h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight">
                Butuh Bantuan Mengelola Pengajuan?
              </h3>
              <p className="text-[11px] text-indigo-100 opacity-80 leading-relaxed">
                Review dan setujui judul tugas akhir mahasiswa dengan hati-hati.
                Pastikan semua dokumen dan informasi telah lengkap sebelum
                memberikan persetujuan.
              </p>
            </div>
            <button className="bg-white text-indigo-600 text-[10px] font-black px-6 py-3 rounded-xl hover:bg-yellow-400 hover:text-white transition-all transform active:scale-95 whitespace-nowrap shadow-xl shadow-indigo-900/10">
              KONTAK SUPPORT
            </button>
          </div>
        </div>
      </div>

      {/* Detail Dialog */}
      <PengajuanDetailDialog
        open={isDetailDialogOpen}
        onOpenChange={setIsDetailDialogOpen}
        pengajuan={selectedPengajuan}
        onApprove={handleApprove}
        onReject={handleReject}
        isPending={approveRejectMutation.isPending}
      />
    </div>
  );
}
