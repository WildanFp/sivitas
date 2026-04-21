"use client";

import * as React from "react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import {
    ArrowLeft,
    Download,
    FileText,
    User,
    Calendar,
    FileCheck,
    BadgeCheck,
    Clock,
    XCircle,
    Info,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { TranskripItem } from "@/features/transkrip-nilai/types";

interface TranskripDetailViewProps {
    detail: TranskripItem;
}

function safeJsonParse<T>(value: string | null | undefined): T | null {
    if (!value) return null;
    try {
        return JSON.parse(value) as T;
    } catch {
        return null;
    }
}

function getInitials(name: string) {
    return name
        .split(" ")
        .filter(Boolean)
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}

function formatDateId(value: string | null | undefined) {
    if (!value) return "-";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "-";

    return format(date, "EEEE, dd MMMM yyyy HH:mm", { locale: id });
}

function formatDateShort(value: string | null | undefined) {
    if (!value) return "-";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "-";

    return format(date, "dd MMM yyyy", { locale: id });
}

export function TranskripDetailView({ detail }: TranskripDetailViewProps) {
    const router = useRouter();
    const mahasiswa = safeJsonParse<{ nim?: string; namaMahasiswa?: string; email?: string }>(
        detail.dataMahasiswa || ""
    );
    const approvedBy = safeJsonParse<{ nama?: string }>(
        detail.dataApprovedBy || ""
    );

    const handleDownload = (url: string | null | undefined) => {
        if (!url) return;
        window.open(url, "_blank");
    };

    const getStatusInfo = () => {
        switch (detail.status) {
            case "Menunggu":
                return {
                    icon: Clock,
                    color: "text-blue-600",
                    bgColor: "bg-blue-50",
                    borderColor: "border-blue-100",
                    label: "Menunggu Persetujuan",
                };
            case "Ditolak":
                return {
                    icon: XCircle,
                    color: "text-red-600",
                    bgColor: "bg-red-50",
                    borderColor: "border-red-100",
                    label: "Pengajuan Ditolak",
                };
            case "Dokumen Disetujui":
                return {
                    icon: BadgeCheck,
                    color: "text-emerald-600",
                    bgColor: "bg-emerald-50",
                    borderColor: "border-emerald-100",
                    label: "Dokumen Disetujui",
                };
            case "Disetujui":
                return {
                    icon: BadgeCheck,
                    color: "text-emerald-600",
                    bgColor: "bg-emerald-50",
                    borderColor: "border-emerald-100",
                    label: "Disetujui",
                };
            default:
                return {
                    icon: Info,
                    color: "text-slate-600",
                    bgColor: "bg-slate-50",
                    borderColor: "border-slate-100",
                    label: detail.status,
                };
        }
    };

    const statusInfo = getStatusInfo();
    const StatusIcon = statusInfo.icon;

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Button
                        variant="outline"
                        onClick={() => router.back()}
                        className="rounded-xl border-slate-100 text-slate-700 font-bold text-xs h-10 gap-2 hover:bg-slate-50"
                    >
                        <ArrowLeft size={16} />
                        Kembali
                    </Button>
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight">
                            Detail Transkrip Nilai Sementara
                        </h1>
                        <p className="text-sm font-medium text-slate-400 mt-0.5">
                            ID Pengajuan: {detail.id}
                        </p>
                    </div>
                </div>

                {/* Status Card */}
                <Card
                    className={cn(
                        "rounded-2xl border shadow-sm",
                        statusInfo.borderColor
                    )}
                >
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div
                                    className={cn(
                                        "h-14 w-14 rounded-xl flex items-center justify-center shadow-inner",
                                        statusInfo.bgColor
                                    )}
                                >
                                    <StatusIcon
                                        size={28}
                                        className={statusInfo.color}
                                    />
                                </div>
                                <div>
                                    <div className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-1">
                                        Status Pengajuan
                                    </div>
                                    <div className={cn("text-xl font-black", statusInfo.color)}>
                                        {statusInfo.label}
                                    </div>
                                </div>
                            </div>
                            {detail.fileSuratApproval && (
                                <Button
                                    variant="outline"
                                    onClick={() => handleDownload(detail.fileSuratApproval)}
                                    className="gap-2 border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                                >
                                    <Download size={16} />
                                    Surat Persetujuan
                                </Button>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Info Cards Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Mahasiswa Info */}
                    <Card className="rounded-2xl border border-slate-100 shadow-sm">
                        <CardHeader className="pb-4">
                            <CardTitle className="text-sm font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <User size={16} />
                                Informasi Mahasiswa
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4">
                                <Avatar className="h-14 w-14 ring-2 ring-slate-100">
                                    <AvatarFallback className="bg-linear-to-br from-indigo-500 to-pink-500 text-white font-bold text-sm">
                                        {getInitials(mahasiswa?.namaMahasiswa || "-")}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="min-w-0 flex-1">
                                    <div className="font-semibold text-slate-800 tracking-tight text-lg truncate">
                                        {mahasiswa?.namaMahasiswa || "-"}
                                    </div>
                                    <div className="text-xs font-semibold text-slate-400 mt-0.5">
                                        {mahasiswa?.email || "-"}
                                    </div>
                                </div>
                            </div>
                            <Separator />
                            <div className="space-y-3">
                                <div>
                                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                                        NIM
                                    </div>
                                    <div className="font-medium text-slate-700">
                                        {mahasiswa?.nim || "-"}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Periode Info */}
                    <Card className="rounded-2xl border border-slate-100 shadow-sm">
                        <CardHeader className="pb-4">
                            <CardTitle className="text-sm font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <Calendar size={16} />
                                Periode Akademik
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                                        Tahun Akademik
                                    </div>
                                    <div className="font-medium text-slate-700">
                                        {detail.tahunAkademik || "-"}
                                    </div>
                                </div>
                                <div>
                                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                                        Periode
                                    </div>
                                    <Badge
                                        variant="outline"
                                        className="text-xs font-semibold border-slate-200 bg-slate-50 text-slate-700"
                                    >
                                        {detail.periode || "-"}
                                    </Badge>
                                </div>
                            </div>
                            <Separator />
                            <div>
                                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                                    Kepentingan
                                </div>
                                <div className="font-medium text-slate-700">
                                    {detail.kepentinganUntuk || "-"}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Timeline Info */}
                    <Card className="rounded-2xl border border-slate-100 shadow-sm">
                        <CardHeader className="pb-4">
                            <CardTitle className="text-sm font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <FileCheck size={16} />
                                Timeline Pengajuan
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                                    Diajukan Pada
                                </div>
                                <div className="font-medium text-slate-700 text-sm">
                                    {formatDateId(detail.createdAt)}
                                </div>
                            </div>
                            <Separator />
                            <div>
                                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                                    Terakhir Update
                                </div>
                                <div className="font-medium text-slate-700 text-sm">
                                    {formatDateId(detail.updatedAt)}
                                </div>
                            </div>
                            <Separator />
                            <div>
                                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                                    Disetujui Oleh
                                </div>
                                <div className="font-medium text-slate-700">
                                    {approvedBy?.nama || detail.updatedByName || detail.createdByName || "-"}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Documents Section */}
                <Card className="rounded-2xl border border-slate-100 shadow-sm">
                    <CardHeader className="pb-4">
                        <CardTitle className="text-sm font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <FileText size={16} />
                            Dokumen Pengajuan
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {detail.fileLampiran && (
                                <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-100/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                                            <FileText size={20} />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-slate-800 text-sm">
                                                Surat Permohonan
                                            </div>
                                            <div className="text-[11px] font-medium text-slate-400">
                                                Lampiran Pengajuan
                                            </div>
                                        </div>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleDownload(detail.fileLampiran!)}
                                        className="h-9 w-9 p-0 hover:bg-blue-100 hover:text-blue-600 rounded-lg"
                                    >
                                        <Download size={18} />
                                    </Button>
                                </div>
                            )}
                            {detail.fileDokumen && (
                                <div className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-100/50 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                                            <FileText size={20} />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-slate-800 text-sm">
                                                Transkrip Nilai
                                            </div>
                                            <div className="text-[11px] font-medium text-slate-400">
                                                Dokumen Transkrip
                                            </div>
                                        </div>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleDownload(detail.fileDokumen!)}
                                        className="h-9 w-9 p-0 hover:bg-emerald-100 hover:text-emerald-600 rounded-lg"
                                    >
                                        <Download size={18} />
                                    </Button>
                                </div>
                            )}
                        </div>
                        {!detail.fileLampiran && !detail.fileDokumen && (
                            <div className="text-center py-8 text-slate-400 text-sm">
                                Tidak ada dokumen yang tersedia
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Approval History */}
                {(detail.dataApproval_1 || detail.dataApproval_2 || detail.dataApproval_3) && (
                    <Card className="rounded-2xl border border-slate-100 shadow-sm">
                        <CardHeader className="pb-4">
                            <CardTitle className="text-sm font-semibold text-slate-400 uppercase tracking-widest">
                                Riwayat Persetujuan
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {detail.dataApproval_1 && (
                                <div className="flex items-start gap-3">
                                    <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs flex-shrink-0">
                                        1
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-semibold text-slate-800 text-sm">
                                            {safeJsonParse<{ nama?: string }>(detail.dataApproval_1)?.nama || "-"}
                                        </div>
                                        <div className="text-xs font-medium text-slate-400">
                                            {detail.dateApproval_1 ? formatDateShort(detail.dateApproval_1) : "-"}
                                        </div>
                                    </div>
                                </div>
                            )}
                            {detail.dataApproval_2 && (
                                <div className="flex items-start gap-3">
                                    <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs flex-shrink-0">
                                        2
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-semibold text-slate-800 text-sm">
                                            {safeJsonParse<{ nama?: string }>(detail.dataApproval_2)?.nama || "-"}
                                        </div>
                                        <div className="text-xs font-medium text-slate-400">
                                            {detail.dateApproval_2 ? formatDateShort(detail.dateApproval_2) : "-"}
                                        </div>
                                    </div>
                                </div>
                            )}
                            {detail.dataApproval_3 && (
                                <div className="flex items-start gap-3">
                                    <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs flex-shrink-0">
                                        3
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-semibold text-slate-800 text-sm">
                                            {safeJsonParse<{ nama?: string }>(detail.dataApproval_3)?.nama || "-"}
                                        </div>
                                        <div className="text-xs font-medium text-slate-400">
                                            {detail.dateApproval_3 ? formatDateShort(detail.dateApproval_3) : "-"}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
