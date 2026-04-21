"use client";

import * as React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Eye,
  Pencil,
  Trash2,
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
import { useDeleteEmployee } from "../hooks/useEmployee";
import { Loader2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Pegawai, PegawaiResponse } from "../types";

interface EmployeeTableProps {
  data: PegawaiResponse;
  currentPage: number;
  limit: number;
  onPageChange: (page: number) => void;
  onEdit: (data: Pegawai) => void;
}

export function EmployeeTable({
  data,
  currentPage,
  limit,
  onPageChange,
  onEdit,
}: EmployeeTableProps) {
  const [deleteId, setDeleteId] = React.useState<number | null>(null);
  const deleteMutation = useDeleteEmployee();

  const handleDelete = () => {
    if (!deleteId) return;
    deleteMutation.mutate(deleteId, {
      onSuccess: () => {
        toast.success("Pegawai berhasil dihapus");
        setDeleteId(null);
      },
      onError: (err) => {
        toast.error("Gagal menghapus pegawai");
        console.error(err);
      }
    });
  };

  // Format date helper
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Get initials for avatar
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Gender badge color
  const getGenderBadge = (gender: string) => {
    return gender === "l" ? (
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

  // Employment type badge color
  const getEmploymentTypeBadge = (typeName: string) => {
    if (typeName === "Pegawai Kontrak") {
      return (
        <Badge
          variant="outline"
          className="text-[10px] font-semibold bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100"
        >
          {typeName}
        </Badge>
      );
    } else if (typeName === "Pegawai Outsourcing") {
      return (
        <Badge
          variant="outline"
          className="text-[10px] font-semibold bg-violet-50 border-violet-200 text-violet-700 hover:bg-violet-100"
        >
          {typeName}
        </Badge>
      );
    } else if (typeName === "Pegawai Tetap") {
      return (
        <Badge
          variant="outline"
          className="text-[10px] font-semibold bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100"
        >
          {typeName}
        </Badge>
      );
    } else {
      return (
        <Badge
          variant="outline"
          className="text-[10px] font-semibold bg-slate-50 border-slate-200"
        >
          {typeName || "N/A"}
        </Badge>
      );
    }
  };

  return (
    <div className="rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-50/50">
          <TableRow className="hover:bg-transparent border-slate-100">
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Pegawai
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Kontak
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Jabatan
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Lokasi
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Bergabung
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Aksi
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.data.map((pegawai) => (
            <TableRow
              key={pegawai.idPegawai}
              className="hover:bg-slate-50/50 border-slate-50 transition-colors group"
            >
              <TableCell className="py-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-9 w-9 ring-2 ring-slate-100">
                    <AvatarImage
                      src={pegawai.foto || undefined}
                      alt={pegawai.namaPegawai}
                    />
                    <AvatarFallback className="bg-linear-to-br from-indigo-500 to-pink-500 text-white font-bold text-xs">
                      {getInitials(pegawai.namaPegawai)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-slate-800 tracking-tight">
                      {pegawai.namaPegawai}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Badge
                        variant="outline"
                        className="bg-slate-50 border-slate-200 text-slate-600 font-bold text-[10px] rounded-lg"
                      >
                        {pegawai.noIndukPegawai}
                      </Badge>
                      {getGenderBadge(pegawai.jenisKelamin)}
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                    <Mail size={12} className="text-slate-300" />
                    {pegawai.email}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                    <Phone size={12} className="text-slate-300" />
                    {pegawai.noTelepon1}
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center shrink-0">
                      <Briefcase size={14} />
                    </div>
                    <span className="font-semibold text-slate-800 tracking-tight text-sm">
                      {pegawai.jabatanStruktural || "-"}
                    </span>
                  </div>
                  {getEmploymentTypeBadge(
                    pegawai.namaJenisKepegawaian || "",
                  )}
                </div>
              </TableCell>
              <TableCell className="py-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                    <MapPin size={12} className="text-slate-300" />
                    {pegawai.lokasiKantor || "-"}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 truncate max-w-[180px]">
                    {pegawai.namaKota || "-"},{" "}
                    {pegawai.namaProvinsi || "-"}
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                  <Calendar size={12} className="text-slate-300" />
                  {formatDate(pegawai.tanggalBergabung)}
                </div>
              </TableCell>
              <TableCell className="py-4">
                <div className="flex items-center gap-1.5">
                  <Link href={`/employee/detail/${pegawai.idPegawai}`}>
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
                    onClick={() => onEdit(pegawai)}
                  >
                    <Pencil size={16} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 transition-colors"
                    title="Hapus"
                    onClick={() => setDeleteId(pegawai.idPegawai)}
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Pagination */}
      <div className="flex items-center justify-between p-4 border-t border-slate-100 bg-slate-50/30">
        <p className="text-sm text-slate-500 font-medium">
          Menampilkan{" "}
          <span className="font-bold text-slate-700">
            {(currentPage - 1) * limit + 1}
          </span>{" "}
          -{" "}
          <span className="font-bold text-slate-700">
            {Math.min(currentPage * limit, data.total)}
          </span>{" "}
          dari <span className="font-bold text-slate-700">{data.total}</span>{" "}
          pegawai
        </p>
        <div className="flex items-center gap-2">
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
            {Array.from({ length: data.totalPage }, (_, i) => i + 1)
              .filter(
                (page) =>
                  page === 1 ||
                  page === data.totalPage ||
                  Math.abs(page - currentPage) <= 1,
              )
              .map((page, idx, arr) => (
                <React.Fragment key={page}>
                  {idx > 0 && arr[idx - 1] !== page - 1 && (
                    <span className="px-2 text-slate-400">...</span>
                  )}
                  <Button
                    variant={page === currentPage ? "default" : "outline"}
                    size="sm"
                    onClick={() => onPageChange(page)}
                    className={`rounded-lg font-bold text-xs min-w-[36px] ${page === currentPage
                      ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                      : ""
                      }`}
                  >
                    {page}
                  </Button>
                </React.Fragment>
              ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              onPageChange(Math.min(data.totalPage, currentPage + 1))
            }
            disabled={currentPage === data.totalPage}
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
              Tindakan ini tidak dapat dibatalkan. Data pegawai akan dihapus secara permanen dari sistem.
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
