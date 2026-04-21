"use client";

import * as React from "react";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import { FileText, BookOpen, CheckCircle2, XCircle } from "lucide-react";
import type { LogbookPanumItem } from "../types";
import { cn } from "@/lib/utils";

interface PageTableLogbookProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    data: LogbookPanumItem[];
    loading: boolean;
}

const formatDate = (dateStr?: string) => {
    if (!dateStr) return "-";
    try {
        return format(new Date(dateStr), "d MMM yyyy", { locale: idLocale });
    } catch {
        return dateStr;
    }
};

const statusConfig: Record<number, { label: string; className: string; icon: React.ReactNode }> = {
    0: {
        label: "Tidak Disetujui",
        className: "bg-red-50 text-red-600 border-red-200",
        icon: <XCircle className="h-4 w-4" />,
    },
    1: {
        label: "Disetujui",
        className: "bg-green-50 text-green-600 border-green-200",
        icon: <CheckCircle2 className="h-4 w-4" />,
    },
};

export function PageTableLogbook({
    open,
    onOpenChange,
    data,
    loading,
}: PageTableLogbookProps) {
    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent
                side="bottom"
                className="h-[85vh] overflow-y-auto rounded-t-3xl border-t-slate-200"
            >
                <SheetHeader className="pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50">
                            <BookOpen className="h-5 w-5 text-indigo-600" />
                        </div>
                        <div>
                            <SheetTitle className="text-lg font-semibold text-slate-800 tracking-tight">
                                Daftar Logbook
                            </SheetTitle>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5">
                                Riwayat Kegiatan
                            </p>
                        </div>
                    </div>
                </SheetHeader>
                <div className="mt-6 overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/50">
                                <th className="p-4 text-left">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        Tanggal
                                    </span>
                                </th>
                                <th className="p-4 text-left">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        Jenis Kegiatan
                                    </span>
                                </th>
                                <th className="p-4 text-left">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        Kasus
                                    </span>
                                </th>
                                <th className="p-4 text-center">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        Lampiran
                                    </span>
                                </th>
                                <th className="p-4 text-center">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        Status
                                    </span>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <tr
                                        key={i}
                                        className="border-b border-slate-50"
                                    >
                                        <td colSpan={5} className="p-4">
                                            <div className="h-14 bg-slate-100 animate-pulse rounded-xl" />
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                data.map((row, i) => {
                                    const status = statusConfig[row.status ?? 0] ?? statusConfig[0];
                                    return (
                                        <tr
                                            key={i}
                                            className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors"
                                        >
                                            <td className="p-4">
                                                <p className="text-sm font-semibold text-slate-800 tabular-nums">
                                                    {formatDate(row.tanggal)}
                                                </p>
                                            </td>
                                            <td className="p-4">
                                                <p className="text-sm font-semibold text-slate-700">
                                                    {row.namaKegiatanCoass ?? "-"}
                                                </p>
                                            </td>
                                            <td className="p-4 max-w-xs">
                                                <p className="text-sm text-slate-600 line-clamp-2">
                                                    {row.kasus ?? "-"}
                                                </p>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex justify-center">
                                                    {row.lampiran ? (
                                                        <a
                                                            href={row.lampiran}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors text-slate-700 text-xs font-semibold"
                                                        >
                                                            <FileText className="h-4 w-4" />
                                                            PDF
                                                        </a>
                                                    ) : (
                                                        <span className="text-slate-400 text-sm">-</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex justify-center">
                                                    <span
                                                        className={cn(
                                                            "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border",
                                                            status.className
                                                        )}
                                                    >
                                                        {status.icon}
                                                        {status.label}
                                                    </span>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                    {!loading && data.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-16 px-6">
                            <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner bg-slate-100 mb-4">
                                <BookOpen className="h-8 w-8 text-slate-300" />
                            </div>
                            <p className="text-lg font-semibold text-slate-600">
                                Data logbook kosong
                            </p>
                            <p className="text-sm text-slate-400 mt-1">
                                Belum ada logbook untuk kegiatan ini
                            </p>
                        </div>
                    )}
                </div>
            </SheetContent>
        </Sheet>
    );
}
