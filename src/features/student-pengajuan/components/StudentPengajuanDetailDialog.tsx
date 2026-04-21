"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { StudentPengajuanJudul } from "../types";

interface StudentPengajuanDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pengajuan: StudentPengajuanJudul | null;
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

export function StudentPengajuanDetailDialog({
  open,
  onOpenChange,
  pengajuan,
}: StudentPengajuanDetailDialogProps) {
  if (!pengajuan) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader className="space-y-1 pb-2">
          <DialogTitle className="text-lg font-semibold text-slate-800">
            Detail Pengajuan Judul
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            Informasi lengkap pengajuan judul tugas akhir kamu.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          {/* Informasi Pengajuan */}
          <Card className="rounded-xl border-slate-100 shadow-sm bg-white">
            <CardContent className="p-5">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
                Informasi Pengajuan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Judul Tugas Akhir
                  </Label>
                  <p className="text-sm font-medium text-slate-800 mt-1">
                    {pengajuan.judul}
                  </p>
                </div>
                <div>
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Konsentrasi
                  </Label>
                  <p className="text-sm font-medium text-slate-800 mt-1">
                    {pengajuan.konsentrasi || "-"}
                  </p>
                </div>
                <div>
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Jenis Penelitian
                  </Label>
                  <p className="text-sm font-medium text-slate-800 mt-1">
                    {pengajuan.jenisPenelitian || "-"}
                  </p>
                </div>
                <div>
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Jenis Seminar
                  </Label>
                  <div className="mt-1">
                    {getSeminarTypeBadge(pengajuan.jenisSeminar)}
                  </div>
                </div>
                <div>
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Status
                  </Label>
                  <div className="mt-1">{getStatusBadge(pengajuan.status)}</div>
                </div>
                <div>
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Periode
                  </Label>
                  <p className="text-sm font-medium text-slate-800 mt-1">
                    {pengajuan.namaPeriode || "-"}
                  </p>
                </div>
                <div>
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Tanggal Pengajuan
                  </Label>
                  <p className="text-sm font-medium text-slate-800 mt-1">
                    {formatDate(pengajuan.tanggalPengajuan)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Informasi Akademik */}
          <Card className="rounded-xl border-slate-100 shadow-sm bg-white">
            <CardContent className="p-5">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
                Informasi Akademik
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    IPK
                  </Label>
                  <p className="text-sm font-semibold text-slate-800 mt-1 tabular-nums">
                    {pengajuan.ipk || "-"}
                  </p>
                </div>
                <div>
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    SKS
                  </Label>
                  <p className="text-sm font-semibold text-slate-800 mt-1 tabular-nums">
                    {pengajuan.sks ?? "-"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tim Pembimbing */}
          <Card className="rounded-xl border-slate-100 shadow-sm bg-white">
            <CardContent className="p-5">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
                Tim Pembimbing
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Pembimbing 1
                  </Label>
                  <p className="text-sm font-medium text-slate-800 mt-1">
                    {pengajuan.namaPembimbing1 || "-"}
                  </p>
                </div>
                {pengajuan.namaPembimbing2 && (
                  <div>
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Pembimbing 2
                    </Label>
                    <p className="text-sm font-medium text-slate-800 mt-1">
                      {pengajuan.namaPembimbing2}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Alasan Ditolak (if rejected) */}
          {pengajuan.status === "rejected" && pengajuan.alasanDitolak && (
            <Card className="rounded-xl border-red-100 shadow-sm bg-red-50/30">
              <CardContent className="p-5">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-red-500 mb-4">
                  Alasan Ditolak
                </h3>
                <p className="text-sm font-medium text-red-700">
                  {pengajuan.alasanDitolak}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="rounded-xl h-10 font-bold text-xs border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            Tutup
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
