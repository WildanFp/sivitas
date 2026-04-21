"use client";

import * as React from "react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { BookOpen, Plus, Clock } from "lucide-react";
import type { JadwalRotasiPanumItem } from "../types";
import { cn } from "@/lib/utils";

interface TableRotationPanumProps {
    data: JadwalRotasiPanumItem[];
    loading: boolean;
    onAddLogbook: (item: JadwalRotasiPanumItem) => void;
    onViewLogbook: (idJadwalrotasiPanum: number) => void;
}

const formatDate = (dateStr?: string) => {
    if (!dateStr) return "-";
    try {
        return format(new Date(dateStr), "d MMM yyyy", { locale: idLocale });
    } catch {
        return dateStr;
    }
};

const statusConfig: Record<number, { label: string; className: string }> = {
    0: {
        label: "Belum Selesai",
        className: "bg-slate-100 text-slate-600 border-slate-200",
    },
    1: {
        label: "Sudah Dibuka",
        className: "bg-amber-50 text-amber-600 border-amber-200",
    },
    2: {
        label: "Sudah Selesai",
        className: "bg-green-50 text-green-600 border-green-200",
    },
};

export function TableRotationPanum({
    data,
    loading,
    onAddLogbook,
    onViewLogbook,
}: TableRotationPanumProps) {
    if (loading) {
        return (
            <div className="p-6 space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                    <div
                        key={i}
                        className="h-16 bg-slate-100 animate-pulse rounded-xl"
                    />
                ))}
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 px-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner bg-slate-100 mb-4">
                    <Clock className="h-8 w-8 text-slate-300" />
                </div>
                <p className="text-lg font-semibold text-slate-600">
                    Kegiatan kosong
                </p>
                <p className="text-sm text-slate-400 mt-1">
                    Tidak ada kegiatan untuk stase ini
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/50">
                        <th className="p-4 text-left">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Kegiatan
                            </span>
                        </th>
                        <th className="p-4 text-center">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Tanggal
                            </span>
                        </th>
                        <th className="p-4 text-center">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Waktu
                            </span>
                        </th>
                        <th className="p-4 text-center">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Lokasi
                            </span>
                        </th>
                        <th className="p-4 text-center">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Status
                            </span>
                        </th>
                        <th className="p-4 w-[1%]"></th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((row, i) => {
                        const status = statusConfig[row.status ?? 0] ?? statusConfig[0];
                        return (
                            <tr
                                key={i}
                                className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors"
                            >
                                <td className="p-4">
                                    <p className="text-sm font-semibold text-slate-800">
                                        {row.namaJadwal}
                                    </p>
                                </td>
                                <td className="p-4">
                                    <p className="text-sm font-semibold text-slate-600 text-center tabular-nums">
                                        {formatDate(row.tanggalKegiatan)}
                                    </p>
                                </td>
                                <td className="p-4">
                                    <p className="text-sm font-semibold text-slate-600 text-center tabular-nums">
                                        {row.jamMulai && row.jamSelesai
                                            ? `${row.jamMulai} - ${row.jamSelesai}`
                                            : "-"}
                                    </p>
                                </td>
                                <td className="p-4">
                                    <p className="text-sm font-semibold text-slate-600 text-center">
                                        {row.namaLokasi ?? "-"}
                                    </p>
                                </td>
                                <td className="p-4">
                                    <div className="flex justify-center">
                                        <span
                                            className={cn(
                                                "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border",
                                                status.className
                                            )}
                                        >
                                            {status.label}
                                        </span>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() =>
                                                onViewLogbook(
                                                    row.idJadwalrotasiPanum
                                                )
                                            }
                                            title="Daftar Logbook"
                                            className="h-9 w-9 p-0 rounded-xl text-slate-500 hover:text-green-600 hover:bg-green-50 transition-all"
                                        >
                                            <BookOpen className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => onAddLogbook(row)}
                                            title="Tambah Log"
                                            className="h-9 w-9 p-0 rounded-xl text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
                                        >
                                            <Plus className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
