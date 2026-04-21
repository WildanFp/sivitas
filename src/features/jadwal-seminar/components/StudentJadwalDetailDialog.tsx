"use client";

import * as React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Calendar, MapPin, User, Clock, BookMarked } from "lucide-react";
import type { JadwalMahasiswa } from "../types/jadwal-mahasiswa";

interface StudentJadwalDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  jadwal: JadwalMahasiswa | null;
}

const getJenisKuliahBadge = (jenisKuliah: string) => {
  const type = jenisKuliah.toLowerCase();
  if (type.includes("praktikum")) {
    return (
      <Badge className="bg-indigo-50 text-indigo-600 border border-indigo-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
        Praktikum
      </Badge>
    );
  }
  if (type.includes("kuliah")) {
    return (
      <Badge className="bg-purple-50 text-purple-600 border border-purple-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
        Kuliah
      </Badge>
    );
  }
  if (type.includes("ujian") || type.includes("ujn")) {
    return (
      <Badge className="bg-red-50 text-red-600 border border-red-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
        Ujian
      </Badge>
    );
  }
  if (type.includes("tugas")) {
    return (
      <Badge className="bg-teal-50 text-teal-600 border border-teal-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
        Tugas
      </Badge>
    );
  }
  return (
    <Badge className="bg-slate-50 text-slate-600 border border-slate-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
      {jenisKuliah}
    </Badge>
  );
};

const formatDateTime = (tanggal: string, jamMulai: string, jamSelesai: string) => {
  const date = new Date(tanggal);
  const dateStr = date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  return `${dateStr}, ${jamMulai} - ${jamSelesai}`;
};

export function StudentJadwalDetailDialog({
  open,
  onOpenChange,
  jadwal,
}: StudentJadwalDetailDialogProps) {
  if (!jadwal) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] rounded-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader className="space-y-1 shrink-0">
          <DialogTitle className="text-lg font-semibold text-slate-800">
            Detail Jadwal
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            Informasi lengkap mengenai jadwal kuliah Anda.
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto py-4">
          <div className="space-y-5">
            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {getJenisKuliahBadge(jadwal.jenisKuliah)}
              <Badge className="bg-green-50 text-green-600 border border-green-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
                {jadwal.kodeBlok}
              </Badge>
              <Badge className="bg-blue-50 text-blue-600 border border-blue-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
                Semester {jadwal.semester}
              </Badge>
            </div>

            {/* Kode Jadwal & Matakuliah */}
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Kode Jadwal
              </Label>
              <div className="h-10 px-3 flex items-center rounded-xl border border-slate-200 bg-slate-50">
                <span className="text-sm font-semibold text-slate-800">
                  {jadwal.kodeJadwal || '-'}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Matakuliah
              </Label>
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
                <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                  {jadwal.namaMatakuliah || '-'}
                </p>
              </div>
            </div>

            {/* Topik Kuliah */}
            {jadwal.topikKuliah && (
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Topik Kuliah
                </Label>
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
                  <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                    {jadwal.topikKuliah}
                  </p>
                </div>
              </div>
            )}

            {/* Jadwal & Ruangan */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Jadwal
                </Label>
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
                  <Calendar size={16} className="text-slate-400 mb-2" />
                  <p className="text-sm font-semibold text-slate-800">
                    {formatDateTime(jadwal.tanggal, jadwal.jamMulai, jadwal.jamSelesai)}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{jadwal.hari}</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Lokasi
                </Label>
                <div className="h-20 px-3 flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50">
                  <MapPin size={16} className="text-slate-400 mb-1" />
                  <span className="text-sm font-semibold text-slate-800">
                    {jadwal.namaLokasi || '-'}
                  </span>
                </div>
              </div>
            </div>

            {/* Dosen */}
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Dosen Pengampu
              </Label>
              <div className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 bg-indigo-50/50">
                <User size={16} className="text-indigo-600" />
                <span className="text-sm font-semibold text-slate-800">
                  {jadwal.namaDosen || '-'}
                </span>
              </div>
            </div>

            {/* Dosen Tambahan */}
            {jadwal.namaDosentamu && (
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Dosen Tamu
                </Label>
                <div className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 bg-purple-50/50">
                  <BookMarked size={16} className="text-purple-600" />
                  <span className="text-sm font-semibold text-slate-800">
                    {jadwal.namaDosentamu}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
