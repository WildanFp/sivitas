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
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
  Globe,
  GraduationCap,
  MoreHorizontal,
  Users,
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
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useBeasiswaDetail } from "@/features/beasiswa-reguler/hooks/useBeasiswaReguler";

// Mock Student Data for the table
const MOCK_STUDENTS = [
  { nim: "H1D021001", nama: "Budi Santoso", semester: 5, tanggal: "12 Jan 2024", email: "budi.santoso@mhs.unsoed.ac.id", telepon: "081234567890", dokumen: "Lengkap", status: "Menunggu" },
  { nim: "H1D021002", nama: "Siti Aminah", semester: 3, tanggal: "15 Jan 2024", email: "siti.aminah@mhs.unsoed.ac.id", telepon: "081298765432", dokumen: "Lengkap", status: "Diterima" },
  { nim: "H1D021003", nama: "Andi Wijaya", semester: 7, tanggal: "20 Jan 2024", email: "andi.wijaya@mhs.unsoed.ac.id", telepon: "081345678901", dokumen: "Menunggu", status: "Menunggu" },
  { nim: "H1D021004", nama: "Dewi Lestari", semester: 5, tanggal: "22 Jan 2024", email: "dewi.lestari@mhs.unsoed.ac.id", telepon: "081456789012", dokumen: "Ditolak", status: "Ditolak" },
  { nim: "H1D021005", nama: "Rahmat Hidayat", semester: 3, tanggal: "25 Jan 2024", email: "rahmat.hidayat@mhs.unsoed.ac.id", telepon: "081567890123", dokumen: "Lengkap", status: "Diterima" },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();
}

export default function BeasiswaDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [selectedFiles, setSelectedFiles] = React.useState<File[]>([]);
  const [currentPage, setCurrentPage] = React.useState(1);

  const limit = 5;
  const total = MOCK_STUDENTS.length;
  const totalPage = Math.ceil(total / limit);
  const beasiswaData = MOCK_STUDENTS.slice((currentPage - 1) * limit, currentPage * limit);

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

  const { data: beasiswaDetail, isLoading, isError } = useBeasiswaDetail(id);
  const beasiswa = beasiswaDetail?.data;

  if (isLoading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  if (isError || !beasiswa) {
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

        <Card className="p-6 rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden dark:border-slate-800/60 dark:bg-slate-950/30 space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100">
                  <GraduationCap className="h-8 w-8" />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight mb-2">
                    {beasiswa.namaBeasiswa}
                  </h1>
                  <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
                    <Building2 size={16} />
                    {beasiswa.penyelenggara}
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
                  {beasiswa.status}
                </Badge>
                {/* Category not present in API, hiding for now */}
                {/* <Badge
                  variant="secondary"
                  className="px-3 py-1 bg-slate-100 text-slate-600 border-slate-200 text-xs font-bold uppercase tracking-wider"
                >
                  {beasiswa.category}
                </Badge> */}
                {beasiswa.status === "Aktif" && (
                  <Badge className="px-3 py-1 bg-green-600 hover:bg-green-700 text-xs font-bold uppercase tracking-wider">
                    Program Aktif
                  </Badge>
                )}
              </div>
              {beasiswa.status === "Aktif" && (
                <Dialog>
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
                          {beasiswa.namaBeasiswa}
                        </h4>
                        <p className="text-xs text-slate-500 font-medium">
                          Penyedia: {beasiswa.penyelenggara}
                        </p>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-slate-700 mb-2 block">
                            Dokumen Persyaratan yang Diperlukan:
                          </Label>
                          <ul className="text-xs text-slate-600 list-disc pl-5 space-y-1 mb-4 bg-slate-50 p-3 rounded-md border border-slate-100">
                            {beasiswa.daftarDokumen.map(
                              (doc, index) => (
                                <li key={index}>{doc.namaDokumen}</li>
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

          {/* Registration Period Section */}
          <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden bg-white">
            <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="h-12 w-12 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                  <Calendar className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800">
                    Periode Pendaftaran
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-4 md:gap-12 w-full md:w-auto justify-between md:justify-end bg-white/50 md:bg-transparent p-4 md:p-0 rounded-xl border border-slate-100 md:border-none">
                <div className="text-left">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                    Mulai
                  </p>
                  <p className="text-sm md:text-base font-bold text-slate-700 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 block" />
                    {new Date(beasiswa.mulaiPendaftaran).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>

                <div className="h-8 w-px bg-slate-200" />

                <div className="text-left">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">
                    Berakhir
                  </p>
                  <p className="text-sm md:text-base font-bold text-slate-700 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 block" />
                    {new Date(beasiswa.selesaiPendaftaran).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Requirements */}
          <section className="space-y-6">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-indigo-600" />
              Persyaratan Pendaftaran
            </h2>

            {/* Stats Cards Grid - Styled EXACTLY like ClassCard */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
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
                          width: `${(parseFloat(beasiswa.minIpk) / 4.0) * 100}%`,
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
                          width: `${(parseInt(beasiswa.minSks) / 144) * 100}%`,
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
                      {beasiswa.startSemester}-{beasiswa.akhirSemester}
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
                          width: `${(parseInt(beasiswa.akhirSemester) / 8) * 100}%`,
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

              {/* Kuota Card */}
              <Card className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md">
                <CardContent className="p-5 space-y-5">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-indigo-50 text-indigo-600">
                        <Users size={18} />
                      </div>
                      <h3 className="text-sm font-semibold text-slate-600 truncate">
                        Total Kuota
                      </h3>
                    </div>
                  </div>

                  {/* Metric Section */}
                  <div className="flex items-end gap-3">
                    <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
                      0 / {beasiswa.kuota}
                    </span>
                    <div className="px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5 bg-indigo-50 text-indigo-600">
                      Kuota
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                    Total kuota
                  </p>

                  {/* Footer - Progress Bar */}
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                      <div
                        className="h-full bg-indigo-500 transition-all duration-1000 ease-out"
                        style={{
                          width: `${(0 / parseInt(beasiswa.kuota)) * 100}%`,
                          backgroundImage:
                            "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                        }}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
                      Max {beasiswa.kuota} Kuota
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
                  {beasiswa.daftarDokumen.map((doc, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 hover:border-indigo-100 hover:bg-white hover:shadow-sm transition-all group"
                    >
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="font-medium leading-tight">{doc.namaDokumen}</span>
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
              Daftar Mahasiswa Penerima Beasiswa
            </h2>
            {/* Table Section */}
            <div className="rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow className="hover:bg-transparent border-slate-100">
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">NIM</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">Nama Mahasiswa</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">Semester</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">Tanggal Daftar</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">Email</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">No. Telepon</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">Dokumen</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">Status</TableHead>
                    <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">Tindakan</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {beasiswaData.map((row, index) => (
                    <TableRow key={index} className="hover:bg-slate-50/50 border-slate-50 transition-colors group">
                      <TableCell className="py-4 font-medium text-slate-700">{row.nim}</TableCell>
                      <TableCell className="py-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8 ring-2 ring-slate-100">
                            <AvatarFallback className="bg-linear-to-br from-indigo-500 to-pink-500 text-white font-bold text-[10px]">
                              {getInitials(row.nama)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-semibold text-slate-800 tracking-tight text-sm">
                            {row.nama}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="py-4 text-slate-600 text-sm font-medium">Semester {row.semester}</TableCell>
                      <TableCell className="py-4 text-slate-600 text-sm flex items-center gap-2">
                        {row.tanggal}
                      </TableCell>
                      <TableCell className="py-4 text-slate-600 text-sm">{row.email}</TableCell>
                      <TableCell className="py-4 text-slate-600 text-sm">{row.telepon}</TableCell>
                      <TableCell className="py-4">
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[10px] font-semibold border-slate-200",
                            row.dokumen === "Lengkap"
                              ? "bg-green-50 text-green-700 border-green-200"
                              : row.dokumen === "Menunggu"
                                ? "bg-amber-50 text-amber-700 border-amber-200"
                                : "bg-red-50 text-red-700 border-red-200"
                          )}
                        >
                          {row.dokumen}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-4 text-center">
                        <Badge
                          className={cn(
                            "rounded-md px-3 py-1 text-[10px] font-bold shadow-none hover:bg-opacity-100 pointer-events-none",
                            row.status === "Menunggu"
                              ? "bg-blue-50 text-blue-600 border border-blue-100"
                              : row.status === "Diterima"
                                ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                : "bg-red-50 text-red-600 border border-red-100"
                          )}
                        >
                          {row.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 hover:bg-amber-50 hover:text-amber-600 transition-colors rounded-lg"
                            title="Edit"
                          >
                            <Eye size={16} />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {/* Pagination */}
              <div className="flex items-center justify-between p-4 border-t border-slate-100 bg-slate-50/30">
                <p className="text-sm text-slate-500 font-medium">
                  Menampilkan <span className="font-bold text-slate-700">{(currentPage - 1) * limit + 1}</span> - <span className="font-bold text-slate-700">{Math.min(currentPage * limit, total)}</span> dari <span className="font-bold text-slate-700">{total}</span> data
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
                  >
                    <ChevronLeft size={14} />
                    Sebelumnya
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPage }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        variant={page === currentPage ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                        className={`rounded-lg font-bold text-xs min-w-[36px] ${page === currentPage
                          ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                          : ""
                          }`}
                      >
                        {page}
                      </Button>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((prev) => Math.min(totalPage, prev + 1))}
                    disabled={currentPage === totalPage}
                    className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
                  >
                    Berikutnya
                    <ChevronRight size={14} />
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </Card>
      </div>
    </div>
  );
}
