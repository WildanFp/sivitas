"use client";

import * as React from "react";
import {
    Calendar,
    BookOpen,
    Bookmark,
    Archive,
    FileText,
    Users,
    Search,
    Inbox,
    CheckCircle2,
    Clock,
    XCircle,
    FileCheck,
    MoreHorizontal,
    TrendingUp,
    Award,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { TugasAkhirJudul } from "../types";

const statusConfig: Record<string, {
    color: string;
    bgColor: string;
    borderColor: string;
    icon: any;
    label: string;
}> = {
    draft: {
        color: "text-slate-600",
        bgColor: "bg-slate-50",
        borderColor: "border-slate-100",
        icon: FileText,
        label: "Draft",
    },
    submitted: {
        color: "text-amber-600",
        bgColor: "bg-amber-50",
        borderColor: "border-amber-100",
        icon: Clock,
        label: "Menunggu Konfirmasi",
    },
    approved: {
        color: "text-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-100",
        icon: CheckCircle2,
        label: "Disetujui",
    },
    rejected: {
        color: "text-red-600",
        bgColor: "bg-red-50",
        borderColor: "border-red-100",
        icon: XCircle,
        label: "Ditolak",
    },
};

function formatDate(d: string | undefined): string {
    if (!d) return "-";
    try {
        return new Date(d).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    } catch {
        return d;
    }
}

function InfoCard({
    icon: Icon,
    label,
    value,
    className,
    trend,
}: {
    icon: React.ElementType;
    label: string;
    value: React.ReactNode;
    className?: string;
    trend?: string;
}) {
    return (
        <Card className={cn(
            "rounded-2xl border-slate-100 shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white",
            className
        )}>
            <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 shadow-inner">
                            <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
                                {label}
                            </p>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-slate-300 hover:text-slate-600 transition-colors shrink-0"
                    >
                        <MoreHorizontal size={16} />
                    </Button>
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-800 leading-snug line-clamp-2">
                        {value}
                    </p>
                    {trend && (
                        <div className="flex items-center gap-1.5 mt-2">
                            <div className="px-2 py-1 bg-teal-50 text-teal-600 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                                <span className="text-[8px] font-bold">↑</span>
                                {trend}
                            </div>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}

export function InformasiTugasAkhirCards({ judul }: { judul: TugasAkhirJudul }) {
    const config = statusConfig[judul.status] || statusConfig.draft;
    const StatusIcon = config.icon;
    const fileProposalName = judul.fileProposal
        ? judul.fileProposal.split("/").pop() ?? "Proposal"
        : null;

    // Calculate progress based on status
    const progressValue = judul.status === "approved" ? 100 : judul.status === "submitted" ? 60 : 30;

    return (
        <div className="space-y-4">
            {/* Main Judul Card */}
            <Card className="rounded-2xl border-slate-100 shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white">
                <CardContent className="p-6 space-y-5">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 shadow-inner">
                                <Bookmark className="h-6 w-6" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                                    Judul Tugas Akhir
                                </p>
                                <h3 className="text-lg font-black text-slate-800 tracking-tight leading-snug line-clamp-2">
                                    {judul.judul}
                                </h3>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                            <Badge
                                variant="secondary"
                                className={cn(
                                    "font-bold text-xs",
                                    config.bgColor,
                                    config.color,
                                    config.borderColor,
                                    "border"
                                )}
                            >
                                <StatusIcon className="h-3 w-3 mr-1" />
                                {config.label}
                            </Badge>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-slate-300 hover:text-slate-600 transition-colors"
                            >
                                <MoreHorizontal size={18} />
                            </Button>
                        </div>
                    </div>

                    {/* Progress Section */}
                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                            <div
                                className="h-full bg-indigo-500 transition-all duration-1000 ease-out"
                                style={{
                                    width: `${progressValue}%`,
                                    backgroundImage:
                                        "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                                }}
                            />
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
                            {progressValue}% Selesai
                        </span>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-6 h-6 rounded-lg flex items-center justify-center bg-indigo-50 text-indigo-600 shadow-inner">
                                    <BookOpen className="h-3 w-3" />
                                </div>
                                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                                    Bidang
                                </p>
                            </div>
                            <p className="text-sm font-bold text-slate-800">
                                {judul.konsentrasi ?? "-"}
                            </p>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-6 h-6 rounded-lg flex items-center justify-center bg-teal-50 text-teal-600 shadow-inner">
                                    <Search className="h-3 w-3" />
                                </div>
                                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                                    Jenis
                                </p>
                            </div>
                            <p className="text-sm font-bold text-slate-800">
                                {judul.jenisPenelitian ?? "-"}
                            </p>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-6 h-6 rounded-lg flex items-center justify-center bg-pink-50 text-pink-600 shadow-inner">
                                    <Award className="h-3 w-3" />
                                </div>
                                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                                    IPK / SKS
                                </p>
                            </div>
                            <p className="text-sm font-bold text-slate-800">
                                {judul.ipk ?? "-"} / {judul.sks ?? "-"}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Detail Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoCard
                    icon={Calendar}
                    label="Tanggal Pengajuan"
                    value={formatDate(judul.tanggalPengajuan)}
                />
                <InfoCard
                    icon={Archive}
                    label="Periode"
                    value={judul.namaPeriode ?? "-"}
                />
                <InfoCard
                    icon={Users}
                    label="Pembimbing 1"
                    value={judul.namaPembimbing1 ?? "-"}
                />
                <InfoCard
                    icon={Users}
                    label="Pembimbing 2"
                    value={judul.namaPembimbing2 ?? "Belum ditentukan"}
                />
            </div>

            {/* File Card */}
            {fileProposalName && (
                <InfoCard
                    icon={FileCheck}
                    label="File Proposal"
                    value={
                        <a
                            href={judul.fileProposal}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-700 hover:underline font-medium"
                        >
                            {fileProposalName.length > 50
                                ? `${fileProposalName.slice(0, 50)}...`
                                : fileProposalName}
                        </a>
                    }
                />
            )}

            {/* Rejection Reason */}
            {judul.alasanDitolak && (
                <Card className="rounded-2xl border-red-100 bg-red-50/50 shadow-sm">
                    <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600 shadow-inner">
                                <XCircle className="h-5 w-5" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-[10px] font-black uppercase tracking-wider text-red-400 mb-1">
                                    Alasan Ditolak
                                </p>
                                <p className="text-sm font-semibold text-red-700 leading-snug">
                                    {judul.alasanDitolak}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
