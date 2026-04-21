"use client";

import {
  FlaskConical,
  Calendar,
  Clock,
  MapPin,
  X,
  Info,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { PraktikumDosen } from "../types";

interface PraktikumDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  praktikum: PraktikumDosen | null;
}

export function PraktikumDetailModal({
  open,
  onOpenChange,
  praktikum,
}: PraktikumDetailModalProps) {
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
    const [hours, minutes] = timeString.split(":");
    return `${hours}:${minutes}`;
  };

  if (!praktikum) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader className="p-6 pb-0 border-b border-slate-100">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-indigo-50 shadow-inner">
                <FlaskConical size={20} className="text-indigo-600" />
              </div>
              <DialogTitle className="text-lg font-semibold text-slate-800 tracking-tight">
                Detail Jadwal Praktikum
              </DialogTitle>
            </div>
          </div>
          <DialogDescription className="text-sm text-slate-400 mt-1">
            Informasi lengkap jadwal praktikum
          </DialogDescription>
        </DialogHeader>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Topik */}
            <div className="p-4 bg-slate-50 rounded-xl space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Topik
              </Label>
              <div className="flex items-center gap-2">
                <Info size={14} className="text-indigo-600" />
                <span className="font-semibold text-slate-800 text-sm">
                  {praktikum.topik}
                </span>
              </div>
            </div>

            {/* Kode Jadwal */}
            <div className="p-4 bg-slate-50 rounded-xl space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Kode Jadwal
              </Label>
              <Badge
                variant="secondary"
                className="font-semibold text-sm px-2"
              >
                {praktikum.kodeJadwal}
              </Badge>
            </div>

            {/* Kelompok PBL */}
            <div className="p-4 bg-slate-50 rounded-xl space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Kelompok PBL
              </Label>
              <Badge
                variant="outline"
                className="font-semibold text-sm px-2"
              >
                Kelompok {praktikum.kelompokPbl}
              </Badge>
            </div>

            {/* Tanggal */}
            <div className="p-4 bg-slate-50 rounded-xl space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Tanggal
              </Label>
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-indigo-600" />
                <span className="font-semibold text-slate-800 text-sm">
                  {formatDate(praktikum.tanggal)}
                </span>
              </div>
            </div>

            {/* Jam */}
            <div className="p-4 bg-slate-50 rounded-xl space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Waktu
              </Label>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-indigo-600" />
                <span className="font-semibold text-slate-800 text-sm">
                  {formatTime(praktikum.jamMulai)} - {formatTime(praktikum.jamSelesai)}
                </span>
              </div>
            </div>

            {/* Lokasi */}
            <div className="p-4 bg-slate-50 rounded-xl space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Lokasi
              </Label>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-indigo-600" />
                <span className="font-semibold text-slate-800 text-sm">
                  {praktikum.lokasi}
                </span>
              </div>
            </div>
          </div>

          {/* Info Note */}
          <div className="p-4 bg-indigo-50 rounded-xl">
            <div className="flex items-start gap-2">
              <Info size={16} className="text-indigo-600 shrink-0" />
              <p className="text-sm font-medium text-slate-600 leading-relaxed">
                Data jadwal praktikum ditampilkan sesuai dengan jadwal terbaru. Untuk informasi
                lebih lanjut tentang kehadiran mahasiswa, silakan hubungi administrator atau cek
                menu praktikum.
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
