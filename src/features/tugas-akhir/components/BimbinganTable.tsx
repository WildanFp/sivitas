"use client";

import * as React from "react";
import { TugasAkhirBimbingan } from "../types";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Pencil, Trash2, Calendar, User, FileText, CheckCircle2, Clock, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

function formatTanggal(tanggal: string | undefined): string {
    if (!tanggal) return "-";
    try {
        const d = new Date(tanggal);
        return d.toLocaleDateString("id-ID", {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    } catch {
        return tanggal;
    }
}

function getStatusBadge(tanggal: string | undefined) {
    if (!tanggal) return null;

    try {
        const d = new Date(tanggal);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        d.setHours(0, 0, 0, 0);
        const isSelesai = d <= today;

        return (
            <Badge
                variant="secondary"
                className={cn(
                    "font-bold text-xs border",
                    isSelesai
                        ? "bg-green-50 text-green-600 border-green-100 hover:bg-green-100"
                        : "bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100"
                )}
            >
                {isSelesai ? (
                    <>
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        Selesai
                    </>
                ) : (
                    <>
                        <Clock className="h-3 w-3 mr-1" />
                        Terjadwal
                    </>
                )}
            </Badge>
        );
    } catch {
        return null;
    }
}

export function BimbinganTable({
    data,
    isLoading,
    onEdit,
    onDelete,
}: {
    data: TugasAkhirBimbingan[];
    isLoading?: boolean;
    onEdit?: (item: TugasAkhirBimbingan) => void;
    onDelete?: (item: TugasAkhirBimbingan) => void;
}) {
    if (isLoading) {
        return (
            <Card className="rounded-2xl border-slate-100 shadow-sm">
                <CardContent className="p-6">
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="h-16 bg-slate-100 rounded-2xl animate-pulse"
                            />
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (data.length === 0) {
        return (
            <Card className="rounded-2xl border-slate-100 shadow-sm">
                <CardContent className="p-12 text-center">
                    <div className="flex flex-col items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-50">
                            <FileText className="h-8 w-8 text-slate-300" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-lg font-bold text-slate-800">
                                Belum Ada Data Bimbingan
                            </h3>
                            <p className="text-xs font-semibold text-slate-400 max-w-sm mx-auto leading-relaxed">
                                Riwayat bimbingan dengan dosen pembimbing akan ditampilkan di sini.
                                Silakan tambah bimbingan baru untuk memulai.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-slate-50/50 border-b border-slate-100">
                        <TableHead className="font-bold text-xs uppercase tracking-wider text-slate-500 py-4">
                            Tanggal
                        </TableHead>
                        <TableHead className="font-bold text-xs uppercase tracking-wider text-slate-500 py-4">
                            Dosen Pembimbing
                        </TableHead>
                        <TableHead className="font-bold text-xs uppercase tracking-wider text-slate-500 py-4">
                            Materi
                        </TableHead>
                        <TableHead className="font-bold text-xs uppercase tracking-wider text-slate-500 py-4">
                            Status
                        </TableHead>
                        {(onEdit || onDelete) && (
                            <TableHead className="font-bold text-xs uppercase tracking-wider text-slate-500 py-4 w-[100px] text-center">
                                Aksi
                            </TableHead>
                        )}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((row, index) => (
                        <TableRow
                            key={row.idTugasAkhirBimbingan}
                            className={cn(
                                "hover:bg-slate-50/50 transition-colors border-b border-slate-50 last:border-b-0",
                                index === 0 && "border-t-0"
                            )}
                        >
                            <TableCell className="py-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 shadow-inner">
                                        <Calendar className="h-4 w-4" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-slate-800">
                                            {formatTanggal(row.tanggal)}
                                        </p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell className="py-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600 shadow-inner">
                                        <User className="h-4 w-4" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium text-slate-800">
                                            {row.namaDosen ?? "-"}
                                        </p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell className="py-4">
                                <div className="flex items-start gap-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-pink-50 text-pink-600 shadow-inner">
                                        <FileText className="h-4 w-4" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium text-slate-700 line-clamp-2 leading-snug">
                                            {row.materi}
                                        </p>
                                        {row.saran && (
                                            <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                                                Saran: {row.saran}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell className="py-4">
                                {getStatusBadge(row.tanggal)}
                            </TableCell>
                            {(onEdit || onDelete) && (
                                <TableCell className="py-4">
                                    <div className="flex gap-1 justify-center">
                                        {onEdit && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                                                onClick={() => onEdit(row)}
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                        )}
                                        {onDelete && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 hover:bg-red-50 hover:text-red-600 transition-colors"
                                                onClick={() => onDelete(row)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        )}
                                    </div>
                                </TableCell>
                            )}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Card>
    );
}
