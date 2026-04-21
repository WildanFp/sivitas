"use client";

import { useParams, useRouter } from "next/navigation";
import {
    ChevronLeft,
    User,
    Briefcase,
    MapPin,
    Phone,
    Mail,
    Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useEmployeeDetail } from "@/features/employee/hooks/useEmployee";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";

export default function EmployeeDetailPage() {
    const params = useParams();
    const router = useRouter();
    const employeeId = params.id ? parseInt(params.id as string, 10) : null;

    const { data, isLoading, isError } = useEmployeeDetail(employeeId);
    const employee = data?.data;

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
                <p className="text-slate-500 font-medium">Memuat data pegawai...</p>
            </div>
        );
    }

    if (isError || !employee) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center space-y-4">
                <div className="h-20 w-20 rounded-full bg-red-50 flex items-center justify-center text-red-500">
                    <User size={40} />
                </div>
                <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-900">Data Tidak Ditemukan</h3>
                    <p className="text-slate-500 max-w-md">
                        Terjadi kesalahan atau data pegawai tidak tersedia. Silakan kembali ke daftar pegawai.
                    </p>
                </div>
                <Button onClick={() => router.push("/employee")} variant="outline" className="rounded-xl px-8">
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
                    onClick={() => router.push("/employee")}
                    className="hover:bg-white hover:shadow-md ring-1 ring-slate-200 transition-all rounded-xl"
                >
                    <ChevronLeft size={20} className="text-slate-600" />
                </Button>
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">Detail Pegawai</h1>
                    <p className="text-sm font-medium text-slate-400">Pratinjau detail informasi lengkap pegawai</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Profile Card */}
                <div className="lg:col-span-4 space-y-6">
                    <Card className="border-none shadow-xl shadow-slate-200/50 bg-white overflow-hidden rounded-3xl">
                        <div className="h-32 bg-linear-to-br from-indigo-600 via-indigo-500 to-purple-600" />
                        <CardContent className="relative pt-0 px-6 pb-8">
                            <div className="flex flex-col items-center -mt-16 text-center">
                                <Avatar className="h-32 w-32 border-8 border-white shadow-xl ring-1 ring-slate-100 mb-4">
                                    <AvatarImage src={employee.foto || undefined} alt={employee.namaPegawai} />
                                    <AvatarFallback className="bg-linear-to-br from-indigo-500 to-pink-500 text-white text-3xl font-bold">
                                        {getInitials(employee.namaPegawai)}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="space-y-1">
                                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">{employee.namaPegawai}</h2>
                                    <p className="text-indigo-600 font-bold text-sm uppercase tracking-widest">{employee.jabatanStruktural}</p>
                                </div>
                                <div className="flex flex-wrap justify-center gap-2 mt-4">
                                    <Badge variant="secondary" className="bg-slate-100 text-slate-600 border-none font-bold px-3 py-1 rounded-lg">
                                        NIP: {employee.noIndukPegawai}
                                    </Badge>
                                    <Badge className={employee.status === 1 ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-50 text-slate-700 border-slate-200"}>
                                        {employee.status === 1 ? "Aktif" : "Tidak Aktif"}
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
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Personal</p>
                                        <p className="font-bold text-slate-700 truncate">{employee.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0 transform group-hover:scale-110 transition-transform">
                                        <Phone size={18} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">No. Telepon</p>
                                        <p className="font-bold text-slate-700">{employee.noTelepon1}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 group">
                                    <div className="w-10 h-10 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 shrink-0 transform group-hover:scale-110 transition-transform">
                                        <Briefcase size={18} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Jenis Pegawai</p>
                                        <p className="font-bold text-slate-700">{employee.namaJenisKepegawaian || "-"}</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column: Information Tabs/Sections */}
                <div className="lg:col-span-8 space-y-8">
                    {/* Information Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Personal Data */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                <div className="w-1 h-1 rounded-full bg-indigo-600" />
                                Informasi Pribadi
                            </h3>
                            <Card className="border-none shadow-sm bg-slate-50/50 rounded-2xl">
                                <CardContent className="p-6 space-y-5">
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">NIK (KTP)</span>
                                        <span className="text-sm font-bold text-slate-700">{employee.nik}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Jenis Kelamin</span>
                                        <span className="text-sm font-bold text-slate-700">{employee.jenisKelamin === "L" ? "Laki-laki" : "Perempuan"}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Kelahiran</span>
                                        <span className="text-sm font-bold text-slate-700">{employee.tempatLahir}, {formatDate(employee.tanggalLahir)}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Agama</span>
                                        <span className="text-sm font-bold text-slate-700">{employee.namaAgama || "-"}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Warga Negara</span>
                                        <span className="text-sm font-bold text-slate-700">{employee.kewarganegaraan}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Status Nikah</span>
                                        <span className="text-sm font-bold text-slate-700">{employee.namaStatusPernikahan || "-"}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Employment Data */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                                <div className="w-1 h-1 rounded-full bg-teal-600" />
                                Data Kepegawaian
                            </h3>
                            <Card className="border-none shadow-sm bg-slate-50/50 rounded-2xl">
                                <CardContent className="p-6 space-y-5">
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Fungsional</span>
                                        <span className="text-sm font-bold text-slate-700">{employee.jabatanFungsional || "-"}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Unit Kerja</span>
                                        <span className="text-sm font-bold text-slate-700">{employee.idUnitKerja || "-"}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Lokasi Kantor</span>
                                        <span className="text-sm font-bold text-slate-700">{employee.lokasiKantor}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Mulai Kerja</span>
                                        <span className="text-sm font-bold text-slate-700">{formatDate(employee.tanggalBergabung)}</span>
                                    </div>
                                    <div className="grid grid-cols-[120px_1fr] items-center gap-4">
                                        <span className="text-sm font-medium text-slate-400">Dibuat Pada</span>
                                        <span className="text-sm font-medium text-slate-400 italic">{formatDate(employee.createdAt)}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Full Width Section: Address */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                            <div className="w-1 h-1 rounded-full bg-amber-600" />
                            Alamat Domisili
                        </h3>
                        <Card className="border-none shadow-sm bg-indigo-50/30 rounded-3xl overflow-hidden">
                            <CardContent className="p-8 flex items-start gap-6">
                                <div className="w-16 h-16 rounded-3xl bg-indigo-100/50 flex items-center justify-center text-indigo-600 shrink-0 shadow-inner">
                                    <MapPin size={32} />
                                </div>
                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <p className="text-xl font-bold text-slate-800">{employee.domisiliJalan}</p>
                                        <p className="text-sm font-medium text-slate-500">
                                            RT {employee.domisiliRt} / RW {employee.domisiliRw}, {employee.domisiliDusun}, Kel. {employee.domisiliKelurahan}
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap gap-3">
                                        <Badge variant="outline" className="bg-white border-slate-200 text-slate-600 font-bold px-3 py-1 rounded-lg">
                                            {employee.namaKota}
                                        </Badge>
                                        <Badge variant="outline" className="bg-white border-slate-200 text-slate-600 font-bold px-3 py-1 rounded-lg">
                                            {employee.namaProvinsi}
                                        </Badge>
                                        <Badge variant="outline" className="bg-white border-slate-200 text-slate-600 font-bold px-3 py-1 rounded-lg">
                                            {employee.domisiliKodepos}
                                        </Badge>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
