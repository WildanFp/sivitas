"use client";

import * as React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Check, X } from "lucide-react";
import { PengajuanJudul } from "../types";
import { cn } from "@/lib/utils";

interface PengajuanDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pengajuan: PengajuanJudul | null;
  onApprove: () => void;
  onReject: () => void;
  isPending?: boolean;
}

const getStatusBadge = (status: string) => {
  switch (status) {
    case "diajukan":
      return (
        <Badge className="bg-blue-50 text-blue-600 border border-blue-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Diajukan
        </Badge>
      );
    case "disetujui":
      return (
        <Badge className="bg-green-50 text-green-600 border border-green-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Disetujui
        </Badge>
      );
    case "ditolak":
      return (
        <Badge className="bg-red-50 text-red-600 border border-red-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Ditolak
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

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export function PengajuanDetailDialog({
  open,
  onOpenChange,
  pengajuan,
  onApprove,
  onReject,
  isPending = false,
}: PengajuanDetailDialogProps) {
  if (!pengajuan) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader className="space-y-1 pb-2">
          <DialogTitle className="text-lg font-semibold text-slate-800">
            Detail Pengajuan Judul
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            Informasi lengkap pengajuan judul tugas akhir mahasiswa.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          {/* Informasi Mahasiswa */}
          <Card className="rounded-xl border-slate-100 shadow-sm bg-white">
            <CardContent className="p-5">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
                Informasi Mahasiswa
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    NIM
                  </Label>
                  <p className="text-sm font-semibold text-slate-800 mt-1">
                    {pengajuan.nim}
                  </p>
                </div>
                <div className="col-span-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Nama Mahasiswa
                  </Label>
                  <p className="text-sm font-semibold text-slate-800 mt-1">
                    {pengajuan.namaMahasiswa}
                  </p>
                </div>
                <div className="col-span-3">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Email
                  </Label>
                  <p className="text-sm font-medium text-slate-600 mt-1">
                    {pengajuan.email}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Informasi Pengajuan */}
          <Card className="rounded-xl border-slate-100 shadow-sm bg-white">
            <CardContent className="p-5">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
                Informasi Pengajuan
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Periode
                  </Label>
                  <p className="text-sm font-medium text-slate-800 mt-1">
                    {pengajuan.periode}
                  </p>
                </div>
                <div>
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Tanggal Pengajuan
                  </Label>
                  <p className="text-sm font-medium text-slate-800 mt-1">
                    {pengajuan.tanggalPengajuan
                      ? formatDate(pengajuan.tanggalPengajuan)
                      : "-"}
                  </p>
                </div>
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
                    Jenis Seminar
                  </Label>
                  <div className="mt-1">{getSeminarTypeBadge(pengajuan.jenisSeminar)}</div>
                </div>
                <div>
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Status
                  </Label>
                  <div className="mt-1">{getStatusBadge(pengajuan.status)}</div>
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
                {pengajuan.pembimbing1 && (
                  <div>
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Pembimbing 1
                    </Label>
                    <p className="text-sm font-medium text-slate-800 mt-1">
                      {pengajuan.pembimbing1}
                    </p>
                  </div>
                )}
                {pengajuan.pembimbing2 && (
                  <div>
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Pembimbing 2
                    </Label>
                    <p className="text-sm font-medium text-slate-800 mt-1">
                      {pengajuan.pembimbing2}
                    </p>
                  </div>
                )}
                {pengajuan.penelaah && (
                  <div>
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Penelaah
                    </Label>
                    <p className="text-sm font-medium text-slate-800 mt-1">
                      {pengajuan.penelaah}
                    </p>
                  </div>
                )}
                {pengajuan.wakilKomisi && (
                  <div>
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Wakil Komisi
                    </Label>
                    <p className="text-sm font-medium text-slate-800 mt-1">
                      {pengajuan.wakilKomisi}
                    </p>
                  </div>
                )}
                {pengajuan.pembimbingAkademik && (
                  <div className="md:col-span-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Pembimbing Akademik
                    </Label>
                    <p className="text-sm font-medium text-slate-800 mt-1">
                      {pengajuan.pembimbingAkademik}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <DialogFooter className="gap-2">
          {pengajuan.status === "diajukan" && (
            <>
              <Button
                onClick={onReject}
                disabled={isPending}
                className="rounded-xl h-10 font-bold text-xs bg-red-600 hover:bg-red-700 shadow-sm shadow-red-100"
              >
                <X className="h-4 w-4 mr-2" />
                Tolak
              </Button>
              <Button
                onClick={onApprove}
                disabled={isPending}
                className="rounded-xl h-10 font-bold text-xs bg-green-600 hover:bg-green-700 shadow-sm shadow-green-100"
              >
                <Check className="h-4 w-4 mr-2" />
                Setujui
              </Button>
            </>
          )}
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
