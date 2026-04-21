"use client";

import * as React from "react";
import { Eye, FileText, User, Calendar, Download } from "lucide-react";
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
import { NilaiSkripsi } from "../types";

interface NilaiSkripsiTableProps {
  nilaiSkripsi: NilaiSkripsi[];
  isLoading: boolean;
  onViewDetail?: (nilai: NilaiSkripsi) => void;
}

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

export function NilaiSkripsiTable({
  nilaiSkripsi,
  isLoading,
  onViewDetail,
}: NilaiSkripsiTableProps) {
  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
      <CardHeader className="p-5 pb-0 flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight">
          Daftar Nilai Skripsi
        </CardTitle>
      </CardHeader>
      <CardContent className="p-5">
        {isLoading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        ) : nilaiSkripsi.length > 0 ? (
          <div className="rounded-xl border border-slate-100 bg-white overflow-hidden">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow className="hover:bg-transparent border-slate-100">
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    NIM
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Nama Mahasiswa
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Periode
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 whitespace-nowrap max-w-xs">
                    Judul Skripsi
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 whitespace-nowrap">
                    Konsentrasi
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                    Nilai Akhir
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                    Huruf Mutu
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                    Status
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center whitespace-nowrap">
                    Tindakan
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {nilaiSkripsi.map((nilai) => (
                  <TableRow
                    key={nilai.idNilaiSkripsi}
                    className="hover:bg-slate-50/50 border-slate-50 transition-colors group"
                  >
                    <TableCell className="py-3 text-slate-800 text-sm font-semibold whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <User size={14} className="text-slate-400" />
                        {nilai.nim}
                      </div>
                    </TableCell>
                    <TableCell className="py-3 font-semibold text-slate-800 text-sm">
                      {nilai.namaMahasiswa}
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm whitespace-nowrap max-w-xs">
                      {nilai.periode || "-"}
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm font-medium max-w-xs">
                      <div className="flex items-start gap-2">
                        <FileText size={14} className="text-slate-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{nilai.judul}</span>
                      </div>
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm">
                      {nilai.konsentrasi || "-"}
                    </TableCell>
                    <TableCell className="py-3 text-center">
                      <span className="font-semibold text-indigo-600">
                        {nilai.nilaiAkhir !== undefined ? nilai.nilaiAkhir.toFixed(2) : "-"}
                      </span>
                    </TableCell>
                    <TableCell className="py-3 text-center">
                      {getGradeBadge(nilai.hurufMutu || "-")}
                    </TableCell>
                    <TableCell className="py-3 text-center">
                      {getStatusBadge(nilai.status)}
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm">
                      {nilai.pembimbing1 || "-"}
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm">
                      {nilai.pembimbing2 || "-"}
                    </TableCell>
                    <TableCell className="py-3 text-center">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 hover:bg-indigo-50 hover:text-indigo-600 transition-colors rounded-lg"
                        onClick={() => onViewDetail?.(nilai)}
                        title="Detail"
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
              Belum Ada Data Nilai
            </h3>
            <p className="text-sm text-slate-400 max-w-sm text-center">
              Belum ada nilai skripsi yang ditemukan. Coba sesuaikan filter
              atau tunggu data nilai baru.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
