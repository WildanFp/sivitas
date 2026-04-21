"use client";

import * as React from "react";
import { Eye, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import type { StudentPengajuanJudul } from "../types";

interface StudentPengajuanTableProps {
  pengajuans: StudentPengajuanJudul[];
  isLoading: boolean;
  onViewDetail: (pengajuan: StudentPengajuanJudul) => void;
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "submitted":
      return (
        <Badge className="bg-blue-50 text-blue-600 border border-blue-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Diajukan
        </Badge>
      );
    case "approved":
      return (
        <Badge className="bg-green-50 text-green-600 border border-green-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Disetujui
        </Badge>
      );
    case "rejected":
      return (
        <Badge className="bg-red-50 text-red-600 border border-red-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Ditolak
        </Badge>
      );
    case "draft":
      return (
        <Badge className="bg-slate-50 text-slate-500 border border-slate-200 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Draft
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

const getSeminarTypeBadge = (jenis: string) => {
  if (jenis === "usulan") {
    return (
      <Badge className="bg-purple-50 text-purple-600 border border-purple-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
        Seminar Usulan
      </Badge>
    );
  }
  return (
    <Badge className="bg-amber-50 text-amber-600 border border-amber-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
      Seminar Hasil
    </Badge>
  );
};

const formatDate = (dateString: string | null) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export function StudentPengajuanTable({
  pengajuans,
  isLoading,
  onViewDetail,
}: StudentPengajuanTableProps) {
  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
      <CardHeader className="p-5 pb-0 flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight">
          Daftar Pengajuan Judul
        </CardTitle>
      </CardHeader>
      <CardContent className="p-5">
        {isLoading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        ) : pengajuans.length > 0 ? (
          <div className="rounded-xl border border-slate-100 bg-white overflow-hidden">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow className="hover:bg-transparent border-slate-100">
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    No
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Judul
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Konsentrasi
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Jenis Penelitian
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Jenis Seminar
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Periode
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Pembimbing 1
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Tgl. Pengajuan
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                    Status
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                    Aksi
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pengajuans.map((pengajuan, index) => (
                  <TableRow
                    key={pengajuan.idTugasAkhirJudul || `pengajuan-${index}`}
                    className="hover:bg-slate-50/50 border-slate-50 transition-colors group"
                  >
                    <TableCell className="py-3 font-medium text-slate-700 text-sm tabular-nums">
                      {index + 1}
                    </TableCell>
                    <TableCell className="py-3">
                      <div className="max-w-[250px]">
                        <p
                          className="font-medium text-slate-800 text-sm truncate"
                          title={pengajuan.judul}
                        >
                          {pengajuan.judul || "-"}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm font-medium">
                      {pengajuan.konsentrasi || "-"}
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm font-medium">
                      {pengajuan.jenisPenelitian || "-"}
                    </TableCell>
                    <TableCell className="py-3">
                      {getSeminarTypeBadge(pengajuan.jenisSeminar)}
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm font-medium">
                      {pengajuan.namaPeriode || "-"}
                    </TableCell>
                    <TableCell className="py-3">
                      <p className="text-xs font-medium text-slate-600 truncate max-w-[180px]">
                        {pengajuan.namaPembimbing1 || "-"}
                      </p>
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm font-medium tabular-nums whitespace-nowrap">
                      {formatDate(pengajuan.tanggalPengajuan)}
                    </TableCell>
                    <TableCell className="py-3 text-center">
                      {getStatusBadge(pengajuan.status)}
                    </TableCell>
                    <TableCell className="py-3 text-center">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 hover:bg-blue-50 hover:text-blue-600 transition-colors rounded-lg"
                        onClick={() => onViewDetail(pengajuan)}
                        title="Lihat Detail"
                      >
                        <Eye size={14} />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center shadow-inner">
              <FileText className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-600">
              Belum Ada Data Pengajuan
            </h3>
            <p className="text-sm text-slate-400 max-w-sm text-center">
              Kamu belum memiliki pengajuan judul tugas akhir. Klik tombol
              &quot;Ajukan Judul&quot; untuk membuat pengajuan baru.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
