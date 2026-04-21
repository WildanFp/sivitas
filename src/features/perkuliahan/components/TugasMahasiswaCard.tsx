"use client";

import * as React from "react";
import {
    FileText,
    Users,
    Calendar,
    Clock,
    CheckCircle2,
    Award,
    FileSearch,
    AlertCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { TugasMahasiswaItem } from "../types/tugas";

interface TugasMahasiswaCardProps {
    data: TugasMahasiswaItem;
    onClick: () => void;
}

function formatDate(d?: string): string {
    if (!d) return "-";
    try {
        return new Date(d).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    } catch {
        return d;
    }
}

function getDeadlineStatus(target?: string): {
    status: "overdue" | "urgent" | "normal";
    label: string;
    color: string;
} {
    if (!target) return { status: "normal", label: "-", color: "text-slate-400" };

    const now = new Date();
    const deadline = new Date(target);
    const diffDays = Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
        return {
            status: "overdue",
            label: "Terlewat",
            color: "text-red-600",
        };
    }
    if (diffDays <= 2) {
        return {
            status: "urgent",
            label: `${diffDays} hari lagi`,
            color: "text-amber-600",
        };
    }
    return {
        status: "normal",
        label: formatDate(target),
        color: "text-slate-600",
    };
}

function getSubmissionStatus(item: TugasMahasiswaItem): {
    label: string;
    bgColor: string;
    textColor: string;
    icon: React.ElementType;
} {
    const hasLaporan = !!item.linkFileLaporan;
    const hasNilai = item.nilai != null;

    if (hasNilai) {
        return {
            label: `Sudah Dinilai: ${item.nilai}`,
            bgColor: "bg-green-50",
            textColor: "text-green-600",
            icon: Award,
        };
    }
    if (hasLaporan) {
        return {
            label: "Sudah Dikumpulkan",
            bgColor: "bg-blue-50",
            textColor: "text-blue-600",
            icon: CheckCircle2,
        };
    }
    return {
        label: "Belum Dikumpulkan",
        bgColor: "bg-amber-50",
        textColor: "text-amber-600",
        icon: Clock,
    };
}

export function TugasMahasiswaCard({ data, onClick }: TugasMahasiswaCardProps) {
    const deadlineStatus = getDeadlineStatus(data.targetSelesai);
    const submissionStatus = getSubmissionStatus(data);
    const StatusIcon = submissionStatus.icon;
    const isKelompok = (data.adakelompok ?? 0) === 1;

    return (
        <div
            className={cn(
                "rounded-2xl border border-slate-100 shadow-sm bg-white overflow-hidden",
                "hover:shadow-md hover:-translate-y-1 transition-all duration-300",
                "cursor-pointer group min-h-[200px] flex flex-col"
            )}
            onClick={onClick}
        >
            {/* Card Header */}
            <div className="p-5 pb-4 flex-1">
                <div className="flex items-start justify-between gap-3 mb-3">
                    <Badge
                        variant="outline"
                        className="bg-indigo-50 border-indigo-100 text-indigo-600 font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full"
                    >
                        {data.kodeBlok ?? "Blok"}
                    </Badge>
                    <Badge
                        className={cn(
                            "font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1.5",
                            submissionStatus.bgColor,
                            submissionStatus.textColor
                        )}
                    >
                        <StatusIcon size={12} />
                        {submissionStatus.label}
                    </Badge>
                </div>

                <h3 className="text-lg font-black text-slate-800 tracking-tight mb-2 line-clamp-2">
                    {data.topikKuliah ?? data.deskripsiTugas ?? "Tugas Tanpa Judul"}
                </h3>

                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                    {data.jenisTugas ?? "Tugas"}
                </p>

                {/* Meta Info */}
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                        <Calendar
                            size={16}
                            className={cn(
                                "shrink-0",
                                deadlineStatus.status === "overdue"
                                    ? "text-red-500"
                                    : deadlineStatus.status === "urgent"
                                    ? "text-amber-500"
                                    : "text-slate-400"
                            )}
                        />
                        <span
                            className={cn(
                                "font-medium",
                                deadlineStatus.status === "overdue"
                                    ? "text-red-600"
                                    : deadlineStatus.status === "urgent"
                                    ? "text-amber-600"
                                    : "text-slate-600"
                            )}
                        >
                            {deadlineStatus.label}
                            {data.jamTargetSelesai && (
                                <span className="text-slate-400 text-xs ml-1">
                                    {data.jamTargetSelesai}
                                </span>
                            )}
                        </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Users size={16} className="text-slate-400 shrink-0" />
                        <span className="font-medium">
                            {isKelompok && data.kelompok
                                ? `${data.kelompok.length} anggota`
                                : "Tugas Individu"}
                        </span>
                    </div>
                </div>
            </div>

            {/* Card Footer */}
            <div className="px-5 pb-5 pt-0">
                <Button
                    variant="ghost"
                    className="w-full h-10 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl text-sm font-semibold text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors"
                    onClick={(e) => {
                        e.stopPropagation();
                        onClick();
                    }}
                >
                    <FileSearch size={16} className="mr-2" />
                    Lihat Detail
                </Button>
            </div>
        </div>
    );
}
