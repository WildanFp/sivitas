"use client";

import * as React from "react";
import { useState } from "react";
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, RotateCw } from "lucide-react";
import type { CreatePengajuanBody } from "../types";

interface CreatePengajuanDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: CreatePengajuanBody) => void;
  isPending: boolean;
}

const INITIAL_FORM: CreatePengajuanBody = {
  idPeriodeTugasAkhir: 0,
  judul: "",
  konsentrasi: "",
  jenisPenelitian: "",
  jenisSeminar: "usulan",
  ipk: "",
  sks: 0,
  idPembimbing1: 0,
  idPembimbing2: undefined,
};

export function CreatePengajuanDialog({
  open,
  onOpenChange,
  onSubmit,
  isPending,
}: CreatePengajuanDialogProps) {
  const [form, setForm] = useState<CreatePengajuanBody>({ ...INITIAL_FORM });

  const handleChange = (field: keyof CreatePengajuanBody, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      setForm({ ...INITIAL_FORM });
    }
    onOpenChange(isOpen);
  };

  const isFormValid =
    form.judul.trim() !== "" &&
    form.idPeriodeTugasAkhir > 0 &&
    form.idPembimbing1 > 0;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader className="space-y-1 pb-2">
          <DialogTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center shadow-inner">
              <Plus size={16} className="text-white" />
            </div>
            Ajukan Judul Baru
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            Isi formulir berikut untuk mengajukan judul tugas akhir baru.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-5 py-4">
            {/* Judul */}
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Judul Tugas Akhir <span className="text-red-500">*</span>
              </Label>
              <Textarea
                placeholder="Masukkan judul tugas akhir yang diajukan"
                className="min-h-[80px] rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500 resize-none"
                value={form.judul}
                onChange={(e) => handleChange("judul", e.target.value)}
                required
              />
            </div>

            {/* Konsentrasi & Jenis Penelitian */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Konsentrasi
                </Label>
                <Input
                  placeholder="Contoh: Sistem Informasi"
                  className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                  value={form.konsentrasi || ""}
                  onChange={(e) => handleChange("konsentrasi", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Jenis Penelitian
                </Label>
                <Select
                  value={form.jenisPenelitian || ""}
                  onValueChange={(value) => handleChange("jenisPenelitian", value)}
                >
                  <SelectTrigger className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500">
                    <SelectValue placeholder="Pilih Jenis Penelitian" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Terapan">Terapan</SelectItem>
                    <SelectItem value="Dasar">Dasar</SelectItem>
                    <SelectItem value="Pengembangan">Pengembangan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Jenis Seminar & Periode */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Jenis Seminar
                </Label>
                <Select
                  value={form.jenisSeminar || "usulan"}
                  onValueChange={(value) =>
                    handleChange("jenisSeminar", value)
                  }
                >
                  <SelectTrigger className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500">
                    <SelectValue placeholder="Pilih Jenis Seminar" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usulan">Seminar Usulan</SelectItem>
                    <SelectItem value="hasil">Seminar Hasil</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  ID Periode Tugas Akhir <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="number"
                  placeholder="ID Periode"
                  className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                  value={form.idPeriodeTugasAkhir || ""}
                  onChange={(e) =>
                    handleChange("idPeriodeTugasAkhir", parseInt(e.target.value) || 0)
                  }
                  required
                />
              </div>
            </div>

            {/* IPK & SKS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  IPK
                </Label>
                <Input
                  type="text"
                  placeholder="Contoh: 3.45"
                  className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                  value={form.ipk || ""}
                  onChange={(e) => handleChange("ipk", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  SKS
                </Label>
                <Input
                  type="number"
                  placeholder="Contoh: 144"
                  className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                  value={form.sks || ""}
                  onChange={(e) =>
                    handleChange("sks", parseInt(e.target.value) || 0)
                  }
                />
              </div>
            </div>

            {/* Pembimbing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  ID Pembimbing 1 <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="number"
                  placeholder="ID Pembimbing 1"
                  className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                  value={form.idPembimbing1 || ""}
                  onChange={(e) =>
                    handleChange("idPembimbing1", parseInt(e.target.value) || 0)
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                  ID Pembimbing 2
                </Label>
                <Input
                  type="number"
                  placeholder="ID Pembimbing 2 (opsional)"
                  className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                  value={form.idPembimbing2 || ""}
                  onChange={(e) =>
                    handleChange(
                      "idPembimbing2",
                      parseInt(e.target.value) || 0
                    )
                  }
                />
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              className="rounded-xl h-10 font-bold text-xs border-slate-200 text-slate-600 hover:bg-slate-50"
              disabled={isPending}
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={isPending || !isFormValid}
              className="rounded-xl h-10 font-bold text-xs bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-100 transition-all gap-2"
            >
              {isPending ? (
                <>
                  <RotateCw className="h-4 w-4 animate-spin" />
                  Mengirim...
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Ajukan Judul
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
