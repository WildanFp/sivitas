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

const jenisMap: Record<string, string> = {
    usulan: "Seminar Usulan",
    hasil: "Seminar Hasil",
};

export function SeminarTable({
    data,
    isLoading,
}: {
    data: TugasAkhirSeminar[];
    isLoading?: boolean;
}) {
    if (isLoading) {
        return (
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-12 bg-slate-100 rounded animate-pulse dark:bg-slate-800" />
                    ))}
                </div>
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="rounded-xl border border-slate-200 bg-white p-12 text-center dark:border-slate-800 dark:bg-slate-900">
                <p className="text-slate-500">Belum ada pengajuan seminar</p>
                <p className="text-xs text-slate-400 mt-1">Pilih judul di atas untuk mengajukan seminar</p>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-slate-900">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Jenis</TableHead>
                        <TableHead>Ruangan</TableHead>
                        <TableHead>Jadwal</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((row) => (
                        <TableRow key={row.idTugasAkhirSeminar}>
                            <TableCell className="font-medium">
                                {jenisMap[row.jenis] ?? row.jenis}
                            </TableCell>
                            <TableCell>{row.ruangan ?? "-"}</TableCell>
                            <TableCell>{row.jadwal ? new Date(row.jadwal).toLocaleString("id-ID") : "-"}</TableCell>
                            <TableCell>
                                <Badge variant="outline">{row.status}</Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
