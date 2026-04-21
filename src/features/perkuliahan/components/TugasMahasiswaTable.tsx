"use client";

import * as React from "react";
import { FileText, Users, Calendar, FileSearch } from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { TugasMahasiswaItem } from "../types/tugas";

function formatSemester(semester: number): string {
    if (semester <= 0) return "-";
    const yearOffset = Math.floor((semester - 1) / 2);
    const year = 2020 + yearOffset;
    const isGanjil = semester % 2 === 1;
    return `${isGanjil ? "Ganjil" : "Genap"} ${year}/${year + 1}`;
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

interface TugasMahasiswaTableProps {
    data: TugasMahasiswaItem[];
    isLoading: boolean;
    onAction?: (item: TugasMahasiswaItem) => void;
}

export function TugasMahasiswaTable({ data, isLoading, onAction }: TugasMahasiswaTableProps) {
    if (isLoading) {
        return (
            <div className="rounded-xl border border-slate-200 overflow-hidden">
                <div className="p-12 flex flex-col items-center justify-center">
                    <div className="w-12 h-12 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4" />
                    <p className="text-sm font-bold text-slate-400">Memuat data tugas...</p>
                </div>
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                    <FileText className="text-slate-300" size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Belum Ada Tugas</h3>
                <p className="text-slate-500 text-sm mt-1 text-center">
                    Tidak ada tugas atau projek untuk ditampilkan.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-slate-200 overflow-hidden">
            <Table>
                <TableHeader className="bg-slate-50">
                    <TableRow>
                        <TableHead className="font-bold text-slate-700">Blok / Topik</TableHead>
                        <TableHead className="font-bold text-slate-700">Jenis Tugas</TableHead>
                        <TableHead className="font-bold text-slate-700">Batas Pengumpulan</TableHead>
                        <TableHead className="font-bold text-slate-700">Anggota Kelompok</TableHead>
                        <TableHead className="font-bold text-slate-700">Nilai</TableHead>
                        <TableHead className="font-bold text-slate-700 text-center w-16">Tindakan</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((item) => (
                        <TableRow key={item.idBloktugas ?? item.idKelompok ?? Math.random()} className="hover:bg-slate-50/50">
                            <TableCell className="align-top py-4">
                                <div className="space-y-1">
                                    <span className="font-bold text-slate-900 text-sm">
                                        {item.kodeBlok ?? "-"}
                                    </span>
                                    <p className="text-xs text-slate-500 line-clamp-2">
                                        {item.topikKuliah ?? item.deskripsiTugas ?? "-"}
                                    </p>
                                </div>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <Badge variant="outline" className="bg-slate-50 border-slate-200 text-slate-600 font-bold">
                                    {item.jenisTugas ?? "Tugas"}
                                </Badge>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                    <Calendar size={14} className="text-slate-400 shrink-0" />
                                    {formatDate(item.targetSelesai)}
                                    {item.jamTargetSelesai && (
                                        <span className="text-xs text-slate-400">
                                            {item.jamTargetSelesai}
                                        </span>
                                    )}
                                </div>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                {item.kelompok && item.kelompok.length > 0 ? (
                                    <div className="flex items-center gap-1.5">
                                        <Users size={14} className="text-slate-400 shrink-0" />
                                        <span className="text-sm text-slate-600">
                                            {item.kelompok.length} anggota
                                        </span>
                                    </div>
                                ) : (
                                    <span className="text-sm text-slate-400">Individu</span>
                                )}
                            </TableCell>
                            <TableCell className="align-top py-4">
                                {item.nilai != null ? (
                                    <span className="font-bold text-indigo-600">{item.nilai}</span>
                                ) : (
                                    <span className="text-slate-400">-</span>
                                )}
                            </TableCell>
                            <TableCell className="align-top py-4 text-center">
                                {onAction && (
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => onAction(item)}
                                        title="Lihat detail"
                                        className="h-9 w-9 text-indigo-600 hover:bg-indigo-50"
                                    >
                                        <FileSearch size={18} />
                                    </Button>
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
