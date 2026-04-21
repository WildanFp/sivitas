"use client";

import * as React from "react";
import { Calendar, Clock, Eye, Users, CheckCircle2, FileText } from "lucide-react";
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
import { TugasDosen } from "../types";

interface TugasTableProps {
  tugas: TugasDosen[];
  isLoading: boolean;
  total: number;
  pagination: { page: number; limit: number; totalPage: number };
  onPaginationChange: (page: number) => void;
  onDetailClick: (tugas: TugasDosen) => void;
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const getKelompokBadge = (adaKelompok: number) => {
  return adaKelompok === 1 ? (
    <Badge className="bg-blue-50 text-blue-600 border border-blue-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
      <Users size={10} className="mr-1" />
      Kelompok
    </Badge>
  ) : (
    <Badge className="bg-slate-50 text-slate-600 border border-slate-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
      Individu
    </Badge>
  );
};

const getPresentasiBadge = (adaPresentasi: number) => {
  return adaPresentasi === 1 ? (
    <Badge className="bg-purple-50 text-purple-600 border border-purple-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
      <CheckCircle2 size={10} className="mr-1" />
      Presentasi
    </Badge>
  ) : (
    <Badge className="bg-slate-50 text-slate-600 border border-slate-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
      Tidak
    </Badge>
  );
};

export function TugasTable({
  tugas,
  isLoading,
  total,
  pagination,
  onPaginationChange,
  onDetailClick,
}: TugasTableProps) {
  if (isLoading) {
    return (
      <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
        <CardHeader className="p-5 pb-0 flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight">
            Daftar Tugas
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5">
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
      <CardHeader className="p-5 pb-0 flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight">
          Daftar Tugas
        </CardTitle>
        <Badge className="bg-slate-50 text-slate-600 border-none font-semibold text-[10px] h-5 px-2">
          {total} tugas
        </Badge>
      </CardHeader>
      <CardContent className="p-5">
        {tugas.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center shadow-inner">
              <FileText className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-600">
              Belum Ada Tugas
            </h3>
            <p className="text-sm text-slate-400 max-w-sm text-center">
              Belum ada tugas blok yang ditemukan.
            </p>
          </div>
        ) : (
          <>
            <div className="rounded-xl border border-slate-100 bg-white overflow-hidden mb-4">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow className="hover:bg-transparent border-slate-100">
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                      Topik Kuliah
                    </TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                      Kelas
                    </TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                      Deadline
                    </TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                      Kelompok
                    </TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                      Presentasi
                    </TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                      Dosen
                    </TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                      Tindakan
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tugas.map((tugasItem) => (
                    <TableRow
                      key={tugasItem.idBloktugas}
                      className="hover:bg-slate-50/50 border-slate-50 transition-colors group cursor-pointer"
                      onClick={() => onDetailClick(tugasItem)}
                    >
                      <TableCell className="py-3 font-semibold text-slate-800 text-sm max-w-xs truncate" title={tugasItem.topikKuliah}>
                        {tugasItem.topikKuliah}
                      </TableCell>
                      <TableCell className="py-3 text-slate-600 text-sm font-medium">
                        {tugasItem.kodeKelas || "-"}
                      </TableCell>
                      <TableCell className="py-3 text-slate-600 text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-slate-400" />
                          <span>{formatDate(tugasItem.targetSelesai)}</span>
                        </div>
                        {tugasItem.jamTargetSelesai && (
                          <div className="flex items-center gap-1 mt-1">
                            <Clock size={14} className="text-slate-400" />
                            <span className="text-xs">{tugasItem.jamTargetSelesai}</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell className="py-3 text-center">
                        {getKelompokBadge(tugasItem.adakelompok)}
                      </TableCell>
                      <TableCell className="py-3 text-center">
                        {getPresentasiBadge(tugasItem.adapresentasi)}
                      </TableCell>
                      <TableCell className="py-3 text-slate-600 text-sm font-medium">
                        {tugasItem.namaDosen || "-"}
                      </TableCell>
                      <TableCell className="py-3 text-center">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0 hover:bg-indigo-50 hover:text-indigo-600 transition-colors rounded-lg"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDetailClick(tugasItem);
                          }}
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

            {/* Pagination */}
            {pagination.totalPage > 1 && (
              <div className="flex items-center justify-between pt-4">
                <div className="text-xs text-slate-400">
                  Halaman {pagination.page + 1} dari {pagination.totalPage}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPaginationChange(Math.max(0, pagination.page - 1))}
                    disabled={pagination.page === 0}
                    className="h-8 rounded-lg text-xs font-bold border-slate-200 text-slate-600 hover:bg-slate-50"
                  >
                    Sebelumnya
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPaginationChange(Math.min(pagination.totalPage - 1, pagination.page + 1))}
                    disabled={pagination.page >= pagination.totalPage - 1}
                    className="h-8 rounded-lg text-xs font-bold border-slate-200 text-slate-600 hover:bg-slate-50"
                  >
                    Selanjutnya
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
