"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, RotateCw, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudentPengajuanStats } from "@/features/student-pengajuan/components/StudentPengajuanStats";
import { StudentPengajuanFilterBar } from "@/features/student-pengajuan/components/StudentPengajuanFilters";
import { StudentPengajuanTable } from "@/features/student-pengajuan/components/StudentPengajuanTable";
import { StudentPengajuanDetailDialog } from "@/features/student-pengajuan/components/StudentPengajuanDetailDialog";
import { CreatePengajuanDialog } from "@/features/student-pengajuan/components/CreatePengajuanDialog";
import type {
  StudentPengajuanJudul,
  StudentPengajuanFilters,
  CreatePengajuanBody,
} from "@/features/student-pengajuan/types";
import { toast } from "sonner";
import axiosInstance from "@/services/axiosInstance";
import { getCurrentUserId } from "@/utils/jwt";

// ==================
// API SERVICE
// ==================

const MAHASISWA_BASE = "/akademik/mahasiswa/tugas-akhir";

const studentPengajuanService = {
  getPengajuan: async (
    idMahasiswa: number
  ): Promise<{ data: StudentPengajuanJudul[] }> => {
    const { data } = await axiosInstance.get(`${MAHASISWA_BASE}/judul`, {
      params: { idMahasiswa },
    });
    return data;
  },
  createPengajuan: async (
    body: CreatePengajuanBody
  ): Promise<{ data: { idTugasAkhirJudul: number } }> => {
    const { data } = await axiosInstance.post(`${MAHASISWA_BASE}/judul`, body);
    return data;
  },
};

// ==================
// MAIN PAGE COMPONENT
// ==================

export default function StudentPengajuanJudulPage() {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState<StudentPengajuanFilters>({
    search: "",
    status: "all",
    jenisSeminar: "all",
  });
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedPengajuan, setSelectedPengajuan] =
    useState<StudentPengajuanJudul | null>(null);

  // Get user id from JWT
  const idMahasiswa = getCurrentUserId();

  // Fetch pengajuan data
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["student-pengajuan-judul", idMahasiswa],
    queryFn: async () => {
      if (!idMahasiswa) {
        throw new Error("User ID not found");
      }
      const response = await studentPengajuanService.getPengajuan(idMahasiswa);
      return response.data || [];
    },
    enabled: !!idMahasiswa,
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: (body: CreatePengajuanBody) =>
      studentPengajuanService.createPengajuan(body),
    onSuccess: () => {
      toast.success("Pengajuan judul berhasil dikirim!");
      setIsCreateDialogOpen(false);
      queryClient.invalidateQueries({
        queryKey: ["student-pengajuan-judul"],
      });
      refetch();
    },
    onError: (error: unknown) => {
      const err = error as { response?: { data?: { message?: string } } };
      toast.error(
        err.response?.data?.message || "Gagal mengirim pengajuan judul"
      );
    },
  });

  const pengajuans = data || [];

  // Client-side filter
  const filteredPengajuans = pengajuans.filter((p) => {
    // Search filter
    if (filters.search) {
      const keyword = filters.search.toLowerCase();
      const matchJudul = p.judul?.toLowerCase().includes(keyword);
      const matchKonsentrasi = p.konsentrasi?.toLowerCase().includes(keyword);
      if (!matchJudul && !matchKonsentrasi) return false;
    }
    // Status filter
    if (filters.status !== "all" && p.status !== filters.status) return false;
    // Jenis Seminar filter
    if (
      filters.jenisSeminar !== "all" &&
      p.jenisSeminar !== filters.jenisSeminar
    )
      return false;
    return true;
  });

  // Handle view detail
  const handleViewDetail = (pengajuan: StudentPengajuanJudul) => {
    setSelectedPengajuan(pengajuan);
    setIsDetailDialogOpen(true);
  };

  // Handle create
  const handleCreate = (body: CreatePengajuanBody) => {
    createMutation.mutate(body);
  };

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Pengajuan Judul
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-teal-50 text-teal-600 px-3 py-1 rounded-full ring-1 ring-teal-100">
                <BookOpen size={12} />
                Portal Mahasiswa
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400 mt-1">
              Kelola pengajuan judul tugas akhir kamu
            </p>
          </div>
          <Button
            onClick={() => setIsCreateDialogOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2"
          >
            <Plus className="h-4 w-4" />
            Ajukan Judul Baru
          </Button>
        </div>

        {/* Stats Section */}
        <StudentPengajuanStats pengajuans={pengajuans} />

        {/* Filters Section */}
        <StudentPengajuanFilterBar
          filters={filters}
          onFiltersChange={setFilters}
        />

        {/* Data Table Section */}
        <StudentPengajuanTable
          pengajuans={filteredPengajuans}
          isLoading={isLoading}
          onViewDetail={handleViewDetail}
        />

        {/* Quick Action Card - Full Width */}
        <div className="bg-indigo-600 rounded-2xl p-6 text-white overflow-hidden relative group shadow-lg shadow-indigo-100">
          <div className="absolute -right-4 -bottom-4 w-full h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight">
                Panduan Pengajuan Judul Tugas Akhir
              </h3>
              <p className="text-[11px] text-indigo-100 opacity-80 leading-relaxed">
                Pastikan judul yang diajukan sudah sesuai dengan konsentrasi dan
                bidang penelitian. Lengkapi semua data yang diperlukan sebelum
                mengirim pengajuan.
              </p>
            </div>
            <button className="bg-white text-indigo-600 text-[10px] font-black px-6 py-3 rounded-xl hover:bg-yellow-400 hover:text-white transition-all transform active:scale-95 whitespace-nowrap shadow-xl shadow-indigo-900/10">
              LIHAT PANDUAN
            </button>
          </div>
        </div>
      </div>

      {/* Detail Dialog */}
      <StudentPengajuanDetailDialog
        open={isDetailDialogOpen}
        onOpenChange={setIsDetailDialogOpen}
        pengajuan={selectedPengajuan}
      />

      {/* Create Dialog */}
      <CreatePengajuanDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onSubmit={handleCreate}
        isPending={createMutation.isPending}
      />
    </div>
  );
}
