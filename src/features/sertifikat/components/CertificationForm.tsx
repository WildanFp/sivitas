"use client";

import * as React from "react";
import {
  Plus,
  Upload as UploadIcon,
  X,
  Info,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export function CertificationForm() {
  const [dragActive, setDragActive] = React.useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden bg-white">
      <CardHeader className="p-6 border-b border-slate-50">
        <CardTitle className="text-sm font-black text-slate-800 flex items-center gap-2">
          <Plus size={18} className="text-indigo-600" />
          Ajukan Sertifikasi Baru
        </CardTitle>
        <CardDescription className="text-xs font-medium text-slate-400">
          Lengkapi data sertifikasi Anda untuk divalidasi oleh institusi.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label
                htmlFor="cert-name"
                className="text-[11px] font-black text-slate-500 uppercase tracking-widest"
              >
                Nama Sertifikasi
              </Label>
              <Input
                id="cert-name"
                placeholder="misal: ACLS Recertification"
                className="h-11 rounded-xl bg-slate-50 border-none focus-visible:ring-indigo-600/20 font-medium text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="category"
                className="text-[11px] font-black text-slate-500 uppercase tracking-widest"
              >
                Kategori
              </Label>
              <Select>
                <SelectTrigger
                  id="category"
                  className="h-11 rounded-xl bg-slate-50 border-none focus:ring-indigo-600/20 font-medium text-sm"
                >
                  <SelectValue placeholder="Pilih Kategori" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-slate-100 italic">
                  <SelectItem value="medical">Medical / Clinical</SelectItem>
                  <SelectItem value="technical">Technical / IT</SelectItem>
                  <SelectItem value="language">Language</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label
                htmlFor="issuer"
                className="text-[11px] font-black text-slate-500 uppercase tracking-widest"
              >
                Institusi Penerbit
              </Label>
              <Input
                id="issuer"
                placeholder="misal: British Council"
                className="h-11 rounded-xl bg-slate-50 border-none focus-visible:ring-indigo-600/20 font-medium text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="cred-id"
                className="text-[11px] font-black text-slate-500 uppercase tracking-widest"
              >
                Credential ID
              </Label>
              <Input
                id="cred-id"
                placeholder="Nomor Sertifikat"
                className="h-11 rounded-xl bg-slate-50 border-none focus-visible:ring-indigo-600/20 font-medium text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label
                htmlFor="issue-date"
                className="text-[11px] font-black text-slate-500 uppercase tracking-widest"
              >
                Tanggal Terbit
              </Label>
              <div className="relative">
                <Input
                  id="issue-date"
                  type="date"
                  className="h-11 rounded-xl bg-slate-50 border-none focus-visible:ring-indigo-600/20 font-medium text-sm"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="expiry-date"
                className="text-[11px] font-black text-slate-500 uppercase tracking-widest"
              >
                Tanggal Kadaluarsa
              </Label>
              <Input
                id="expiry-date"
                type="date"
                className="h-11 rounded-xl bg-slate-50 border-none focus-visible:ring-indigo-600/20 font-medium text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-[11px] font-black text-slate-500 uppercase tracking-widest">
              Unggah Dokumen (PDF/JPG)
            </Label>
            <div
              className={cn(
                "border-2 border-dashed rounded-2xl p-8 transition-all flex flex-col items-center justify-center gap-3 cursor-pointer",
                dragActive
                  ? "border-indigo-600 bg-indigo-50/50"
                  : "border-slate-100 bg-slate-50 hover:bg-white hover:border-indigo-200",
              )}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
              }}
            >
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-indigo-600">
                <UploadIcon size={24} />
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-slate-700">
                  Tarik atau klik untuk unggah
                </p>
                <p className="text-[10px] font-medium text-slate-400">
                  Ukuran file maksimal 5MB
                </p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100 flex items-start gap-3">
            <Info size={16} className="text-amber-600 shrink-0 mt-0.5" />
            <p className="text-[11px] font-medium text-amber-800 leading-relaxed">
              Pastikan dokumen yang diunggah terlihat jelas dan merupakan
              sertifikat asli. Pemalsuan dokumen dapat berakibat sanksi
              akademis.
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button className="flex-1 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-indigo-100 gap-2">
              AJUKAN VERIFIKASI
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-12 w-12 rounded-xl border-slate-100 text-slate-400"
            >
              <X size={20} />
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
