"use client";

import * as React from "react";
import {
    ArrowLeft,
    ArrowDownLeft,
    Calendar,
    Building2,
    CreditCard,
    FileText,
    User,
    CheckCircle2,
    XCircle,
    Clock,
    Download,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { PengembalianUktItem } from "@/features/pengembalian-ukt/types";
import { formatDateId, safeJsonParse } from "@/features/pengembalian-ukt/utils/format";

type MahasiswaData = {
    nim?: string;
    namaMahasiswa?: string;
    email?: string;
    fakultas?: string;
    prodi?: string;
};

type ApprovedByData = {
    nama?: string;
    nip?: string;
};

interface PengembalianUktDetailViewProps {
    detail: PengembalianUktItem;
}

function StatusBadge({ status }: { status: string }) {
    return (
        <Badge
            className={cn(
                "rounded-md px-3 py-1.5 text-[11px] font-bold shadow-none",
                status === "Menunggu"
                    ? "bg-blue-50 text-blue-600 border border-blue-100"
                    : status === "Ditolak"
                      ? "bg-red-50 text-red-600 border border-red-100"
                      : "bg-emerald-50 text-emerald-600 border border-emerald-100"
            )}
        >
            <div className="flex items-center gap-2">
                {status === "Menunggu" && <Clock size={12} />}
                {status === "Disetujui" && <CheckCircle2 size={12} />}
                {status === "Ditolak" && <XCircle size={12} />}
                {status}
            </div>
        </Badge>
    );
}

function KeyValue({
    label,
    value,
    icon: Icon,
    iconBg,
}: {
    label: string;
    value: string | number | null | undefined;
    icon: any;
    iconBg?: string;
}) {
    return (
        <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50/50 border border-slate-100">
            <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0", iconBg || "bg-indigo-50 text-indigo-600")}>
                <Icon size={16} />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-0.5">
                    {label}
                </p>
                <p className="text-sm font-semibold text-slate-800 truncate">
                    {value ?? "-"}
                </p>
            </div>
        </div>
    );
}

export function PengembalianUktDetailView({ detail }: PengembalianUktDetailViewProps) {
    const mahasiswa = safeJsonParse<MahasiswaData>(detail.dataMahasiswa);
    const approvedBy = detail.dataApprovedBy
        ? safeJsonParse<ApprovedByData>(detail.dataApprovedBy)
        : null;

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.history.back()}
                        className="rounded-xl border-slate-100 text-slate-700 font-bold text-xs h-10 gap-2 hover:bg-slate-50"
                    >
                        <ArrowLeft size={16} />
                        Kembali
                    </Button>
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight">
                            Detail Pengembalian UKT
                        </h1>
                        <p className="text-sm font-medium text-slate-400 mt-1">
                            ID Pengajuan: #{detail.id}
                        </p>
                    </div>
                </div>

                {/* Status Banner */}
                <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden">
                    <CardContent className="p-5 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={cn(
                                "w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner",
                                detail.status === "Menunggu"
                                    ? "bg-blue-50 text-blue-600"
                                    : detail.status === "Ditolak"
                                      ? "bg-red-50 text-red-600"
                                      : "bg-emerald-50 text-emerald-600"
                            )}>
                                {detail.status === "Menunggu" && <Clock size={24} />}
                                {detail.status === "Disetujui" && <CheckCircle2 size={24} />}
                                {detail.status === "Ditolak" && <XCircle size={24} />}
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-500 mb-0.5">
                                    Status Pengajuan
                                </p>
                                <StatusBadge status={detail.status} />
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-semibold text-slate-500 mb-0.5">
                                Terakhir Diperbarui
                            </p>
                            <p className="text-sm font-bold text-slate-800">
                                {formatDateId(detail.updatedAt)}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Informasi Mahasiswa */}
                    <Card className="rounded-2xl border-slate-100 shadow-sm">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight flex items-center gap-2">
                                <User size={18} className="text-indigo-600" />
                                Informasi Mahasiswa
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <KeyValue
                                label="NIM"
                                value={mahasiswa?.nim}
                                icon={CreditCard}
                            />
                            <KeyValue
                                label="Nama Mahasiswa"
                                value={mahasiswa?.namaMahasiswa}
                                icon={User}
                            />
                            <KeyValue
                                label="Email"
                                value={mahasiswa?.email}
                                icon={Building2}
                            />
                            <KeyValue
                                label="Fakultas"
                                value={mahasiswa?.fakultas}
                                icon={Building2}
                                iconBg="bg-purple-50 text-purple-600"
                            />
                            <KeyValue
                                label="Prodi"
                                value={mahasiswa?.prodi}
                                icon={FileText}
                                iconBg="bg-teal-50 text-teal-600"
                            />
                        </CardContent>
                    </Card>

                    {/* Informasi Pengembalian */}
                    <Card className="rounded-2xl border-slate-100 shadow-sm">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight flex items-center gap-2">
                                <ArrowDownLeft size={18} className="text-emerald-600" />
                                Informasi Pengembalian
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <KeyValue
                                label="Jenis Pengembalian"
                                value={detail.jenisPengembalian}
                                icon={CreditCard}
                                iconBg="bg-emerald-50 text-emerald-600"
                            />
                            <KeyValue
                                label="Tahun Akademik"
                                value={detail.tahunAkademik}
                                icon={Calendar}
                            />
                            <KeyValue
                                label="Periode"
                                value={detail.periode}
                                icon={Calendar}
                                iconBg="bg-blue-50 text-blue-600"
                            />
                            <KeyValue
                                label="Bank"
                                value={detail.bank}
                                icon={Building2}
                                iconBg="bg-orange-50 text-orange-600"
                            />
                            <KeyValue
                                label="Nomor Rekening"
                                value={detail.noRekening}
                                icon={CreditCard}
                                iconBg="bg-indigo-50 text-indigo-600"
                            />
                            <KeyValue
                                label="Nama Rekening"
                                value={detail.namaRekening}
                                icon={User}
                                iconBg="bg-pink-50 text-pink-600"
                            />
                        </CardContent>
                    </Card>
                </div>

                {/* Informasi Lampiran */}
                <Card className="rounded-2xl border-slate-100 shadow-sm">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight flex items-center gap-2">
                            <FileText size={18} className="text-amber-600" />
                            Lampiran & Bukti
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {detail.linkLampiran && (
                            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50/50 border border-slate-100">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                                        Dokumen Pengajuan
                                    </p>
                                    <p className="text-sm font-semibold text-slate-800">
                                        Lihat Lampiran Pengajuan
                                    </p>
                                </div>
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm"
                                    className="rounded-xl border-slate-200 text-slate-700 font-bold text-xs h-9 gap-2 hover:bg-slate-50"
                                >
                                    <a href={detail.linkLampiran} target="_blank" rel="noopener noreferrer">
                                        <Download size={14} />
                                        Download
                                    </a>
                                </Button>
                            </div>
                        )}
                        {detail.linkBuktiPengembalian && (
                            <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-50/50 border border-emerald-100">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-1">
                                        Bukti Pengembalian
                                    </p>
                                    <p className="text-sm font-semibold text-slate-800">
                                        Lihat Bukti Transfer Pengembalian
                                    </p>
                                </div>
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm"
                                    className="rounded-xl border-emerald-200 text-emerald-700 font-bold text-xs h-9 gap-2 hover:bg-emerald-50"
                                >
                                    <a href={detail.linkBuktiPengembalian} target="_blank" rel="noopener noreferrer">
                                        <Download size={14} />
                                        Download
                                    </a>
                                </Button>
                            </div>
                        )}
                        {!detail.linkLampiran && !detail.linkBuktiPengembalian && (
                            <p className="text-sm text-slate-400 text-center py-4">
                                Tidak ada lampiran yang tersedia
                            </p>
                        )}
                    </CardContent>
                </Card>

                {/* Informasi Approval */}
                {(detail.approvedAt || approvedBy) && (
                    <Card className="rounded-2xl border-slate-100 shadow-sm">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-emerald-600" />
                                Informasi Approval
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <KeyValue
                                label="Disetujui Oleh"
                                value={approvedBy?.nama || detail.createdByName || "-"}
                                icon={User}
                                iconBg="bg-emerald-50 text-emerald-600"
                            />
                            <KeyValue
                                label="NIP"
                                value={approvedBy?.nip || "-"}
                                icon={CreditCard}
                                iconBg="bg-blue-50 text-blue-600"
                            />
                            <KeyValue
                                label="Tanggal Disetujui"
                                value={formatDateId(detail.approvedAt)}
                                icon={Calendar}
                                iconBg="bg-purple-50 text-purple-600"
                            />
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
