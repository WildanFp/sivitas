"use client";

import * as React from "react";
import { GraduationCap, Calendar, Clock, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { UjianMahasiswaItem } from "../types/ujian";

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

interface UjianMahasiswaTableProps {
    data: UjianMahasiswaItem[];
    isLoading: boolean;
}

export function UjianMahasiswaTable({ data, isLoading }: UjianMahasiswaTableProps) {
    if (isLoading) {
        return (
            <div className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-hidden">
                <div className="p-12 flex flex-col items-center justify-center">
                    <div className="w-12 h-12 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4" />
                    <p className="text-sm font-bold text-slate-400">Memuat data ujian...</p>
                </div>
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                    <GraduationCap className="text-slate-300" size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Belum Ada Jadwal Ujian</h3>
                <p className="text-slate-500 text-sm mt-1 text-center">
                    Tidak ada jadwal ujian untuk ditampilkan.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-hidden">
            <Table>
                <TableHeader className="bg-slate-50">
                    <TableRow>
                        <TableHead className="text-[10px] font-black uppercase tracking-wider text-slate-500">Jenis Ujian</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-wider text-slate-500">Blok</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-wider text-slate-500">Tanggal &amp; Jam</TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-wider text-slate-500">Remedial</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((item, i) => (
                        <TableRow key={item.id ?? i} className="hover:bg-slate-50/50">
                            <TableCell className="align-top py-4">
                                <Badge variant="outline" className="bg-slate-50 border-slate-200 text-slate-600 font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full">
                                    {item.jenisUjian ?? "-"}
                                </Badge>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <span className="font-bold text-slate-900 text-sm block">
                                    {item.namaBlok ?? "-"}
                                </span>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2 text-sm text-slate-600">
                                        <Calendar size={14} className="text-slate-400 shrink-0" />
                                        {formatDate(item.tanggalUjian)}
                                    </div>
                                    {(item.jamMulai || item.jamSelesai) && (
                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                            <Clock size={12} className="text-slate-400 shrink-0" />
                                            {item.jamMulai ?? "-"} - {item.jamSelesai ?? "-"}
                                        </div>
                                    )}
                                </div>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <Badge
                                    variant={item.remedial ? "default" : "secondary"}
                                    className={cn(
                                        "text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full inline-flex items-center gap-1",
                                        item.remedial
                                            ? "bg-amber-50 text-amber-700 border-amber-200"
                                            : "bg-emerald-50 text-emerald-700 border-emerald-200"
                                    )}
                                >
                                    {item.remedial && <RefreshCw size={10} />}
                                    {item.remedial ? "Remedial" : "Reguler"}
                                </Badge>
                                {item.remediable && !item.remedial && (
                                    <span className="block text-[10px] text-slate-400 mt-1">Dapat remedial</span>
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
