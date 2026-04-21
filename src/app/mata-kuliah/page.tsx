"use client";

import React, { useState, useEffect } from "react";
import { MataKuliahCard } from "@/features/mata-kuliah/components/MataKuliahCard";
import { MataKuliahTable } from "@/features/mata-kuliah/components/MataKuliahTable";
import { Button } from "@/components/ui/button";
import { Download, Plus, BookOpen, Layers, ChevronLeft, ChevronRight, LayoutGrid, List } from "lucide-react";
import { useMataKuliahList } from "@/features/mata-kuliah/hooks/useMataKuliah";
import { MataKuliahForm } from "@/features/mata-kuliah/components/MataKuliahForm";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MataKuliahLoader } from "@/features/mata-kuliah/components/MataKuliahLoader";
import { cn } from "@/lib/utils";
import { useDeleteMataKuliah } from "@/features/mata-kuliah/hooks/useMataKuliah";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import { MataKuliah } from "@/features/mata-kuliah/types";

interface Subject {
  id: string;
  code: string;
  name: string;
  teacher: string;
  sks: number;
  day: string;
  time: string;
  group: string;
  room: string;
}

export default function MataKuliahPage() {
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const limit = viewMode === "grid" ? 12 : 10;
  const { data: mataKuliahData, isLoading } = useMataKuliahList({ page, limit });
  const deleteMutation = useDeleteMataKuliah();
  const [availableSubjects, setAvailableSubjects] = useState<(Subject & { original: MataKuliah })[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [editingSubject, setEditingSubject] = useState<MataKuliah | null>(null);

  useEffect(() => {
    if (mataKuliahData?.data) {
      const mappedSubjects: (Subject & { original: MataKuliah })[] = mataKuliahData.data.map((mk) => ({
        id: String(mk.idMatakuliah),
        code: mk.kodeMatakuliah,
        name: mk.namaMatakuliah,
        teacher: `Metode: ${mk.namaMetodeKuliah}`,
        sks: mk.sks,
        day: mk.tanggalMulaiEfektif ? new Date(mk.tanggalMulaiEfektif).toLocaleDateString('id-ID', { weekday: 'long' }) : 'Senin',
        time: "08:00 - 10:00",
        group: `${mk.namaKelompokMatakuliah}`,
        room: "Gedung A",
        original: mk,
      }));
      setAvailableSubjects(mappedSubjects);
    }
  }, [mataKuliahData]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleViewModeChange = (mode: "grid" | "list") => {
    setViewMode(mode);
    setPage(1);
  };

  const handleEdit = (subject: Subject & { original: MataKuliah }) => {
    setEditingSubject(subject.original);
    setIsDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) return;

    const promise = deleteMutation.mutateAsync(deleteId);
    toast.promise(promise, {
      loading: "Menghapus mata kuliah...",
      success: "Mata kuliah berhasil dihapus!",
      error: "Gagal menghapus mata kuliah.",
    });

    try {
      await promise;
      setDeleteId(null);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Katalog Mata Kuliah
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <BookOpen size={12} />
                Kurikulum 2024
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400">
              Kelola daftar mata kuliah dan katalog kurikulum
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-white p-1 rounded-xl shadow-sm border border-slate-100 mr-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleViewModeChange("grid")}
                className={cn(
                  "h-8 w-8 rounded-lg transition-all",
                  viewMode === "grid"
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-400",
                )}
              >
                <LayoutGrid size={16} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleViewModeChange("list")}
                className={cn(
                  "h-8 w-8 rounded-lg transition-all",
                  viewMode === "list"
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-400",
                )}
              >
                <List size={16} />
              </Button>
            </div>

            <Button
              variant="outline"
              className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
            >
              <Download size={14} />
              Export
            </Button>

            <Dialog open={isDialogOpen} onOpenChange={(open) => {
              setIsDialogOpen(open);
              if (!open) setEditingSubject(null);
            }}>
              <DialogTrigger asChild>
                <Button
                  onClick={() => setEditingSubject(null)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2"
                >
                  <Plus size={16} />
                  Tambah Mata Kuliah
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl rounded-3xl p-0 border-0 overflow-hidden max-h-[90vh] overflow-y-auto">
                <DialogHeader className="px-6 pt-6 pb-2">
                  <DialogTitle className="text-xl font-black text-slate-800 flex items-center gap-2">
                    <Layers className="text-indigo-600" size={24} />
                    {editingSubject ? "Edit Mata Kuliah" : "Tambah Mata Kuliah Baru"}
                  </DialogTitle>
                </DialogHeader>
                <div className="px-6 pb-6">
                  <MataKuliahForm
                    editData={editingSubject || undefined}
                    onSuccess={() => {
                      setIsDialogOpen(false);
                      setEditingSubject(null);
                    }}
                  />
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <MataKuliahLoader size="lg" />
          </div>
        ) : (
          <div className="space-y-6">
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {availableSubjects.map((subject) => (
                  <MataKuliahCard
                    key={subject.id}
                    subject={subject}
                    onEdit={() => handleEdit(subject)}
                    onDelete={() => setDeleteId(parseInt(subject.id))}
                  />
                ))}
              </div>
            ) : (
              <MataKuliahTable
                subjects={availableSubjects}
                onEdit={(s) => handleEdit(availableSubjects.find(sub => sub.id === s.id)!)}
                onDelete={(id) => setDeleteId(parseInt(id))}
              />
            )}

            {/* Pagination */}
            {mataKuliahData && (
              <div className="flex items-center justify-between p-4 border border-slate-100 bg-white rounded-xl shadow-sm">
                <p className="text-sm text-slate-500 font-medium">
                  Menampilkan{" "}
                  <span className="font-bold text-slate-700">
                    {Math.min((page - 1) * limit + 1, mataKuliahData.total)}
                  </span>{" "}
                  -{" "}
                  <span className="font-bold text-slate-700">
                    {Math.min(page * limit, mataKuliahData.total)}
                  </span>{" "}
                  dari <span className="font-bold text-slate-700">{mataKuliahData.total}</span>{" "}
                  data
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(Math.max(1, page - 1))}
                    disabled={page === 1}
                    className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
                  >
                    <ChevronLeft size={14} />
                    Sebelumnya
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: mataKuliahData.totalPage }, (_, i) => i + 1)
                      .filter(
                        (p) =>
                          p === 1 ||
                          p === mataKuliahData.totalPage ||
                          Math.abs(p - page) <= 1,
                      )
                      .map((p, idx, arr) => (
                        <React.Fragment key={p}>
                          {idx > 0 && arr[idx - 1] !== p - 1 && (
                            <span className="px-2 text-slate-400">...</span>
                          )}
                          <Button
                            variant={p === page ? "default" : "outline"}
                            size="sm"
                            onClick={() => handlePageChange(p)}
                            className={`rounded-lg font-bold text-xs min-w-[36px] ${p === page
                              ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                              : ""
                              }`}
                          >
                            {p}
                          </Button>
                        </React.Fragment>
                      ))}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      handlePageChange(Math.min(mataKuliahData.totalPage, page + 1))
                    }
                    disabled={page === mataKuliahData.totalPage}
                    className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
                  >
                    Berikutnya
                    <ChevronRight size={14} />
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent className="rounded-3xl border-none p-6">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-black text-slate-800">Apakah anda yakin?</AlertDialogTitle>
            <AlertDialogDescription className="text-sm font-medium text-slate-500">
              Tindakan ini tidak dapat dibatalkan. Data mata kuliah akan dihapus secara permanen dari katalog sistem.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2 mt-4">
            <AlertDialogCancel
              className="rounded-xl font-bold text-xs border-slate-100 hover:bg-slate-50"
              disabled={deleteMutation.isPending}
            >
              Batal
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold text-xs border-none shadow-lg shadow-red-100"
              onClick={(e) => {
                e.preventDefault();
                handleConfirmDelete();
              }}
              disabled={deleteMutation.isPending}
            >
              Hapus Mata Kuliah
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
