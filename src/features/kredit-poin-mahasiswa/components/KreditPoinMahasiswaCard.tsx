import Link from "next/link";
import * as React from "react";
import {
    CheckCircle,
    Clock,
    MapPin,
    Calendar,
    User,
    FileText,
    Award,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { KreditPoinMahasiswa } from "../types";

export type KreditPoinMahasiswaCardProps = KreditPoinMahasiswa;

const statusConfig: Record<
    string,
    {
        color: string;
        bgColor: string;
        borderColor: string;
        icon: any;
        label: string;
    }
> = {
    Menunggu: {
        color: "text-amber-600",
        bgColor: "bg-amber-50",
        borderColor: "border-amber-100",
        icon: Clock,
        label: "Menunggu Persetujuan",
    },
    Disetujui: {
        color: "text-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-100",
        icon: CheckCircle,
        label: "Disetujui",
    },
    Ditolak: {
        color: "text-red-600",
        bgColor: "bg-red-50",
        borderColor: "border-red-100",
        icon: CheckCircle,
        label: "Ditolak",
    },
};

export function KreditPoinMahasiswaCard({
    id,
    namaKegiatan,
    lokasiKegiatan,
    tanggalMulai,
    tanggalBerakhir,
    deskripsiKegiatan,
    dataMahasiswa,
    status,
    idNamaBidangCp,
    tahunAkademik,
}: KreditPoinMahasiswaCardProps) {
    // Safe access to status config with fallback
    const config = statusConfig[status] || statusConfig["Menunggu"];
    const StatusIcon = config.icon;

    // Parse dataMahasiswa if it's a JSON string
    let parsedMahasiswa: { nama: string; nim: string; email: string } | null = null;
    if (typeof dataMahasiswa === "string") {
        try {
            parsedMahasiswa = JSON.parse(dataMahasiswa);
        } catch (e) {
            console.error("Failed to parse dataMahasiswa:", e);
        }
    } else if (typeof dataMahasiswa === "object") {
        parsedMahasiswa = dataMahasiswa;
    }

    // Format dates
    const formatDate = (dateString: string) => {
        if (!dateString) return "-";
        return new Date(dateString).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <Link
            href={`/layanan/kredit-poin-mahasiswa/${id}`}
            className="block h-full"
        >
            <Card
                className={cn(
                    "group relative overflow-hidden border-slate-100 bg-white transition-all duration-300 hover:shadow-lg hover:shadow-slate-100 hover:-translate-y-1 rounded-2xl flex flex-col h-full",
                    status === "Ditolak" && "opacity-70 bg-red-50/30",
                )}
            >
                <div className="p-5 flex-1">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4 pr-8">
                        <div className="flex items-center gap-3">
                            <div
                                className={cn(
                                    "flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
                                    status === "Disetujui"
                                        ? "bg-green-50 text-green-600"
                                        : status === "Ditolak"
                                          ? "bg-red-50 text-red-600"
                                          : "bg-amber-50 text-amber-600",
                                )}
                            >
                                <Award className="h-6 w-6" />
                            </div>
                            <div>
                                <Badge
                                    variant="secondary"
                                    className={cn(
                                        "text-[10px] font-bold tracking-wider uppercase",
                                        status === "Disetujui" &&
                                            "bg-green-100 text-green-700",
                                        status === "Ditolak" &&
                                            "bg-red-100 text-red-700",
                                        status === "Menunggu" &&
                                            "bg-amber-100 text-amber-700",
                                    )}
                                >
                                    {status}
                                </Badge>
                                {tahunAkademik && (
                                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mt-1">
                                        <Calendar size={12} />
                                        {tahunAkademik}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-4 mb-4">
                        <div>
                            <h3
                                className={cn(
                                    "text-base font-black text-slate-800 tracking-tight line-clamp-2 mb-2 transition-colors",
                                    status === "Menunggu" &&
                                        "group-hover:text-indigo-600",
                                )}
                            >
                                {namaKegiatan}
                            </h3>
                            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                                {deskripsiKegiatan || "Tidak ada deskripsi"}
                            </p>
                        </div>

                        {/* Student Info */}
                        {parsedMahasiswa && (
                            <div className="flex items-center gap-2 text-xs font-medium text-slate-600 bg-slate-50/50 p-2.5 rounded-xl">
                                <User size={14} className="text-indigo-500" />
                                <span className="truncate">
                                    {parsedMahasiswa.nama} ({parsedMahasiswa.nim})
                                </span>
                            </div>
                        )}

                        {/* Details Grid */}
                        <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50/50 border border-slate-100/50">
                            <div className="space-y-1">
                                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                                    Tanggal Mulai
                                </span>
                                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                                    {formatDate(tanggalMulai)}
                                </div>
                            </div>
                            <div className="space-y-1">
                                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                                    Tanggal Selesai
                                </span>
                                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                                    <Calendar className="w-3.5 h-3.5 text-rose-500" />
                                    {formatDate(tanggalBerakhir)}
                                </div>
                            </div>
                            <div className="col-span-2 space-y-1">
                                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                                    Lokasi
                                </span>
                                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                                    <MapPin className="w-3.5 h-3.5 text-teal-500" />
                                    <span className="line-clamp-1">{lokasiKegiatan}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Status */}
                <div
                    className={cn(
                        "px-5 py-3 border-t flex items-center justify-between text-xs font-bold",
                        status === "Ditolak"
                            ? "bg-red-50 border-red-100"
                            : "bg-slate-50 border-slate-100",
                    )}
                >
                    <span className={cn("flex items-center gap-1.5", config.color)}>
                        <StatusIcon size={14} />
                        {config.label}
                    </span>
                    <span className="text-slate-400 font-medium flex items-center gap-1">
                        <FileText size={12} />
                        Kredit Poin
                    </span>
                </div>
            </Card>
        </Link>
    );
}
