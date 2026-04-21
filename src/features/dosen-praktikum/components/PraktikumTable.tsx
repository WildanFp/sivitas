"use client";

import * as React from "react";
import { FlaskConical, Calendar, Clock, Eye } from "lucide-react";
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
import { PraktikumDosen } from "../types";

interface PraktikumTableProps {
  praktikums: PraktikumDosen[];
  isLoading: boolean;
  onView: (praktikum: PraktikumDosen) => void;
}

const formatDate = (dateString?: string) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const formatTime = (timeString?: string) => {
  if (!timeString) return "-";
  const [hours, minutes] = timeString.split(':');
  return `${hours}:${minutes}`;
};

export function PraktikumTable({
  praktikums,
  isLoading,
  onView,
}: PraktikumTableProps) {
  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
      <CardHeader className="p-5 pb-0 flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight">
          Daftar Jadwal Praktikum
        </CardTitle>
      </CardHeader>
      <CardContent className="p-5">
        {isLoading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        ) : praktikums.length > 0 ? (
          <div className="rounded-xl border border-slate-100 bg-white overflow-hidden">
            <Table>
              <TableHeader className="bg-slate-50/50">
                <TableRow className="hover:bg-transparent border-slate-100">
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Topik
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Kode Jadwal
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Kelompok PBL
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Tanggal
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Jam
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                    Lokasi
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                    Tindakan
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {praktikums.map((praktikum) => (
                  <TableRow
                    key={praktikum.idJadwal}
                    className="hover:bg-slate-50/50 border-slate-50 transition-colors group"
                  >
                    <TableCell className="py-3">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-semibold text-slate-800 text-sm">
                          {praktikum.topik}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm font-medium">
                      <Badge
                        variant="secondary"
                        className="font-semibold text-[10px] px-2"
                      >
                        {praktikum.kodeJadwal}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm font-medium">
                      <Badge
                        variant="outline"
                        className="font-semibold text-[10px] px-2"
                      >
                        Kelompok {praktikum.kelompokPbl}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="text-slate-400" />
                        {formatDate(praktikum.tanggal)}
                      </div>
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <Clock size={14} className="text-slate-400" />
                        {formatTime(praktikum.jamMulai)} - {formatTime(praktikum.jamSelesai)}
                      </div>
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm font-medium">
                      {praktikum.lokasi}
                    </TableCell>
                    <TableCell className="py-3 text-center">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 hover:bg-indigo-50 hover:text-indigo-600 transition-colors rounded-lg"
                        onClick={() => onView(praktikum)}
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
              <FlaskConical className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-600">
              Belum Ada Data Praktikum
            </h3>
            <p className="text-sm text-slate-400 max-w-sm text-center">
              Belum ada jadwal praktikum yang ditemukan. Coba ubah filter atau
              hubungi administrator.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
