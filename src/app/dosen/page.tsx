"use client";

import { useState } from "react";
import { Users, Download, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DosenTable, DosenStats, DosenSearchBar, DosenForm } from "@/features/dosen/components";
import { useDosenList } from "@/features/dosen/hooks/useDosen";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Dosen } from "@/features/dosen/types";

export default function DosenPage() {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editData, setEditData] = useState<Dosen | undefined>(undefined);
  const limit = 10;

  const { data, isLoading, isError, error } = useDosenList({
    page,
    limit,
  });

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleEdit = (dosen: Dosen) => {
    setEditData(dosen);
    setFormOpen(true);
  };

  const handleAdd = () => {
    setEditData(undefined);
    setFormOpen(true);
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditData(undefined);
  };

  // Safe data fallback
  const safeData = data || {
    result: "", page: 1, limit: 10, total: 0, totalPage: 1, data: [],
    detail: "", path: "", date: "", code: 0, version: ""
  };

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <Users size={12} />
                SDM
              </span>
              Manajemen Dosen
            </h1>
            <p className="text-sm font-medium text-slate-400 mt-1">
              Kelola dan pantau data tenaga pendidik (dosen) institusi
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all">
              <Download size={14} />
              Unduh Data
            </Button>
            <Dialog open={formOpen} onOpenChange={(open) => !open && handleFormClose()}>
              <Button onClick={handleAdd} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2">
                <UserPlus size={16} />
                Tambah Dosen
              </Button>
              <DialogContent className="sm:max-w-2xl lg:max-w-4xl max-h-[90vh] overflow-y-auto p-6">
                <DosenForm onSuccess={handleFormClose} editData={editData} />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats */}
        <DosenStats
          data={data}
          currentPage={page}
          limit={limit}
        />

        {/* Search */}
        <DosenSearchBar searchQuery={searchQuery} onSearchChange={handleSearchChange} />

        {/* Error State */}
        {isError && (
          <Alert variant="destructive">
            <AlertDescription>
              Gagal memuat data dosen: {error?.message || "Terjadi kesalahan"}
            </AlertDescription>
          </Alert>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="rounded-xl border border-slate-100 bg-white shadow-sm p-6">
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-20 w-full rounded-lg" />
              ))}
            </div>
          </div>
        )}

        {/* Table */}
        {!isLoading && !isError && (
          <DosenTable
            data={safeData}
            currentPage={page}
            limit={limit}
            onPageChange={handlePageChange}
            onEdit={handleEdit}
          />
        )}
      </div>
    </div>
  );
}
