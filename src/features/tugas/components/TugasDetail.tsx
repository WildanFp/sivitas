"use client";

import * as React from "react";
import { Calendar, Clock, Users, CheckCircle2, Download, Percent } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { TugasDosen } from "../types";

interface TugasDetailProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tugas: TugasDosen | null;
  onDownload: (linkFile?: string) => void;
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

export function TugasDetail({ open, onOpenChange, tugas, onDownload }: TugasDetailProps) {
  if (!tugas) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] rounded-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="space-y-1 pb-4">
          <DialogTitle className="text-xl font-semibold text-slate-800">
            {tugas.topikKuliah}
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            Detail informasi tugas blok
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-4">
          {/* Top Row - Badges */}
          <div className="flex flex-wrap gap-2">
            {getKelompokBadge(tugas.adakelompok)}
            {getPresentasiBadge(tugas.adapresentasi)}
            {tugas.bobot && (
              <Badge className="bg-green-50 text-green-600 border border-green-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
                <Percent size={10} className="mr-1" />
                Bobot: {tugas.bobot}%
              </Badge>
            )}
          </div>

          {/* Grid Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Kelas
              </Label>
              <div className="h-10 px-3 flex items-center rounded-xl border border-slate-200 bg-slate-50">
                <span className="text-sm font-semibold text-slate-800">
                  {tugas.kodeKelas || "-"}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Dosen
              </Label>
              <div className="h-10 px-3 flex items-center rounded-xl border border-slate-200 bg-slate-50">
                <span className="text-sm font-semibold text-slate-800">
                  {tugas.namaDosen || "-"}
                </span>
              </div>
            </div>
          </div>

          {/* Deadline */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Deadline Pengumpulan
            </Label>
            <div className="flex gap-4">
              <div className="flex-1 h-10 px-3 flex items-center rounded-xl border border-slate-200 bg-slate-50">
                <Calendar size={16} className="text-slate-400 mr-2" />
                <span className="text-sm font-semibold text-slate-800">
                  {formatDate(tugas.targetSelesai)}
                </span>
              </div>
              {tugas.jamTargetSelesai && (
                <div className="h-10 px-3 flex items-center rounded-xl border border-slate-200 bg-slate-50">
                  <Clock size={16} className="text-slate-400 mr-2" />
                  <span className="text-sm font-semibold text-slate-800">
                    {tugas.jamTargetSelesai}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Deskripsi Tugas
            </Label>
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
              <p className="text-sm text-slate-800 leading-relaxed">
                {tugas.deskripsiTugas || "Tidak ada deskripsi"}
              </p>
            </div>
          </div>

          {/* IDs */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <div className="space-y-1">
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                ID Blok Tugas
              </div>
              <div className="text-xs font-semibold text-slate-600">
                {tugas.idBloktugas}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                ID Jadwal
              </div>
              <div className="text-xs font-semibold text-slate-600">
                {tugas.idJadwal}
              </div>
            </div>
          </div>

          {/* Footer Info */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="text-xs text-slate-400">
              <div>Dibuat: {formatDate(tugas.createdAt)}</div>
              <div>Diupdate: {formatDate(tugas.updatedAt)}</div>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="rounded-xl h-10 font-bold text-xs border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            Tutup
          </Button>
          {tugas.linkFile && (
            <Button
              onClick={() => onDownload(tugas.linkFile)}
              className="bg-indigo-600 hover:bg-indigo-700 rounded-xl h-10 font-bold text-xs shadow-sm shadow-indigo-100"
            >
              <Download className="h-4 w-4 mr-2" />
              Download File
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
