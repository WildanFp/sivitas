"use client";

import { useParams, useRouter } from "next/navigation";
import {
    ChevronLeft,
    User,
    GraduationCap,
    MapPin,
    Phone,
    Mail,
    Loader2,
    Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useMahasiswaDetail } from "@/features/mahasiswa/hooks/useMahasiswa";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";

export default function MahasiswaDetailPage() {
    const params = useParams();
    const router = useRouter();
    const mahasiswaId = params.id ? parseInt(params.id as string, 10) : null;

    const { data, isLoading, isError } = useMahasiswaDetail(mahasiswaId);
    const mahasiswa = data?.data;

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return "-";
        try {
            return format(new Date(dateString), "d MMMM yyyy", { locale: idLocale });
        } catch {
            return "-";
        }
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen space-y-4">
                <Loader2 className="h-12 w-12 animate-spin text-indigo-600" />
                <p className="text-slate-500 font-medium">Memuat data mahasiswa...</p>
            </div>
        );
    }

    if (isError || !mahasiswa) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center space-y-4">
                <div className="h-20 w-20 rounded-full bg-red-50 flex items-center justify-center text-red-500">
                    <User size={40} />
                </div>
                <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-900">Data Tidak Ditemukan</h3>
                    <p className="text-slate-500 max-w-md">
                        Terjadi kesalahan atau data mahasiswa tidak tersedia. Silakan kembali ke daftar mahasiswa.
                    </p>
                </div>
                <Button onClick={() => router.push("/mahasiswa")} variant="outline" className="rounded-xl px-8">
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
                    onClick={() => router.push("/mahasiswa")}
                    className="hover:bg-white hover:shadow-md ring-1 ring-slate-200 transition-all rounded-xl"
                >
                    <ChevronLeft size={20} className="text-slate-600" />
                </Button>
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">Detail Mahasiswa</h1>
                    <p className="text-sm font-medium text-slate-400">Status akademik dan informasi lengkap mahasiswa</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Profile Card */}
                <div className="lg:col-span-4 space-y-6">
                    <Card className="border-none shadow-xl shadow-slate-200/50 bg-white overflow-hidden rounded-3xl">
                        <div className="h-32 bg-linear-to-br from-indigo-600 via-indigo-500 to-emerald-600" />
                        <CardContent className="relative pt-0 px-6 pb-8">
                            <div className="flex flex-col items-center -mt-16 text-center">
                                <Avatar className="h-32 w-32 border-8 border-white shadow-xl ring-1 ring-slate-100 mb-4">
                                    <AvatarImage src={mahasiswa.foto || undefined} alt={mahasiswa.namaMahasiswa} />
                                    <AvatarFallback className="bg-linear-to-br from-indigo-500 to-emerald-500 text-white text-3xl font-bold">
                                        {getInitials(mahasiswa.namaMahasiswa)}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="space-y-1">
                                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">{mahasiswa.namaMahasiswa}</h2>
                                    <p className="text-indigo-600 font-bold text-sm uppercase tracking-widest">Angkatan {mahasiswa.periodePenerimaan}</p>
                                </div>
                                <div className="flex flex-wrap justify-center gap-2 mt-4">
                                    <Badge variant="secondary" className="bg-slate-100 text-slate-600 border-none font-bold px-3 py-1 rounded-lg">
                                        NIM: {mahasiswa.noIndukmahasiswa}
                                    </Badge>
                                    <Badge className={mahasiswa.status === 1 ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-50 text-slate-700 border-slate-200"}>
                                        {mahasiswa.status === 1 ? "Aktif" : "Tidak Aktif"}
                                    </Badge>
                                </div>
                            </div>

                            <Separator className="my-8 bg-slate-100" />

                            <div className="space-y-6">
                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0 transform group-hover:scale-110 transition-transform">
                                        <Mail size={18} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Kampus</p>
                                        <p className="font-bold text-slate-700 truncate">{mahasiswa.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0 transform group-hover:scale-110 transition-transform">
                                        <Phone size={18} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kontak Person</p>
                                        <p className="font-bold text-slate-700">{mahasiswa.noTelepon1}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 shrink-0 transform group-hover:scale-110 transition-transform">
                                        <GraduationCap size={18} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Jalur Masuk</p>
                                        <p className="font-bold text-slate-700">{mahasiswa.namaJalurpenerimaan || "-"}</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Stats/Badges Card */}
                    <Card className="border-none shadow-md bg-white rounded-3xl p-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Semester</p>
                                <p className="text-xl font-black text-indigo-600">{mahasiswa.semester || "-"}</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">IPK Terakhir</p>
                                <p className="text-xl font-black text-emerald-600">3.85</p>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Right Column: Information Sections */}
                <div className="lg:col-span-8 space-y-8">
                    {/* Information Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Personal Data */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                <div className="w-1 h-1 rounded-full bg-indigo-600" />
                                Data Pribadi
                            </h3>
                            <Card className="border-none shadow-sm bg-slate-50/50 rounded-2xl">
                                <CardContent className="p-6 space-y-5">
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">NIK (KTP)</span>
                                        <span className="text-sm font-bold text-slate-700">{mahasiswa.nik}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">NISN</span>
                                        <span className="text-sm font-bold text-slate-700">{mahasiswa.noInduksiswanasional || "-"}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Kelamin</span>
                                        <span className="text-sm font-bold text-slate-700">{mahasiswa.jenisKelamin === "L" || mahasiswa.jenisKelamin === "l" ? "Laki-laki" : "Perempuan"}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Kelahiran</span>
                                        <span className="text-sm font-bold text-slate-700">{mahasiswa.tempatLahir}, {formatDate(mahasiswa.tanggalLahir)}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Agama</span>
                                        <span className="text-sm font-bold text-slate-700">{mahasiswa.namaAgama || "-"}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Warga Negara</span>
                                        <span className="text-sm font-bold text-slate-700">{mahasiswa.kewarganegaraan}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Academic Data */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                <div className="w-1 h-1 rounded-full bg-emerald-600" />
                                Informasi Akademik
                            </h3>
                            <Card className="border-none shadow-sm bg-slate-50/50 rounded-2xl">
                                <CardContent className="p-6 space-y-5">
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Dosen PA</span>
                                        <span className="text-sm font-bold text-slate-700">{mahasiswa.namaDosenpa || "-"}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">No. Registrasi</span>
                                        <span className="text-sm font-bold text-slate-700">{mahasiswa.noRegistrasipenerimaan}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Thn Akademik</span>
                                        <span className="text-sm font-bold text-slate-700">{mahasiswa.tahunAkademik || "-"}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">KPS</span>
                                        <Badge variant="outline" className={mahasiswa.penerimaKps === 1 ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-slate-50 text-slate-500 border-slate-200"}>
                                            {mahasiswa.penerimaKps === 1 ? "Penerima KPS" : "Bukan Penerima KPS"}
                                        </Badge>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Keb. Khusus</span>
                                        <span className="text-sm font-bold text-slate-700">{mahasiswa.kebutuhanKhusus || "-"}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Address Section */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-amber-600" />
                            Alamat & Domisili
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card className="border-none shadow-sm bg-white rounded-3xl p-6 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <MapPin size={64} />
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600 mb-1">Alamat KTP</p>
                                        <p className="font-bold text-slate-800 leading-relaxed">
                                            {mahasiswa.ktpJalan}, RT {mahasiswa.ktpRt}/RW {mahasiswa.ktpRw}, {mahasiswa.ktpDusun}, Kel. {mahasiswa.ktpKelurahan}
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        <Badge variant="outline" className="text-[10px] font-bold">{mahasiswa.namaKtpKota || mahasiswa.ktpKota}</Badge>
                                        <Badge variant="outline" className="text-[10px] font-bold">{mahasiswa.namaKtpProvinsi || mahasiswa.ktpProvinsi}</Badge>
                                    </div>
                                </div>
                            </Card>

                            <Card className="border-none shadow-sm bg-white rounded-3xl p-6 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <Globe size={64} />
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-teal-600 mb-1">Alamat Domisili</p>
                                        <p className="font-bold text-slate-800 leading-relaxed">
                                            {mahasiswa.domisiliJalan}, RT {mahasiswa.domisiliRt}/RW {mahasiswa.domisiliRw}, Kel. {mahasiswa.domisiliKelurahan}, Kec. {mahasiswa.domisiliKecamatan}
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        <Badge variant="outline" className="text-[10px] font-bold">{mahasiswa.namaDomisiliKota || mahasiswa.domisiliKota}</Badge>
                                        <Badge variant="outline" className="text-[10px] font-bold">{mahasiswa.namaDomisiliProvinsi || mahasiswa.domisiliProvinsi}</Badge>
                                        <Badge variant="outline" className="text-[10px] font-bold">{mahasiswa.domisiliKodepos}</Badge>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
