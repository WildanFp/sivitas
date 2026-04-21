"use client";

import * as React from "react";
import {
    Calendar,
    MapPin,
    Users,
    Eye,
    Pencil,
    Trash2,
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

interface Subject {
    id: string;
    code: string;
    name: string;
    teacher: string;
    sks: number;
    day: string;
    time: string;
    group: string;
    room: string;
}

interface MataKuliahTableProps {
    subjects: Subject[];
    onEdit?: (subject: Subject) => void;
    onDelete?: (id: string) => void;
}

export function MataKuliahTable({ subjects, onEdit, onDelete }: MataKuliahTableProps) {
    return (
        <div className="rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-500">
            <Table>
                <TableHeader className="bg-slate-50/50">
                    <TableRow className="hover:bg-transparent border-slate-100">
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 pl-6">
                            Mata Kuliah
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                            Jadwal & Ruang
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                            SKS
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                            Kelompok
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-right pr-6">
                            Aksi
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {subjects.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={5} className="h-24 text-center text-slate-500">
                                Tidak ada data mata kuliah ditemukan.
                            </TableCell>
                        </TableRow>
                    ) : (
                        subjects.map((subject) => (
                            <TableRow
                                key={subject.id}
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
                                                    {subject.code}
                                                </Badge>
                                            </div>
                                            <span className="font-bold text-slate-800 tracking-tight text-sm">
                                                {subject.name}
                                            </span>
                                            <span className="text-[10px] font-medium text-slate-400 mt-0.5 flex items-center gap-1">
                                                <Users size={10} className="text-slate-300" />
                                                {subject.teacher}
                                            </span>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="py-4">
                                    <div className="space-y-1.5">
                                        <div className="flex items-center gap-2 text-[11px] font-bold text-slate-600">
                                            <Calendar size={12} className="text-indigo-400" />
                                            {subject.day}, {subject.time}
                                        </div>
                                        <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
                                            <MapPin size={12} className="text-slate-300" />
                                            {subject.room}
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="py-4 text-center">
                                    <Badge
                                        variant="secondary"
                                        className="bg-indigo-50 text-indigo-600 border-none font-bold text-[10px] px-2 py-0.5 rounded-lg"
                                    >
                                        {subject.sks} SKS
                                    </Badge>
                                </TableCell>
                                <TableCell className="py-4 text-center">
                                    <span className="text-[11px] font-bold text-slate-600">
                                        {subject.group}
                                    </span>
                                </TableCell>
                                <TableCell className="py-4 text-right pr-6">
                                    <div className="flex items-center justify-end gap-1.5">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 w-8 p-0 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                                            title="Lihat Detail"
                                        >
                                            <Eye size={16} />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 w-8 p-0 hover:bg-amber-50 hover:text-amber-600 transition-colors"
                                            title="Edit"
                                            onClick={() => onEdit?.(subject)}
                                        >
                                            <Pencil size={16} />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 transition-colors"
                                            title="Hapus"
                                            onClick={() => onDelete?.(subject.id)}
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
