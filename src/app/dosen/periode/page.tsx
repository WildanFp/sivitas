"use client";

import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, BookMarked } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PeriodeStats } from "@/features/dosen-periode/components/PeriodeStats";
import { PeriodeFilters } from "@/features/dosen-periode/components/PeriodeFilters";
import { PeriodeTable } from "@/features/dosen-periode/components/PeriodeTable";
import { PeriodeFormModal } from "@/features/dosen-periode/components/PeriodeFormModal";
import { PeriodeDeleteDialog } from "@/features/dosen-periode/components/PeriodeDeleteDialog";
import { Periode, PeriodeFormData, PeriodeFilters as PeriodeFiltersType } from "@/features/dosen-periode/types";
import { toast } from "sonner";
import axiosInstance from "@/services/axiosInstance";

// ==================
// API SERVICE
// ==================

const BASE = "/akademik/tugas-akhir/periode-pengajuan";

const periodeService = {
  getPeriode: async (): Promise<{ data: Periode[] }> => {
    const { data } = await axiosInstance.get(BASE);
    return data;
  },
  createPeriode: async (payload: PeriodeFormData): Promise<{ data: Periode }> => {
    const { data } = await axiosInstance.post(BASE, payload);
    return data;
  },
  updatePeriode: async (id: number, payload: PeriodeFormData): Promise<{ data: Periode }> => {
    const { data } = await axiosInstance.put(`${BASE}/${id}`, payload);
    return data;
  },
  deletePeriode: async (id: number): Promise<void> => {
    await axiosInstance.delete(`${BASE}/${id}`);
  },
};

// ==================
// DUMMY DATA (for demonstration when API returns empty)
// ==================

const DUMMY_PERIODES: Periode[] = [
  {
    id: 1,
    namaPeriode: "Genap 2024/2025",
    tanggalMulai: "2024-09-01",
    tanggalSelesai: "2025-02-28",
    status: "aktif",
  },
  {
    id: 2,
    namaPeriode: "Ganjil 2024/2025",
    tanggalMulai: "2024-02-01",
    tanggalSelesai: "2024-08-31",
    status: "selesai",
  },
  {
    id: 3,
    namaPeriode: "Genap 2025/2026",
    tanggalMulai: "2025-09-01",
    tanggalSelesai: "2026-02-28",
    status: "mendatang",
  },
  {
    id: 4,
    namaPeriode: "Ganjil 2023/2024",
    tanggalMulai: "2023-02-01",
    tanggalSelesai: "2023-08-31",
    status: "selesai",
  },
  {
    id: 5,
    namaPeriode: "Genap 2023/2024",
    tanggalMulai: "2023-09-01",
    tanggalSelesai: "2024-02-28",
    status: "selesai",
  },
  {
    id: 6,
    namaPeriode: "Ganjil 2025/2026",
    tanggalMulai: "2025-02-01",
    tanggalSelesai: "2025-08-31",
    status: "non-aktif",
  },
  {
    id: 7,
    namaPeriode: "Genap 2026/2027",
    tanggalMulai: "2026-09-01",
    tanggalSelesai: "2027-02-28",
    status: "mendatang",
  },
  {
    id: 8,
    namaPeriode: "Ganjil 2022/2023",
    tanggalMulai: "2022-02-01",
    tanggalSelesai: "2022-08-31",
    status: "selesai",
  },
  {
    id: 9,
    namaPeriode: "Genap 2022/2023",
    tanggalMulai: "2022-09-01",
    tanggalSelesai: "2023-02-28",
    status: "selesai",
  },
  {
    id: 10,
    namaPeriode: "Ganjil 2026/2027",
    tanggalMulai: "2026-02-01",
    tanggalSelesai: "2026-08-31",
    status: "mendatang",
  },
  {
    id: 11,
    namaPeriode: "Genap 2021/2022",
    tanggalMulai: "2021-09-01",
    tanggalSelesai: "2022-02-28",
    status: "selesai",
  },
  {
    id: 12,
    namaPeriode: "Ganjil 2021/2022",
    tanggalMulai: "2021-02-01",
    tanggalSelesai: "2021-08-31",
    status: "selesai",
  },
  {
    id: 13,
    namaPeriode: "Genap 2020/2021",
    tanggalMulai: "2020-09-01",
    tanggalSelesai: "2021-02-28",
    status: "selesai",
  },
  {
    id: 14,
    namaPeriode: "Ganjil 2020/2021",
    tanggalMulai: "2020-02-01",
    tanggalSelesai: "2020-08-31",
    status: "selesai",
  },
  {
    id: 15,
    namaPeriode: "Genap 2019/2020",
    tanggalMulai: "2019-09-01",
    tanggalSelesai: "2020-02-28",
    status: "selesai",
  },
  {
    id: 16,
    namaPeriode: "Ganjil 2019/2020",
    tanggalMulai: "2019-02-01",
    tanggalSelesai: "2019-08-31",
    status: "selesai",
  },
  {
    id: 17,
    namaPeriode: "Genap 2018/2019",
    tanggalMulai: "2018-09-01",
    tanggalSelesai: "2019-02-28",
    status: "selesai",
  },
  {
    id: 18,
    namaPeriode: "Ganjil 2018/2019",
    tanggalMulai: "2018-02-01",
    tanggalSelesai: "2018-08-31",
    status: "selesai",
  },
  {
    id: 19,
    namaPeriode: "Genap 2017/2018",
    tanggalMulai: "2017-09-01",
    tanggalSelesai: "2018-02-28",
    status: "selesai",
  },
  {
    id: 20,
    namaPeriode: "Ganjil 2017/2018",
    tanggalMulai: "2017-02-01",
    tanggalSelesai: "2017-08-31",
    status: "selesai",
  },
];

// ==================
// MAIN PAGE COMPONENT
// ==================

export default function PeriodePengajuanPage() {
  const [filters, setFilters] = useState<PeriodeFiltersType>({
    search: "",
    status: "all",
  });
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedPeriode, setSelectedPeriode] = useState<Periode | null>(null);
  const [formData, setFormData] = useState<PeriodeFormData>({
    namaPeriode: "",
    tanggalMulai: "",
    tanggalSelesai: "",
  });

  // Fetch periode data
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["periode-pengajuan", filters],
    queryFn: async () => {
      try {
        const response = await periodeService.getPeriode();
        return response.data || [];
      } catch (error) {
        // Return dummy data if API fails or returns empty
        return DUMMY_PERIODES;
      }
    },
  });

  // Create mutation
  const createMutation = useMutation({
    mutationFn: periodeService.createPeriode,
    onSuccess: () => {
      toast.success("Periode berhasil ditambahkan");
      setIsAddDialogOpen(false);
      setFormData({ namaPeriode: "", tanggalMulai: "", tanggalSelesai: "" });
      refetch();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Gagal menambahkan periode");
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: PeriodeFormData }) =>
      periodeService.updatePeriode(id, data),
    onSuccess: () => {
      toast.success("Periode berhasil diperbarui");
      setIsEditDialogOpen(false);
      setSelectedPeriode(null);
      setFormData({ namaPeriode: "", tanggalMulai: "", tanggalSelesai: "" });
      refetch();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Gagal memperbarui periode");
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: periodeService.deletePeriode,
    onSuccess: () => {
      toast.success("Periode berhasil dihapus");
      setIsDeleteDialogOpen(false);
      setSelectedPeriode(null);
      refetch();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Gagal menghapus periode");
    },
  });

  const periodes = data || [];

  // Filter data
  const filteredPeriodes = periodes.filter((periode) => {
    const matchesSearch = periode.namaPeriode
      .toLowerCase()
      .includes(filters.search.toLowerCase());
    const matchesStatus =
      filters.status === "all" || periode.status === filters.status;
    return matchesSearch && matchesStatus;
  });

  // Handle create
  const handleCreate = () => {
    if (!formData.namaPeriode || !formData.tanggalMulai || !formData.tanggalSelesai) {
      toast.error("Mohon lengkapi semua field");
      return;
    }
    createMutation.mutate(formData);
  };

  // Handle edit
  const handleEdit = (periode: Periode) => {
    setSelectedPeriode(periode);
    setFormData({
      namaPeriode: periode.namaPeriode,
      tanggalMulai: periode.tanggalMulai,
      tanggalSelesai: periode.tanggalSelesai,
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdate = () => {
    if (!selectedPeriode) return;
    if (!formData.namaPeriode || !formData.tanggalMulai || !formData.tanggalSelesai) {
      toast.error("Mohon lengkapi semua field");
      return;
    }
    updateMutation.mutate({ id: selectedPeriode.id, data: formData });
  };

  // Handle delete
  const handleDelete = (periode: Periode) => {
    setSelectedPeriode(periode);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (selectedPeriode) {
      deleteMutation.mutate(selectedPeriode.id);
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Periode Pengajuan
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <BookMarked size={12} />
                Portal Dosen
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400 mt-1">
              Kelola periode pengajuan tugas akhir mahasiswa
            </p>
          </div>
          <Button
            onClick={() => {
              setFormData({ namaPeriode: "", tanggalMulai: "", tanggalSelesai: "" });
              setIsAddDialogOpen(true);
            }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2"
          >
            <Plus size={16} />
            Tambah Periode
          </Button>
        </div>

        {/* Stats Section */}
        <PeriodeStats periodes={periodes} />

        {/* Filters Section */}
        <PeriodeFilters filters={filters} onFiltersChange={setFilters} />

        {/* Data Table Section */}
        <PeriodeTable
          periodes={filteredPeriodes}
          isLoading={isLoading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* Quick Action Card - Full Width */}
        <div className="bg-indigo-600 rounded-2xl p-6 text-white overflow-hidden relative group shadow-lg shadow-indigo-100">
          <div className="absolute -right-4 -bottom-4 w-full h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight">
                Butuh Bantuan Mengelola Periode?
              </h3>
              <p className="text-[11px] text-indigo-100 opacity-80 leading-relaxed">
                Pastikan semua periode sudah dikonfigurasi dengan benar menggunakan
                tanggal mulai dan selesai yang tepat. Hubungi IT support jika mengalami
                kendala.
              </p>
            </div>
            <button className="bg-white text-indigo-600 text-[10px] font-black px-6 py-3 rounded-xl hover:bg-yellow-400 hover:text-white transition-all transform active:scale-95 whitespace-nowrap shadow-xl shadow-indigo-900/10">
              KONTAK SUPPORT
            </button>
          </div>
        </div>
      </div>

      {/* Add Dialog */}
      <PeriodeFormModal
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        mode="create"
        formData={formData}
        onFormDataChange={setFormData}
        onSubmit={handleCreate}
        isPending={createMutation.isPending}
      />

      {/* Edit Dialog */}
      <PeriodeFormModal
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        mode="edit"
        formData={formData}
        onFormDataChange={setFormData}
        onSubmit={handleUpdate}
        isPending={updateMutation.isPending}
      />

      {/* Delete Confirmation Dialog */}
      <PeriodeDeleteDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        periodeName={selectedPeriode?.namaPeriode}
        onConfirm={confirmDelete}
        isPending={deleteMutation.isPending}
      />
    </div>
  );
}
