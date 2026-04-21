"use client";

import * as React from "react";
import { Calendar, FileText, Edit2, GraduationCap } from "lucide-react";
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
import { KartuKonsultasi } from "../types";

interface KartuKonsultasiTableProps {
  kartuKonsultasi: KartuKonsultasi[];
  isLoading: boolean;
  onEdit: (kartu: KartuKonsultasi) => void;
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

export function KartuKonsultasiTable({
  kartuKonsultasi,
  isLoading,
  onEdit,
}: KartuKonsultasiTableProps) {
  if (isLoading) {
    return (
      <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
        <CardHeader className="p-5 pb-0 flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight">
            Daftar Kartu Konsultasi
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
          Daftar Kartu Konsultasi
        </CardTitle>
      </CardHeader>
      <CardContent className="p-5">
        {kartuKonsultasi.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center shadow-inner">
              <FileText className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-600">
              Belum Ada Kartu Konsultasi
            </h3>
            <p className="text-sm text-slate-400 max-w-sm text-center">
              Belum ada kartu konsultasi bimbingan yang ditemukan.
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-slate-100 bg-white overflow-hidden">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow className="hover:bg-transparent border-slate-100">
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Tanggal
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Mahasiswa
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Judul
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Materi Bimbingan
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                    Tindakan
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {kartuKonsultasi.map((kartu) => (
                  <TableRow
                    key={kartu.idTugasAkhirBimbingan}
                    className="hover:bg-slate-50/50 border-slate-50 transition-colors group"
                  >
                    <TableCell className="py-3 text-slate-600 text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-slate-400" />
                        {formatDate(kartu.tanggal)}
                      </div>
                    </TableCell>
                    <TableCell className="py-3">
                      <div className="flex items-center gap-2">
                        <GraduationCap size={14} className="text-indigo-500" />
                        <div>
                          <div className="font-semibold text-slate-800 text-sm">
                            {kartu.namaMahasiswa || '-'}
                          </div>
                          <div className="text-xs text-slate-400">
                            {kartu.nim || '-'}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm font-medium">
                      <div className="max-w-xs truncate" title={kartu.judul}>
                        {kartu.judul || '-'}
                      </div>
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm font-medium">
                      <div className="max-w-sm truncate" title={kartu.materi}>
                        {kartu.materi || '-'}
                      </div>
                    </TableCell>
                    <TableCell className="py-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0 hover:bg-green-50 hover:text-green-600 transition-colors rounded-lg"
                          onClick={() => onEdit(kartu)}
                          title="Edit"
                        >
                          <Edit2 size={14} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
