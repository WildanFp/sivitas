"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle,
  FileText,
  Globe,
  GraduationCap,
  MoreHorizontal,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MOCK_DATA } from "@/features/beasiswa/services/beasiswaService";
import { cn } from "@/lib/utils";

export default function BeasiswaDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [selectedFiles, setSelectedFiles] = React.useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setSelectedFiles((prev) => [...prev, ...newFiles]);
      // Reset input value to allow selecting more files
      e.target.value = "";
    }
  };

  const removeFile = (indexToRemove: number) => {
    setSelectedFiles((prev) =>
      prev.filter((_, index) => index !== indexToRemove),
    );
  };

  const beasiswa = MOCK_DATA.find((b) => b.id === id);

  if (!beasiswa) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          Beasiswa Tidak Ditemukan
        </h1>
        <p className="text-slate-500 mb-6">
          Maaf, data beasiswa yang Anda cari tidak ditemukan atau telah dihapus.
        </p>
        <Button onClick={() => router.back()} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali
        </Button>
      </div>
    );
  }

  const statusColor =
    beasiswa.status === "Open"
      ? "text-green-600 bg-green-50 border-green-100"
      : beasiswa.status === "Closed"
        ? "text-red-600 bg-red-50 border-red-100"
        : "text-amber-600 bg-amber-50 border-amber-100";

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out space-y-6">
        <Button
          variant="ghost"
          onClick={() => router.back()}
          className="text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 -ml-2 w-fit"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali ke Daftar Beasiswa
        </Button>

        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100">
                  <GraduationCap className="h-8 w-8" />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight mb-2">
                    {beasiswa.title}
                  </h1>
                  <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
                    <Building2 size={16} />
                    {beasiswa.provider}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                <Badge
                  className={cn(
                    "px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider",
                    statusColor,
                  )}
                  variant="outline"
                >
                  {beasiswa.status === "Open"
                    ? "Pendaftaran Dibuka"
                    : beasiswa.status === "Closed"
                      ? "Pendaftaran Ditutup"
                      : "Segera Hadir"}
                </Badge>
                <Badge
                  variant="secondary"
                  className="px-3 py-1 bg-slate-100 text-slate-600 border-slate-200 text-xs font-bold uppercase tracking-wider"
                >
                  {beasiswa.category}
                </Badge>
                {beasiswa.isActive && (
                  <Badge className="px-3 py-1 bg-green-600 hover:bg-green-700 text-xs font-bold uppercase tracking-wider">
                    Program Aktif
                  </Badge>
                )}
              </div>
              {beasiswa.isActive && (
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      size="sm"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold flex items-center gap-2 h-9 px-4 text-xs shadow-sm shadow-indigo-100"
                    >
                      <FileText className="h-3 w-3" />
                      Daftar Sekarang
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Formulir Pendaftaran Beasiswa</DialogTitle>
                      <DialogDescription>
                        Silakan unggah dokumen persyaratan di bawah ini untuk
                        melanjutkan proses pendaftaran.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-6 py-4">
                      <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                        <h4 className="font-semibold text-sm mb-1 text-slate-800">
                          {beasiswa.title}
                        </h4>
                        <p className="text-xs text-slate-500 font-medium">
                          Penyedia: {beasiswa.provider}
                        </p>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-slate-700 mb-2 block">
                            Dokumen Persyaratan yang Diperlukan:
                          </Label>
                          <ul className="text-xs text-slate-600 list-disc pl-5 space-y-1 mb-4 bg-slate-50 p-3 rounded-md border border-slate-100">
                            {beasiswa.registrationRequirement.map(
                              (req, index) => (
                                <li key={index}>{req}</li>
                              ),
                            )}
                          </ul>
                          <div className="grid gap-2">
                            <Label
                              htmlFor="documents"
                              className="text-sm font-medium text-slate-700"
                            >
                              Upload Semua Berkas{" "}
                              <span className="text-red-500">*</span>
                            </Label>
                            <Input
                              id="documents"
                              type="file"
                              multiple
                              className="cursor-pointer file:text-indigo-600 file:font-semibold text-slate-500"
                              onChange={handleFileChange}
                            />
                            <p className="text-[11px] text-slate-400">
                              Gunakan tombol di atas untuk memilih file. Anda
                              dapat menambahkan beberapa file sekaligus atau
                              satu per satu.
                            </p>

                            {selectedFiles.length > 0 && (
                              <div className="space-y-2 mt-2">
                                <p className="text-xs font-semibold text-slate-700">
                                  File Terpilih ({selectedFiles.length}):
                                </p>
                                <div className="space-y-2 max-h-[150px] overflow-y-auto pr-1">
                                  {selectedFiles.map((file, index) => (
                                    <div
                                      key={index}
                                      className="flex items-center justify-between p-2 bg-slate-50 border border-slate-100 rounded-md text-xs group hover:bg-slate-100 transition-colors"
                                    >
                                      <div className="flex items-center gap-2 overflow-hidden">
                                        <FileText className="h-4 w-4 text-indigo-500 shrink-0" />
                                        <div className="flex flex-col min-w-0">
                                          <span className="font-medium text-slate-700 truncate">
                                            {file.name}
                                          </span>
                                          <span className="text-[10px] text-slate-400">
                                            {(file.size / 1024).toFixed(1)} KB
                                          </span>
                                        </div>
                                      </div>
                                      <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="h-6 w-6 text-slate-400 hover:text-red-500 hover:bg-red-50"
                                        onClick={() => removeFile(index)}
                                      >
                                        <X className="h-3 w-3" />
                                      </Button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    <DialogFooter className="gap-2 sm:gap-0">
                      <DialogClose asChild>
                        <Button type="button" variant="outline">
                          Batal
                        </Button>
                      </DialogClose>
                      <Button
                        type="submit"
                        className="bg-indigo-600 hover:bg-indigo-700"
                      >
                        Kirim Berkas
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </div>

          <Separator />

          {/* Description */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Building2 className="h-5 w-5 text-indigo-600" />
              Tentang Beasiswa
            </h2>
            <p className="text-slate-600 leading-relaxed text-justify">
              {beasiswa.description}
            </p>
          </section>

          {/* Requirements */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-indigo-600" />
              Persyaratan Pendaftaran
            </h2>

            {/* Stats Cards Grid - Styled EXACTLY like ClassCard */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Min IPK Card */}
              <Card className="rounded-2xl border-slate-100 shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white">
                <CardContent className="p-5 space-y-5">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-indigo-50 text-indigo-600">
                        <Award size={18} />
                      </div>
                      <h3 className="text-sm font-semibold text-slate-600 truncate">
                        Min. IPK
                      </h3>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-slate-300 hover:text-slate-600 transition-colors shrink-0"
                    >
                      <MoreHorizontal size={18} />
                    </Button>
                  </div>

                  {/* Metric Section */}
                  <div className="flex items-end gap-3">
                    <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
                      {beasiswa.minIpk}
                    </span>
                    <div className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5">
                      <span className="text-[8px] font-bold">↑</span>
                      WAJIB
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                    Standar minimal Indeks Prestasi Kumulatif yang harus
                    dimiliki.
                  </p>

                  {/* Footer - Progress Bar */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                      <div
                        className="h-full bg-indigo-500 transition-all duration-1000 ease-out"
                        style={{
                          width: `${(beasiswa.minIpk / 4.0) * 100}%`,
                          backgroundImage:
                            "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                        }}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
                      Scale 4.0
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Min SKS Card */}
              <Card className="rounded-2xl border-slate-100 shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white">
                <CardContent className="p-5 space-y-5">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-teal-50 text-teal-600">
                        <BookOpen size={18} />
                      </div>
                      <h3 className="text-sm font-semibold text-slate-600 truncate">
                        Min. SKS
                      </h3>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-slate-300 hover:text-slate-600 transition-colors shrink-0"
                    >
                      <MoreHorizontal size={18} />
                    </Button>
                  </div>

                  {/* Metric Section */}
                  <div className="flex items-end gap-3">
                    <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
                      {beasiswa.minSks}
                    </span>
                    <div className="px-2 py-1 bg-teal-50 text-teal-600 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5">
                      <span className="text-[8px] font-bold">↑</span>
                      TOTAL
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                    Jumlah Satuan Kredit Semester yang telah diselesaikan.
                  </p>

                  {/* Footer - Progress Bar */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                      <div
                        className="h-full bg-teal-500 transition-all duration-1000 ease-out"
                        style={{
                          width: `${(beasiswa.minSks / 144) * 100}%`,
                          backgroundImage:
                            "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                        }}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
                      Target 144
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Semester Card */}
              <Card className="rounded-2xl border-slate-100 shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white">
                <CardContent className="p-5 space-y-5">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-amber-50 text-amber-600">
                        <Calendar size={18} />
                      </div>
                      <h3 className="text-sm font-semibold text-slate-600 truncate">
                        Semester
                      </h3>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-slate-300 hover:text-slate-600 transition-colors shrink-0"
                    >
                      <MoreHorizontal size={18} />
                    </Button>
                  </div>

                  {/* Metric Section */}
                  <div className="flex items-end gap-3">
                    <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
                      {beasiswa.semesterStart}-{beasiswa.semesterEnd}
                    </span>
                    <div className="px-2 py-1 bg-amber-50 text-amber-600 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5">
                      <span className="text-[8px] font-bold">●</span>
                      AKTIF
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                    Periode semester mahasiswa yang memenuhi syarat pendaftaran.
                  </p>

                  {/* Footer - Progress Bar */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                      <div
                        className="h-full bg-amber-500 transition-all duration-1000 ease-out"
                        style={{
                          width: `${(beasiswa.semesterEnd / 8) * 100}%`,
                          backgroundImage:
                            "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                        }}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
                      Max 8 Sem
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Documents Card */}
            <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden bg-white">
              <div className="p-6">
                <h3 className="font-bold text-slate-800 mb-4 text-sm flex items-center gap-2 uppercase tracking-wide">
                  <FileText className="h-4 w-4 text-indigo-500" />
                  Dokumen Diperlukan
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {beasiswa.registrationRequirement.map((req, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 hover:border-indigo-100 hover:bg-white hover:shadow-sm transition-all group"
                    >
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="font-medium leading-tight">{req}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </section>

          {/* Syllabus Info Placeholder */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Globe className="h-5 w-5 text-indigo-600" />
              Information Silabus Beasiswa
            </h2>
            <Card className="p-6 border-slate-200">
              <p className="text-slate-600 leading-relaxed">
                Informasi detail mengenai silabus dan kurikulum program beasiswa
                ini akan tersedia setelah Anda lulus tahap seleksi administrasi.
                Silakan persiapkan diri Anda sebaik mungkin untuk mengikuti
                tahapan seleksi selanjutnya.
              </p>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
