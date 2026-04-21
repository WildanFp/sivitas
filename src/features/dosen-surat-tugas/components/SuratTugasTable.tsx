"use client";

import * as React from "react";
import { Download, FileText, User, MessageSquare } from "lucide-react";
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
import { SuratTugas } from "../types";

interface SuratTugasTableProps {
  suratTugas: SuratTugas[];
  isLoading: boolean;
  onDownload?: (surat: SuratTugas) => void;
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "pending":
      return (
        <Badge className="bg-orange-50 text-orange-600 border border-orange-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Pending
        </Badge>
      );
    case "submitted":
      return (
        <Badge className="bg-blue-50 text-blue-600 border border-blue-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Terkirim
        </Badge>
      );
    case "approved":
      return (
        <Badge className="bg-green-50 text-green-600 border border-green-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Disetujui
        </Badge>
      );
    case "scheduled":
      return (
        <Badge className="bg-indigo-50 text-indigo-600 border border-indigo-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Terjadwal
        </Badge>
      );
    case "completed":
      return (
        <Badge className="bg-teal-50 text-teal-600 border border-teal-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Selesai
        </Badge>
      );
    case "draft":
      return (
        <Badge className="bg-slate-50 text-slate-600 border border-slate-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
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

const getJenisBadge = (jenis: string) => {
  if (jenis === "usulan") {
    return (
      <Badge className="bg-blue-50 text-blue-600 border border-blue-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
        Usulan
      </Badge>
    );
  } else if (jenis === "hasil") {
    return (
      <Badge className="bg-teal-50 text-teal-600 border border-teal-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
        Hasil
      </Badge>
    );
  }
  return (
    <Badge className="bg-slate-50 text-slate-600 border border-slate-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
      {jenis}
    </Badge>
  );
};

export function SuratTugasTable({
  suratTugas,
  isLoading,
  onDownload,
}: SuratTugasTableProps) {
  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
      <CardHeader className="p-5 pb-0 flex-row items-center justify-between">
        <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight">
          Daftar Surat Tugas
        </CardTitle>
      </CardHeader>
      <CardContent className="p-5">
        {isLoading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        ) : suratTugas.length > 0 ? (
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
                    Judul Tugas Akhir
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                    Jenis
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                    Status
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                    Role
                  </TableHead>
                  <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                    Tindakan
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suratTugas.map((surat) => (
                  <TableRow
                    key={surat.idTugasAkhirSeminar}
                    className="hover:bg-slate-50/50 border-slate-50 transition-colors group"
                  >
                    <TableCell className="py-3 text-slate-800 text-sm font-semibold">
                      <div className="flex items-center gap-2">
                        <User size={14} className="text-slate-400" />
                        {surat.nim}
                      </div>
                    </TableCell>
                    <TableCell className="py-3 font-semibold text-slate-800 text-sm">
                      {surat.namaMahasiswa}
                    </TableCell>
                    <TableCell className="py-3 text-slate-600 text-sm font-medium max-w-xs">
                      <div className="flex items-start gap-2">
                        <FileText size={14} className="text-slate-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{surat.judul}</span>
                      </div>
                    </TableCell>
                    <TableCell className="py-3 text-center">
                      {getJenisBadge(surat.jenis)}
                    </TableCell>
                    <TableCell className="py-3 text-center">
                      {getStatusBadge(surat.status)}
                    </TableCell>
                    <TableCell className="py-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        {surat.myRoles?.map((role, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="bg-slate-50 text-slate-600 border-slate-100 font-semibold text-[9px] px-2 py-0.5 rounded-md"
                          >
                            {role}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="py-3 text-center">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0 hover:bg-green-50 hover:text-green-600 transition-colors rounded-lg"
                        onClick={() => onDownload?.(surat)}
                        title="Unduh Surat"
                      >
                        <Download size={14} />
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
              Belum Ada Surat Tugas
            </h3>
            <p className="text-sm text-slate-400 max-w-sm text-center">
              Belum ada surat tugas yang ditemukan. Coba sesuaikan filter
              atau tunggu penugasan baru.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
