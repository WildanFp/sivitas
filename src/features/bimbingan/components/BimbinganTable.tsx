"use client";

import * as React from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { JadwalBimbingan } from "../types";
import { Skeleton } from "@/components/ui/skeleton";

function formatDate(d: string): string {
    if (!d) return "-";
    try {
        const date = new Date(d);
        return date.toLocaleDateString("id-ID", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    } catch {
        return d;
    }
}

function getStatusLabel(status: number): string {
    switch (status) {
        case 0:
            return "Menunggu";
        case 1:
            return "Disetujui";
        case 2:
            return "Ditolak";
        case 3:
            return "Selesai";
        default:
            return "Unknown";
    }
}

function getStatusVariant(status: number): "default" | "secondary" | "destructive" | "outline" {
    switch (status) {
        case 0:
            return "secondary";
        case 1:
            return "default";
        case 2:
            return "destructive";
        case 3:
            return "outline";
        default:
            return "outline";
    }
}

interface BimbinganTableProps {
    data: JadwalBimbingan[];
    isLoading: boolean;
}

export function BimbinganTable({ data, isLoading }: BimbinganTableProps) {
    if (isLoading) {
        return (
            <div className="rounded-2xl border border-slate-100 bg-white overflow-hidden">
                <Skeleton className="h-12 w-full" />
                {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                ))}
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center">
                <p className="text-slate-500 font-medium">
                    Belum ada jadwal bimbingan. Klik &quot;Ajukan Bimbingan&quot; untuk membuat pengajuan.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
            <Table>
                <TableHeader className="bg-slate-50/50">
                    <TableRow className="hover:bg-transparent border-slate-100">
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                            Tanggal
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                            Waktu
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                            Dosen
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                            Topik / Deskripsi
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                            Status
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((row) => (
                        <TableRow
                            key={row.idJadwalBimbingan}
                            className="hover:bg-slate-50/50 border-slate-50"
                        >
                            <TableCell className="py-4">
                                <span className="text-sm font-medium text-slate-800">
                                    {formatDate(row.tanggalBimbingan)}
                                </span>
                            </TableCell>
                            <TableCell className="py-4">
                                <span className="text-sm text-slate-600">
                                    {row.jamMulai} - {row.jamSelesai}
                                </span>
                            </TableCell>
                            <TableCell className="py-4">
                                <span className="text-sm font-medium text-slate-800">
                                    {row.namaDosen ?? "-"}
                                </span>
                            </TableCell>
                            <TableCell className="py-4 max-w-[200px]">
                                <span className="text-sm text-slate-600 line-clamp-2">
                                    {row.masalah || row.deskripsi || "-"}
                                </span>
                            </TableCell>
                            <TableCell className="py-4 text-center">
                                <Badge variant={getStatusVariant(row.status)}>
                                    {getStatusLabel(row.status)}
                                </Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
