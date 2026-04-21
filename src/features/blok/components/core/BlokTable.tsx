"use client";

import * as React from "react";
import {
    Calendar,
    Users,
    Eye,
    Pencil,
    Trash2,
    BookOpen,
} from "lucide-react";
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
import { Button } from "@/components/ui/button";
import { AkademikBlok } from "../../types";

interface BlokTableProps {
    bloks: AkademikBlok[];
    onDetail?: (blok: AkademikBlok) => void;
    onDelete?: (id: string | number) => void;
}

export function BlokTable({ bloks, onDetail, onDelete }: BlokTableProps) {
    return (
        <div className="rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-500">
            <Table>
                <TableHeader className="bg-slate-50/50">
                    <TableRow className="hover:bg-transparent border-slate-100">
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 pl-6">
                            Blok Akademik
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                            Koordinator
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                            Semester
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                            Tahun
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-right pr-6">
                            Aksi
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {bloks.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center text-slate-500">
                                Tidak ada data blok akademik ditemukan.
                            </TableCell>
                        </TableRow>
                    ) : (
                        bloks.map((blok) => (
                            <TableRow
                                key={blok.idBlok}
                                className="hover:bg-slate-50/50 border-slate-50 transition-colors group"
                            >
                                <TableCell className="py-4 pl-6">
                                    <div className="flex items-center gap-3">
                                        <div className="flex flex-col">
                                            <div className="flex items-center gap-2 mb-1">
                                                <Badge
                                                    variant="outline"
                                                    className="font-bold text-[10px] px-2 py-0.5 rounded-lg border-slate-200 text-slate-600 bg-slate-50"
                                                >
                                                    {blok.kodeBlok}
                                                </Badge>
                                            </div>
                                            <span className="font-bold text-slate-800 tracking-tight text-sm">
                                                {blok.namaBlok}
                                            </span>
                                            {blok.idsSekretaris && (
                                                <span className="text-[10px] font-medium text-slate-400 mt-0.5 flex items-center gap-1">
                                                    Sekretaris ID: {blok.idsSekretaris}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="py-4">
                                    <div className="flex items-center gap-2 text-[11px] font-medium text-slate-600">
                                        <Users size={12} className="text-slate-300" />
                                        {blok.namaDosen || "-"}
                                    </div>
                                </TableCell>
                                <TableCell className="py-4 text-center">
                                    <Badge
                                        variant="secondary"
                                        className="bg-indigo-50 text-indigo-600 border-none font-bold text-[10px] px-2 py-0.5 rounded-lg"
                                    >
                                        SEM {blok.semester}
                                    </Badge>
                                </TableCell>
                                <TableCell className="py-4 text-center">
                                    <span className="text-[11px] font-bold text-slate-600">
                                        {blok.tahunAkademik}
                                    </span>
                                </TableCell>
                                <TableCell className="py-4 text-right pr-6">
                                    <div className="flex items-center justify-end gap-1.5">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 w-8 p-0 hover:bg-slate-50 hover:text-indigo-600 transition-colors"
                                            title="Detail"
                                            onClick={() => onDetail?.(blok)}
                                        >
                                            <Eye size={16} />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 transition-colors"
                                            title="Hapus"
                                            onClick={() => onDelete?.(blok.idBlok)}
                                        >
                                            <Trash2 size={16} />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
