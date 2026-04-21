"use client";

import { useParams, useRouter } from "next/navigation";
import {
  ChevronLeft,
  User,
  Briefcase,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Loader2,
  Pencil,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useDosenDetail } from "@/features/dosen/hooks/useDosen";
import { Dosen } from "@/features/dosen/types";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";

export default function DosenDetailPage() {
  const params = useParams();
  const router = useRouter();
  const dosenId = params.id ? parseInt(params.id as string, 10) : null;

  const { data, isLoading, isError } = useDosenDetail(dosenId);
  const dosen = data?.data;

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateString?: string | null) => {
    if (!dateString) return "-";
    try {
      return format(new Date(dateString), "d MMMM yyyy", { locale: idLocale });
    } catch {
      return "-";
    }
  };

  const getGenderBadge = (gender: string) => {
    return gender === "l" ? (
      <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200">
        Laki-laki
      </Badge>
    ) : (
      <Badge className="bg-pink-50 text-pink-700 hover:bg-pink-100 border-pink-200">
        Perempuan
      </Badge>
    );
  };

  const getStatusBadge = (status: number) => {
    return status === 1 ? (
      <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-emerald-200">
        Aktif
      </Badge>
    ) : (
      <Badge className="bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200">
        Tidak Aktif
      </Badge>
    );
  };

  const getEmploymentTypeBadge = (typeName: string) => {
    if (typeName === "Pegawai Kontrak") {
      return (
        <Badge
          variant="outline"
          className="text-[10px] font-semibold bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100"
        >
          {typeName}
        </Badge>
      );
    } else if (typeName === "Pegawai Outsourcing") {
      return (
        <Badge
          variant="outline"
          className="text-[10px] font-semibold bg-violet-50 border-violet-200 text-violet-700 hover:bg-violet-100"
        >
          {typeName}
        </Badge>
      );
    } else if (typeName === "Pegawai Tetap") {
      return (
        <Badge
          variant="outline"
          className="text-[10px] font-semibold bg-sky-50 border-sky-200 text-sky-700 hover:bg-sky-100"
        >
          {typeName}
        </Badge>
      );
    } else {
      return (
        <Badge
          variant="outline"
          className="text-[10px] font-semibold bg-slate-50 border-slate-200"
        >
          {typeName || "N/A"}
        </Badge>
      );
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen space-y-4">
        <Loader2 className="h-12 w-12 animate-spin text-indigo-600" />
        <p className="text-slate-500 font-medium">Memuat data dosen...</p>
      </div>
    );
  }

  if (isError || !dosen) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center space-y-4">
        <div className="h-20 w-20 rounded-full bg-red-50 flex items-center justify-center text-red-500">
          <User size={40} />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-slate-900">Data Tidak Ditemukan</h3>
          <p className="text-slate-500 max-w-md">
            Terjadi kesalahan atau data dosen tidak tersedia. Silakan kembali ke daftar dosen.
          </p>
        </div>
        <Button onClick={() => router.push("/dosen")} variant="outline" className="rounded-xl px-8">
          Kembali ke Daftar
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8 space-y-8 animate-in fade-in duration-700">
      {/* Navigation Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.push("/dosen")}
          className="hover:bg-white hover:shadow-md ring-1 ring-slate-200 transition-all rounded-xl"
        >
          <ChevronLeft size={20} className="text-slate-600" />
        </Button>
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">Detail Dosen</h1>
          <p className="text-sm font-medium text-slate-400 mt-1">
            Pratinjau detail informasi lengkap dosen
          </p>
        </div>
        <Button
          onClick={() => router.push("/dosen")}
          className="rounded-xl px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md shadow-indigo-100 transition-all"
        >
          <Pencil size={16} className="mr-2" />
          Edit Data
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Profile Card */}
        <div className="lg:col-span-4 space-y-8">
          <Card className="border-none shadow-xl shadow-slate-200/50 bg-white overflow-hidden rounded-3xl">
            <div className="h-40 bg-linear-to-br from-indigo-600 via-indigo-500 to-purple-600" />
            <CardContent className="relative pt-0 px-6 pb-8">
              <div className="flex flex-col items-center -mt-16 text-center">
                <Avatar className="h-32 w-32 border-8 border-white shadow-xl ring-1 ring-slate-100 mb-4">
                  <AvatarImage src={dosen.foto || undefined} alt={dosen.namaDosen} />
                  <AvatarFallback className="bg-linear-to-br from-indigo-500 to-pink-500 text-white text-3xl font-bold">
                    {getInitials(dosen.namaDosen)}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight">{dosen.namaDosen}</h2>
                  <p className="text-indigo-600 font-bold text-sm uppercase tracking-widest">{dosen.jabatanStruktural}</p>
                  {getEmploymentTypeBadge(dosen.namaJeniskepegawaian || "-")}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Information Cards */}
        <div className="lg:col-span-8 space-y-8">
          {/* Personal Data Card */}
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="p-6 space-y-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-indigo-600" />
                Informasi Pribadi
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-400">NIP</p>
                  <p className="font-bold text-slate-700">{dosen.nip}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-400">NIDN</p>
                  <p className="font-bold text-slate-700">{dosen.nidn || "-"}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-400">NIK (KTP)</p>
                  <p className="font-bold text-slate-700">{dosen.nik}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-400">Jenis Kelamin</p>
                  <div className="font-bold text-slate-700 flex items-center gap-2">
                    {getGenderBadge(dosen.jenisKelamin)}
                    <span className="ml-2">{dosen.jenisKelamin === "L" ? "Laki-laki" : "Perempuan"}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-400">Kelahiran</p>
                    <p className="font-bold text-slate-700">{dosen.tempatLahir}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-400">Tanggal Lahir</p>
                    <p className="font-bold text-slate-700">{formatDate(dosen.tanggalLahir)}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-400">Agama</p>
                    <p className="font-bold text-slate-700">{dosen.namaAgama || "-"}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-400">Kewarganegaraan</p>
                    <p className="font-bold text-slate-700">{dosen.kewarganegaraan}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-400">Status Pernikahan</p>
                  <p className="font-bold text-slate-700">{dosen.namaStatuspernikahan || "-"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Employment Data Card */}
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="p-6 space-y-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-teal-600" />
                Data Kepegawaian
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-400">Jenis Kepegawaian</p>
                  <div className="font-bold text-slate-700">{dosen.namaJeniskepegawaian || "-"}</div>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-400">Jabatan Fungsional</p>
                  <p className="font-bold text-slate-700">{dosen.jabatanFungsional || "-"}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-400">Jabatan Struktural</p>
                  <p className="font-bold text-slate-700">{dosen.jabatanStruktural || "-"}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-400">Lokasi Kantor</p>
                  <p className="font-bold text-slate-700">{dosen.lokasiKantor || "-"}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-400">Tanggal Bergabung</p>
                  <p className="font-bold text-slate-700">{formatDate(dosen.tanggalBergabung)}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-400">Status</p>
                  <div className="font-bold text-slate-700 flex items-center gap-2">
                    {getStatusBadge(dosen.status)}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Card */}
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="p-6 space-y-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-indigo-600" />
                Kontak
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0 group-hover:scale-110 transition-transform">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Email</p>
                    <p className="font-bold text-slate-700">{dosen.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0 group-hover:scale-110 transition-transform">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">No. Telepon</p>
                    <p className="font-bold text-slate-700">{dosen.noTelepon1}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Address Card */}
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="p-6 space-y-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-amber-600" />
                Alamat Domisili
              </h3>
              <div className="p-6 bg-indigo-50/30 rounded-3xl">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-100/50 flex items-center justify-center text-indigo-600 shrink-0">
                    <MapPin size={32} />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xl font-bold text-slate-800">{dosen.domisiliJalan}</p>
                    <p className="text-sm font-medium text-slate-500">RT {dosen.domisiliRt} / RW {dosen.domisiliRw}, {dosen.domisiliDusun}, Kel. {dosen.domisiliKelurahan}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="outline" className="bg-white border-slate-200 text-slate-600 font-bold px-3 py-1 rounded-lg">
                    {dosen.namaKota}
                  </Badge>
                  <Badge variant="outline" className="bg-white border-slate-200 text-slate-600 font-bold px-3 py-1 rounded-lg">
                    {dosen.namaProvinsi}
                  </Badge>
                  <Badge variant="outline" className="bg-white border-slate-200 text-slate-600 font-bold px-3 py-1 rounded-lg">
                    {dosen.domisiliKodepos}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Optional Employment Info Card */}
          {(dosen.noSkCpns || dosen.tanggalSkCpns || dosen.tanggalPengangkatan || dosen.noSkPengangkatan || dosen.lembagaPengangkatan || dosen.pangkat || dosen.golongan) && (
            <Card className="border-none shadow-sm bg-white">
              <CardContent className="p-6 space-y-6">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-violet-600" />
                  Informasi CPNS & Pengangkatan
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-400">No SK CPNS</p>
                    <p className="font-bold text-slate-700">{dosen.noSkCpns || "-"}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-400">Tanggal SK CPNS</p>
                    <p className="font-bold text-slate-700">{formatDate(dosen.tanggalSkCpns)}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-400">Tanggal Pengangkatan</p>
                    <p className="font-bold text-slate-700">{formatDate(dosen.tanggalPengangkatan)}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-400">No SK Pengangkatan</p>
                    <p className="font-bold text-slate-700">{dosen.noSkPengangkatan || "-"}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-400">Lembaga Pengangkatan</p>
                    <p className="font-bold text-slate-700">{dosen.lembagaPengangkatan || "-"}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-400">Pangkat</p>
                    <p className="font-bold text-slate-700">{dosen.pangkat || "-"}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-slate-400">Golongan</p>
                    <p className="font-bold text-slate-700">{dosen.golongan || "-"}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
