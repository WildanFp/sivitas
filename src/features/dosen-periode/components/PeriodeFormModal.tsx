"use client";

import * as React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { PeriodeFormData } from "../types";

interface PeriodeFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "create" | "edit";
  formData: PeriodeFormData;
  onFormDataChange: (data: PeriodeFormData) => void;
  onSubmit: () => void;
  isPending?: boolean;
}

export function PeriodeFormModal({
  open,
  onOpenChange,
  mode,
  formData,
  onFormDataChange,
  onSubmit,
  isPending = false,
}: PeriodeFormModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] rounded-2xl">
        <DialogHeader className="space-y-1">
          <DialogTitle className="text-lg font-semibold text-slate-800">
            {mode === "create" ? "Tambah Periode Baru" : "Edit Periode"}
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            {mode === "create"
              ? "Isi data periode pengajuan tugas akhir di bawah ini."
              : "Perbarui data periode pengajuan tugas akhir."}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-5 py-4">
          <div className="grid gap-2">
            <Label htmlFor="namaPeriode" className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Nama Periode <span className="text-red-500">*</span>
            </Label>
            <Input
              id="namaPeriode"
              placeholder="Contoh: Genap 2024/2025"
              className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
              value={formData.namaPeriode}
              onChange={(e) =>
                onFormDataChange({ ...formData, namaPeriode: e.target.value })
              }
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="tanggalMulai" className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Tanggal Mulai <span className="text-red-500">*</span>
            </Label>
            <Input
              id="tanggalMulai"
              type="date"
              className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
              value={formData.tanggalMulai}
              onChange={(e) =>
                onFormDataChange({ ...formData, tanggalMulai: e.target.value })
              }
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="tanggalSelesai" className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Tanggal Selesai <span className="text-red-500">*</span>
            </Label>
            <Input
              id="tanggalSelesai"
              type="date"
              className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
              value={formData.tanggalSelesai}
              onChange={(e) =>
                onFormDataChange({ ...formData, tanggalSelesai: e.target.value })
              }
            />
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
            {isPending ? "Menyimpan..." : "Simpan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
