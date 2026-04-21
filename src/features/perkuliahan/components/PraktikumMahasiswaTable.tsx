"use client";

import * as React from "react";
import { Beaker, MapPin, Calendar, User } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { PraktikumMahasiswaItem } from "../types/praktikum";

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

function formatStatus(status?: string): string {
    if (!status) return "-";
    const map: Record<string, string> = {
        checkin: "Check-in",
        done: "Selesai",
        absen: "Absen",
    };
    return map[status] ?? status;
}

interface PraktikumMahasiswaTableProps {
    data: PraktikumMahasiswaItem[];
    isLoading: boolean;
}

export function PraktikumMahasiswaTable({ data, isLoading }: PraktikumMahasiswaTableProps) {
    if (isLoading) {
        return (
            <div className="rounded-2xl border border-slate-100 overflow-hidden bg-white">
                <div className="p-12 flex flex-col items-center justify-center">
                    <div className="w-12 h-12 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4" />
                    <p className="text-sm font-bold text-slate-400">Memuat data praktikum...</p>
                </div>
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                    <Beaker className="text-slate-300" size={32} />
                </div>
                <h3 className="text-lg font-black text-slate-800 tracking-tight">Belum Ada Jadwal Praktikum</h3>
                <p className="text-slate-500 text-sm mt-1 text-center font-medium">
                    Tidak ada jadwal praktikum untuk ditampilkan.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-slate-100 overflow-hidden bg-white shadow-sm">
            <Table>
                <TableHeader className="bg-slate-50">
                    <TableRow>
                        <TableHead className="font-bold text-slate-700 text-xs uppercase tracking-wider">Topik</TableHead>
                        <TableHead className="font-bold text-slate-700 text-xs uppercase tracking-wider">Tanggal & Jam</TableHead>
                        <TableHead className="font-bold text-slate-700 text-xs uppercase tracking-wider">Lokasi</TableHead>
                        <TableHead className="font-bold text-slate-700 text-xs uppercase tracking-wider">Dosen</TableHead>
                        <TableHead className="font-bold text-slate-700 text-xs uppercase tracking-wider">Kelas</TableHead>
                        <TableHead className="font-bold text-slate-700 text-xs uppercase tracking-wider">Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((item, i) => (
                        <TableRow key={i} className="hover:bg-slate-50/50 transition-colors">
                            <TableCell className="align-top py-4">
                                <span className="font-bold text-slate-800 text-sm">
                                    {item.topik ?? item.topikKuliah ?? "-"}
                                </span>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                                        <Calendar size={14} className="text-slate-400 shrink-0" />
                                        {formatDate(item.tanggal)}
                                    </div>
                                    {(item.jamMulai || item.jamSelesai) && (
                                        <span className="text-xs text-slate-500 font-medium">
                                            {item.jamMulai ?? "-"} - {item.jamSelesai ?? "-"}
                                        </span>
                                    )}
                                </div>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                                    <MapPin size={14} className="text-slate-400 shrink-0" />
                                    {item.lokasi ?? item.namaLokasi ?? "-"}
                                </div>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                                    <User size={14} className="text-slate-400 shrink-0" />
                                    {item.namaDosen ?? "-"}
                                </div>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <span className="text-sm font-medium text-slate-600">
                                    {item.kodeKelas ?? "-"}
                                </span>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <Badge
                                    variant="outline"
                                    className={
                                        item.status === "done"
                                            ? "bg-emerald-50 text-emerald-700 border-emerald-200 font-bold text-[10px] uppercase tracking-wider"
                                            : item.status === "checkin"
                                              ? "bg-amber-50 text-amber-700 border-amber-200 font-bold text-[10px] uppercase tracking-wider"
                                              : "bg-slate-50 text-slate-600 border-slate-200 font-bold text-[10px] uppercase tracking-wider"
                                    }
                                >
                                    {formatStatus(item.status)}
                                </Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
