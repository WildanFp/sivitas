"use client";

import * as React from "react";
import {
    ArrowLeft,
    Calendar,
    FileCheck2,
    ShieldCheck,
    User,
    Clock,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { SuketItem } from "@/features/keterangan-masih-kuliah/types";
import {
    formatDateId,
    formatDateTimeId,
    getInitials,
    safeJsonParse,
} from "@/features/keterangan-masih-kuliah/utils/format";

type MahasiswaData = {
    nim?: string;
    namaMahasiswa?: string;
    email?: string;
};

type ApprovedByData = {
    nama?: string;
};

function getStatusLabel(status: string): { label: string; color: string } {
    switch (status) {
        case "1":
            return { label: "Menunggu", color: "blue" };
        case "2":
            return { label: "Disetujui", color: "emerald" };
        case "0":
            return { label: "Ditolak", color: "red" };
        default:
            return { label: status, color: "slate" };
    }
}

export function SuketDetailView({ detail }: { detail: SuketItem }) {
    const router = useRouter();
    const mahasiswa = safeJsonParse<MahasiswaData>(detail.dataMahasiswa);
    const approvedBy = detail.dataApprovedBy
        ? safeJsonParse<ApprovedByData>(detail.dataApprovedBy)
        : null;
    const approvedByName =
        approvedBy?.nama ?? detail.updatedByName ?? detail.createdByName ?? "-";

    const statusInfo = getStatusLabel(detail.status ?? "0");

    return (
        <div className="p-6">
            <div className="max-w-[1200px] mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                {/* Header */}
                <div className="flex items-center gap-3">
                    <Button
                        variant="ghost"
                        onClick={() => router.back()}
                        className="text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 -ml-2 w-fit"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Kembali
                    </Button>
                </div>

                {/* Status Card */}
                <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={cn(
                                    "w-12 h-12 rounded-xl flex items-center justify-center shadow-inner",
                                    statusInfo.color === "emerald" && "bg-emerald-50 text-emerald-600",
                                    statusInfo.color === "blue" && "bg-blue-50 text-blue-600",
                                    statusInfo.color === "red" && "bg-red-50 text-red-600",
                                    statusInfo.color === "slate" && "bg-slate-50 text-slate-600"
                                )}>
                                    {statusInfo.color === "emerald" && <ShieldCheck size={24} />}
                                    {statusInfo.color === "blue" && <Clock size={24} />}
                                    {statusInfo.color === "red" && <ShieldCheck size={24} />}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-500">
                                        Status Pengajuan
                                    </p>
                                    <Badge className={cn(
                                        "mt-1 rounded-md px-3 py-1 text-[10px] font-bold shadow-none",
                                        statusInfo.color === "emerald" && "bg-emerald-50 text-emerald-600 border border-emerald-100",
                                        statusInfo.color === "blue" && "bg-blue-50 text-blue-600 border border-blue-100",
                                        statusInfo.color === "red" && "bg-red-50 text-red-600 border border-red-100"
                                    )}>
                                        {statusInfo.label}
                                    </Badge>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                    Dibuat Pada
                                </p>
                                <p className="text-sm font-semibold text-slate-700 mt-1">
                                    {formatDateTimeId(detail.createdAt)}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Mahasiswa Info */}
                <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50 text-indigo-600 shrink-0">
                                <User size={18} />
                            </div>
                            <div className="min-w-0">
                                <p className="text-lg font-semibold text-slate-800 tracking-tight">
                                    Data Mahasiswa
                                </p>
                                <p className="text-sm font-medium text-slate-400">
                                    Informasi pemohon
                                </p>
                            </div>
                        </div>

                        <Separator className="mb-4" />

                        <div className="space-y-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        Nama Lengkap
                                    </p>
                                    <p className="text-sm font-semibold text-slate-700">
                                        {mahasiswa?.namaMahasiswa ?? "-"}
                                    </p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        NIM
                                    </p>
                                    <p className="text-sm font-semibold text-slate-700 tabular-nums">
                                        {mahasiswa?.nim ?? "-"}
                                    </p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        Email
                                    </p>
                                    <p className="text-sm font-semibold text-slate-700">
                                        {mahasiswa?.email ?? "-"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Pengajuan Info */}
                <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50 text-indigo-600 shrink-0">
                                <FileCheck2 size={18} />
                            </div>
                            <div className="min-w-0">
                                <p className="text-lg font-semibold text-slate-800 tracking-tight">
                                    Detail Pengajuan
                                </p>
                                <p className="text-sm font-medium text-slate-400">
                                    Informasi surat keterangan
                                </p>
                            </div>
                        </div>

                        <Separator className="mb-4" />

                        <div className="space-y-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        Jenis Surat
                                    </p>
                                    <p className="text-sm font-semibold text-slate-700">
                                        {detail.keterangan ?? "-"}
                                    </p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        Tahun Akademik
                                    </p>
                                    <p className="text-sm font-semibold text-slate-700">
                                        {detail.tahunAkademik ?? "-"}
                                    </p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        Periode
                                    </p>
                                    <Badge variant="outline" className="text-[10px] font-semibold border-slate-200 bg-slate-50 text-slate-700">
                                        {detail.periode ?? "-"}
                                    </Badge>
                                </div>
                            </div>

                            {detail.noSurat && (
                                <div className="space-y-1 pt-2">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        Nomor Surat
                                    </p>
                                    <p className="text-sm font-semibold text-slate-700">
                                        {detail.noSurat}
                                    </p>
                                </div>
                            )}

                            {detail.tanggalSurat && (
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        Tanggal Surat
                                    </p>
                                    <p className="text-sm font-semibold text-slate-700">
                                        {formatDateId(detail.tanggalSurat)}
                                    </p>
                                </div>
                            )}

                            {detail.alasanPenolakan && (
                                <div className="pt-3">
                                    <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest mb-2">
                                        Alasan Penolakan
                                    </p>
                                    <div className="bg-red-50 border border-red-100 rounded-xl p-4">
                                        <p className="text-sm font-semibold text-red-700">
                                            {detail.alasanPenolakan}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Approval Info */}
                {detail.approvedAt || approvedByName !== "-" ? (
                    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50 text-indigo-600 shrink-0">
                                    <ShieldCheck size={18} />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-lg font-semibold text-slate-800 tracking-tight">
                                        Informasi Persetujuan
                                    </p>
                                    <p className="text-sm font-medium text-slate-400">
                                        Detail pemberkasan
                                    </p>
                                </div>
                            </div>

                            <Separator className="mb-4" />

                            <div className="space-y-3">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            Disetujui Oleh
                                        </p>
                                        <p className="text-sm font-semibold text-slate-700">
                                            {approvedByName}
                                        </p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            Tanggal Pemberkasan
                                        </p>
                                        <p className="text-sm font-semibold text-slate-700">
                                            {detail.approvedAt ? formatDateTimeId(detail.approvedAt) : "-"}
                                        </p>
                                    </div>
                                </div>

                                {detail.namaPenandatangan && (
                                    <div className="space-y-1 pt-2">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            Penandatangan
                                        </p>
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-8 w-8 ring-2 ring-slate-100">
                                                <AvatarFallback className="bg-linear-to-br from-indigo-500 to-pink-500 text-white font-bold text-[10px]">
                                                    {getInitials(detail.namaPenandatangan)}
                                                </AvatarFallback>
                                            </Avatar>
                                            <p className="text-sm font-semibold text-slate-700">
                                                {detail.namaPenandatangan}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {detail.jabatanPenandatangan && (
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                            Jabatan Penandatangan
                                        </p>
                                        <p className="text-sm font-semibold text-slate-700">
                                            {detail.jabatanPenandatangan}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ) : null}

                {/* Lampiran */}
                {detail.linkLampiran && (
                    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50 text-indigo-600 shrink-0">
                                    <FileCheck2 size={18} />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-lg font-semibold text-slate-800 tracking-tight">
                                        Lampiran
                                    </p>
                                    <p className="text-sm font-medium text-slate-400">
                                        Dokumen pendukung
                                    </p>
                                </div>
                            </div>

                            <Button
                                asChild
                                variant="outline"
                                className="h-10 px-4 rounded-xl border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-bold text-xs"
                            >
                                <a href={detail.linkLampiran} target="_blank" rel="noopener noreferrer">
                                    Lihat Lampiran
                                </a>
                            </Button>
                        </CardContent>
                    </Card>
                )}

                {/* Link Surat */}
                {detail.linkSurat && (
                    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-emerald-50 text-emerald-600 shrink-0">
                                    <FileCheck2 size={18} />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-lg font-semibold text-slate-800 tracking-tight">
                                        Surat Keterangan
                                    </p>
                                    <p className="text-sm font-medium text-slate-400">
                                        Dokumen final yang sudah di-generate
                                    </p>
                                </div>
                            </div>

                            <Button
                                asChild
                                className="h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-100"
                            >
                                <a href={detail.linkSurat} target="_blank" rel="noopener noreferrer">
                                    <FileCheck2 size={14} className="mr-2" />
                                    Unduh Surat
                                </a>
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
