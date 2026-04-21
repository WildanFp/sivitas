"use client";

import * as React from "react";
import {
  Mail,
  Phone,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Eye,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { useDeleteMahasiswa } from "../hooks/useMahasiswa";
import type { ListMahasiswaResponse } from "../types";

interface MahasiswaTableProps {
  data: ListMahasiswaResponse;
  currentPage: number;
  limit: number;
  onPageChange: (page: number) => void;
  onEdit?: (mahasiswa: import("../types").Mahasiswa) => void;
  isLoading: boolean;
}

export function MahasiswaTable({
  data,
  currentPage,
  limit,
  onPageChange,
  onEdit,
  isLoading,
}: MahasiswaTableProps) {
  const [deleteId, setDeleteId] = React.useState<number | null>(null);
  const deleteMutation = useDeleteMahasiswa();

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      await deleteMutation.mutateAsync(deleteId);
      toast.success("Mahasiswa berhasil dihapus");
      setDeleteId(null);
    } catch (error) {
      toast.error("Gagal menghapus mahasiswa");
      console.error(error);
    }
  };

  // Initials helper
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Gender badge
  const getGenderBadge = (gender: string) => {
    return gender === "L" || gender === "l" ? (
      <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200">
        Laki-laki
      </Badge>
    ) : (
      <Badge className="bg-pink-50 text-pink-700 hover:bg-pink-100 border-pink-200">
        Perempuan
      </Badge>
    );
  };

  // Status badge
  const getStatusBadge = (status: number) => {
    return status === 1 ? (
      <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-emerald-200">
        Aktif
      </Badge>
    ) : (
      <Badge className="bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200">
        Tidak Aktif
      </Badge>
    );
  };

  const mahasiswaData = data?.data || [];
  const totalPages = data?.totalPage || 1;
  const totalRecords = data?.total || 0;

  return (
    <div className="rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-50/50">
          <TableRow className="hover:bg-transparent border-slate-100">
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Mahasiswa
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Kontak
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Domisili
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Status
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Aksi
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={5} className="h-24 text-center">
                <div className="flex items-center justify-center gap-2 text-slate-500">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Loading data...
                </div>
              </TableCell>
            </TableRow>
          ) : mahasiswaData.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="h-24 text-center text-slate-500"
              >
                Tidak ada data mahasiswa ditemukan.
              </TableCell>
            </TableRow>
          ) : (
            mahasiswaData.map((mhs) => (
              <TableRow
                key={mhs.idMahasiswa}
                className="hover:bg-slate-50/50 border-slate-50 transition-colors group"
              >
                <TableCell className="py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9 ring-2 ring-slate-100">
                      <AvatarImage
                        src={mhs.foto || undefined}
                        alt={mhs.namaMahasiswa}
                      />
                      <AvatarFallback className="bg-linear-to-br from-indigo-500 to-pink-500 text-white font-bold text-xs">
                        {getInitials(mhs.namaMahasiswa)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-slate-800 tracking-tight">
                        {mhs.namaMahasiswa}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Badge
                          variant="outline"
                          className="bg-slate-50 border-slate-200 text-slate-600 font-bold text-[10px] rounded-lg"
                        >
                          {mhs.noIndukmahasiswa}
                        </Badge>
                        {getGenderBadge(mhs.jenisKelamin)}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                      <Mail size={12} className="text-slate-300" />
                      {mhs.email || "-"}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                      <Phone size={12} className="text-slate-300" />
                      {mhs.noTelepon1 || "-"}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                      <MapPin size={12} className="text-slate-300" />
                      {mhs.namaDomisiliKota || "-"}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 truncate max-w-[180px]">
                      {mhs.namaDomisiliProvinsi || "-"}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-4">{getStatusBadge(mhs.status)}</TableCell>
                <TableCell className="py-4">
                  <div className="flex items-center gap-1.5">
                    <Link href={`/mahasiswa/detail/${mhs.idMahasiswa}`}>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                        title="Lihat Detail"
                      >
                        <Eye size={16} />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-amber-50 hover:text-amber-600 transition-colors"
                      title="Edit"
                      onClick={() => onEdit?.(mhs)}
                    >
                      <Pencil size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 transition-colors"
                      title="Hapus"
                      onClick={() => setDeleteId(mhs.idMahasiswa)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {/* Pagination */}
      <div className="flex items-center justify-between p-4 border-t border-slate-100 bg-slate-50/30">
        <p className="text-sm text-slate-500 font-medium hidden sm:block">
          Menampilkan{" "}
          <span className="font-bold text-slate-700">
            {Math.min((currentPage - 1) * limit + 1, totalRecords)}
          </span>{" "}
          -{" "}
          <span className="font-bold text-slate-700">
            {Math.min(currentPage * limit, totalRecords)}
          </span>{" "}
          dari <span className="font-bold text-slate-700">{totalRecords}</span>{" "}
          mahasiswa
        </p>
        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
          >
            <ChevronLeft size={14} />
            Sebelumnya
          </Button>
          <div className="flex items-center gap-1">
            {/* Simple pagination: show current page */}
            <span className="text-sm font-semibold text-slate-600 px-2">
              Halaman {currentPage} dari {totalPages}
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
          >
            Berikutnya
            <ChevronRight size={14} />
          </Button>
        </div>
      </div>


      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Apakah anda yakin?</AlertDialogTitle>
            <AlertDialogDescription>
              Tindakan ini tidak dapat dibatalkan. Data mahasiswa akan dihapus secara permanen dari sistem.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteMutation.isPending}>Batal</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={(e) => {
                e.preventDefault();
                handleDelete();
              }}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Menghapus...
                </>
              ) : (
                "Hapus"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </div>
  );
}
