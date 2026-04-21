"use client";

import * as React from "react";
import { TugasAkhirSeminar } from "../types";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, FileCheck } from "lucide-react";

const jenisConfig: Record<string, {
    color: string;
    bgColor: string;
    label: string;
}> = {
    usulan: {
        color: "text-indigo-600",
        bgColor: "bg-indigo-50",
        label: "Seminar Usulan",
    },
    hasil: {
        color: "text-teal-600",
        bgColor: "bg-teal-50",
        label: "Seminar Hasil",
    },
};

function formatTanggal(jadwal: string | undefined): string {
    if (!jadwal) return "-";
    try {
        return new Date(jadwal).toLocaleDateString("id-ID", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    } catch {
        return "-";
    }
}

function formatJam(jadwal: string | undefined): string {
    if (!jadwal) return "-";
    try {
        return new Date(jadwal).toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
        });
    } catch {
        return "-";
    }
}

function getStatusBadge(status: string) {
    const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
        terjadwal: { label: "Terjadwal", variant: "default" },
        selesai: { label: "Selesai", variant: "secondary" },
        dibatalkan: { label: "Dibatalkan", variant: "destructive" },
    };

    const config = statusMap[status] || { label: status, variant: "outline" as const };
    return (
        <Badge variant={config.variant} className="font-bold text-xs">
            {config.label}
        </Badge>
    );
}

export function JadwalSeminarTable({
    data,
    isLoading,
}: {
    data: TugasAkhirSeminar[];
    isLoading?: boolean;
}) {
    if (isLoading) {
        return (
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="h-16 bg-slate-100 rounded-2xl animate-pulse"
                        />
                    ))}
                </div>
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center">
                <Calendar className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-700 mb-2">
                    Belum Ada Jadwal Seminar
                </h3>
                <p className="text-xs font-semibold text-slate-400 max-w-sm mx-auto">
                    Jadwal seminar akan muncul di sini setelah pengajuan seminar disetujui oleh dosen pembimbing.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-slate-100 bg-white overflow-hidden shadow-sm">
            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-slate-50/50">
                        <TableHead className="font-bold text-xs uppercase tracking-wider text-slate-500">
                            Jenis Seminar
                        </TableHead>
                        <TableHead className="font-bold text-xs uppercase tracking-wider text-slate-500">
                            Tanggal
                        </TableHead>
                        <TableHead className="font-bold text-xs uppercase tracking-wider text-slate-500">
                            Jam
                        </TableHead>
                        <TableHead className="font-bold text-xs uppercase tracking-wider text-slate-500">
                            Ruangan
                        </TableHead>
                        <TableHead className="font-bold text-xs uppercase tracking-wider text-slate-500 text-center">
                            Status
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((row) => {
                        const config = jenisConfig[row.jenis] || jenisConfig.usulan;
                        return (
                            <TableRow
                                key={row.idTugasAkhirSeminar}
                                className="hover:bg-slate-50/50 transition-colors"
                            >
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${config.bgColor} ${config.color}`}>
                                            <FileCheck className="h-4 w-4" />
                                        </div>
                                        <span className="font-semibold text-sm text-slate-800">
                                            {config.label}
                                        </span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                        <Calendar className="h-4 w-4 text-slate-400" />
                                        {formatTanggal(row.jadwal)}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                        <Clock className="h-4 w-4 text-slate-400" />
                                        {formatJam(row.jadwal)}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                        <MapPin className="h-4 w-4 text-slate-400" />
                                        {row.ruangan ?? "-"}
                                    </div>
                                </TableCell>
                                <TableCell className="text-center">
                                    {getStatusBadge(row.status)}
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
}
