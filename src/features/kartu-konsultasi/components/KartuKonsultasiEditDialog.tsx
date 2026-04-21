"use client";

import * as React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { GraduationCap, FileText, Calendar, Lightbulb } from "lucide-react";
import { KartuKonsultasi, KartuKonsultasiEditFormData } from "../types";

interface KartuKonsultasiEditDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  kartu: KartuKonsultasi | null;
  formData: KartuKonsultasiEditFormData;
  onFormDataChange: (data: KartuKonsultasiEditFormData) => void;
  onSubmit: () => void;
  isPending?: boolean;
}

export function KartuKonsultasiEditDialog({
  open,
  onOpenChange,
  kartu,
  formData,
  onFormDataChange,
  onSubmit,
  isPending = false,
}: KartuKonsultasiEditDialogProps) {
  if (!kartu) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] rounded-2xl">
        <DialogHeader className="space-y-1">
          <DialogTitle className="text-lg font-semibold text-slate-800">
            Edit Kartu Bimbingan
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            Perbarui informasi kartu konsultasi bimbingan tugas akhir.
          </DialogDescription>
        </DialogHeader>

        {/* Info Section */}
        <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 space-y-2">
          <div className="flex items-center gap-2">
            <GraduationCap size={16} className="text-indigo-500" />
            <span className="text-sm font-semibold text-slate-800">
              {kartu.namaMahasiswa || '-'}
            </span>
            <span className="text-xs text-slate-400">({kartu.nim || '-'})</span>
          </div>
          <div className="flex items-start gap-2">
            <FileText size={16} className="text-slate-400 mt-0.5" />
            <span className="text-sm text-slate-600 leading-relaxed">
              {kartu.judul || '-'}
            </span>
          </div>
        </div>

        <div className="grid gap-5 py-4">
          <div className="grid gap-2">
            <Label htmlFor="tanggal" className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Tanggal Bimbingan <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input
                id="tanggal"
                type="date"
                className="pl-10 h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                value={formData.tanggal}
                onChange={(e) =>
                  onFormDataChange({ ...formData, tanggal: e.target.value })
                }
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="materi" className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Materi Bimbingan <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Lightbulb size={16} className="absolute left-3 top-3 text-slate-400" />
              <Input
                id="materi"
                placeholder="Masukkan materi bimbingan..."
                className="pl-10 min-h-[80px] py-3 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                value={formData.materi}
                onChange={(e) =>
                  onFormDataChange({ ...formData, materi: e.target.value })
                }
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="saran" className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Saran / Tindak Lanjut
            </Label>
            <div className="relative">
              <Lightbulb size={16} className="absolute left-3 top-3 text-slate-400" />
              <Input
                id="saran"
                placeholder="Masukkan saran atau tindak lanjut..."
                className="pl-10 min-h-[80px] py-3 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                value={formData.saran}
                onChange={(e) =>
                  onFormDataChange({ ...formData, saran: e.target.value })
                }
              />
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="rounded-xl h-10 font-bold text-xs border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            Batal
          </Button>
          <Button
            onClick={onSubmit}
            disabled={isPending}
            className="rounded-xl h-10 font-bold text-xs bg-indigo-600 hover:bg-indigo-700 shadow-sm shadow-indigo-100"
          >
            {isPending ? "Menyimpan..." : "Simpan Perubahan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
