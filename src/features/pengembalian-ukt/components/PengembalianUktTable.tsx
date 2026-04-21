"use client";

import * as React from "react";
import {
    ChevronLeft,
    ChevronRight,
    Eye,
    FileText,
    Download,
} from "lucide-react";
import Link from "next/link";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import type { PengembalianUktItem } from "@/features/pengembalian-ukt/types";
import {
    formatDateId,
    getInitials,
    safeJsonParse,
} from "@/features/pengembalian-ukt/utils/format";

type MahasiswaData = {
    nim?: string;
    namaMahasiswa?: string;
    email?: string;
};

type ApprovedByData = {
    nama?: string;
};

export type PengembalianUktRow = {
    id: number;
    nim: string;
    nama: string;
    email: string;
    jenisPengembalian: string;
    tahunAkademik: string;
    periode: string;
    status: PengembalianUktItem["status"];
    approvedAt: string | null;
    approvedByName: string;
    createdAt: string | null;
    linkBuktiPengembalian: string | null;
};

interface PengembalianUktTableProps {
    items: PengembalianUktItem[];
    limit?: number;
    total: number;
    totalPage: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    isLoading?: boolean;
}

function mapItemToRow(item: PengembalianUktItem): PengembalianUktRow {
    const mahasiswa = safeJsonParse<MahasiswaData>(item.dataMahasiswa);
    const approvedBy = item.dataApprovedBy
        ? safeJsonParse<ApprovedByData>(item.dataApprovedBy)
        : null;

    return {
        id: item.id,
        nim: mahasiswa?.nim ?? "",
        nama: mahasiswa?.namaMahasiswa ?? "",
        email: mahasiswa?.email ?? "",
        jenisPengembalian: item.jenisPengembalian ?? "-",
        tahunAkademik: item.tahunAkademik ?? "-",
        periode: item.periode ?? "-",
        status: item.status,
        approvedAt: item.updatedAt ?? null,
        approvedByName: approvedBy?.nama ?? item.updatedByName ?? item.createdByName ?? "-",
        createdAt: item.createdAt ?? null,
        linkBuktiPengembalian: item.linkBuktiPengembalian ?? null,
    };
}

export function PengembalianUktTable({
    items,
    limit = 10,
    total,
    totalPage,
    currentPage,
    onPageChange,
    isLoading = false,
}: PengembalianUktTableProps) {
    const rows = React.useMemo(() => items.map(mapItemToRow), [items]);
    const displayTotal = total;
    const displayTotalPage = totalPage;

    return (
        <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 border-b border-slate-50">
                <div className="relative w-full md:w-96">
                    <FileText
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        size={16}
                    />
                    <Input
                        placeholder="Cari Pengembalian UKT"
                        className="pl-10 h-10 bg-slate-50 border-none rounded-xl focus-visible:ring-indigo-600/20 text-sm font-medium"
                    />
                </div>

                <div className="flex gap-2">
                    <div className="w-full md:w-48">
                        <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 block">
                            Jenis Pengembalian
                        </Label>
                        <Select>
                            <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white text-slate-600 h-9 text-sm">
                                <SelectValue placeholder="Semua" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="reguler">Reguler</SelectItem>
                                <SelectItem value="1">UKT 1</SelectItem>
                                <SelectItem value="2">UKT 2</SelectItem>
                                <SelectItem value="3">UKT 3</SelectItem>
                                <SelectItem value="4">UKT 4</SelectItem>
                                <SelectItem value="5">UKT 5</SelectItem>
                                <SelectItem value="6">UKT 6</SelectItem>
                                <SelectItem value="7">UKT 7</SelectItem>
                                <SelectItem value="8">UKT 8</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="w-full md:w-32">
                        <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 block">
                            Status
                        </Label>
                        <Select>
                            <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white text-slate-600 h-9 text-sm">
                                <SelectValue placeholder="Semua" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="menunggu">Menunggu</SelectItem>
                                <SelectItem value="disetujui">Disetujui</SelectItem>
                                <SelectItem value="ditolak">Ditolak</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>

            <Table>
                <TableHeader className="bg-slate-50/50">
                    <TableRow className="hover:bg-transparent border-slate-100">
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                            NIM
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                            Mahasiswa
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                            Jenis Pengembalian
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                            Tahun Akademik
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                            Periode
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">
                            Status
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                            Disetujui Oleh
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                            Dibuat
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                            Tindakan
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading ? (
                        [...Array(6)].map((_, i) => (
                            <TableRow
                                key={i}
                                className="hover:bg-transparent border-slate-50"
                            >
                                {[...Array(8)].map((_, j) => (
                                    <TableCell key={j} className="py-4">
                                        <div className="h-4 bg-slate-100 animate-pulse rounded" />
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    ) : rows.length === 0 ? (
                        <TableRow className="hover:bg-transparent">
                            <TableCell colSpan={9} className="py-12 text-center">
                                <div className="flex flex-col items-center justify-center gap-2">
                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center shadow-inner">
                                        <FileText className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-600">
                                        Belum Ada Data Pengembalian UKT
                                    </h3>
                                    <p className="text-sm text-slate-400 max-w-sm">
                                        Belum ada data pengembalian UKT yang ditemukan.
                                    </p>
                                </div>
                            </TableCell>
                        </TableRow>
                    ) : (
                        rows.map((row) => (
                            <TableRow
                                key={row.id}
                                className="hover:bg-slate-50/50 border-slate-50 transition-colors group"
                            >
                                <TableCell className="py-4 font-medium text-slate-700 tabular-nums">
                                    {row.nim}
                                </TableCell>
                                <TableCell className="py-4">
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-8 w-8 ring-2 ring-slate-100">
                                            <AvatarFallback className="bg-gradient-to-br from-indigo-500 to-pink-500 text-white font-bold text-[10px]">
                                                {getInitials(row.nama || "-")}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0">
                                            <div className="font-semibold text-slate-800 tracking-tight text-sm truncate">
                                                {row.nama}
                                            </div>
                                            <div className="text-[11px] font-semibold text-slate-400 truncate">
                                                {row.email}
                                            </div>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="py-4">
                                    <Badge
                                        variant="outline"
                                        className="text-[10px] font-semibold border-indigo-200 bg-indigo-50 text-indigo-700"
                                    >
                                        {row.jenisPengembalian}
                                    </Badge>
                                </TableCell>
                                <TableCell className="py-4 text-slate-600 text-sm font-medium">
                                    {row.tahunAkademik}
                                </TableCell>
                                <TableCell className="py-4 text-slate-600 text-sm font-medium">
                                    <Badge
                                        variant="outline"
                                        className="text-[10px] font-semibold border-slate-200 bg-slate-50 text-slate-700"
                                    >
                                        {row.periode}
                                    </Badge>
                                </TableCell>
                                <TableCell className="py-4 text-center">
                                    <Badge
                                        className={cn(
                                            "rounded-md px-3 py-1 text-[10px] font-bold shadow-none hover:bg-opacity-100 pointer-events-none",
                                            row.status === "Menunggu"
                                                ? "bg-blue-50 text-blue-600 border border-blue-100"
                                                : row.status === "Ditolak"
                                                  ? "bg-red-50 text-red-600 border border-red-100"
                                                  : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                        )}
                                    >
                                        {row.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="py-4 text-slate-600 text-sm">
                                    <div className="space-y-1">
                                        <div className="font-semibold text-slate-700">
                                            {row.approvedByName}
                                        </div>
                                        <div className="text-[11px] font-medium text-slate-400">
                                            {row.approvedAt
                                                ? formatDateId(row.approvedAt)
                                                : "-"}
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="py-4 text-slate-600 text-sm">
                                    <span className="font-semibold">
                                        {formatDateId(row.createdAt)}
                                    </span>
                                </TableCell>
                                <TableCell className="py-4 text-center">
                                    <div className="flex items-center justify-center gap-1.5">
                                        {row.linkBuktiPengembalian && (
                                            <Button
                                                asChild
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 w-8 p-0 hover:bg-emerald-50 hover:text-emerald-600 transition-colors rounded-lg"
                                                title="Download Bukti"
                                            >
                                                <a
                                                    href={row.linkBuktiPengembalian}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <Download size={16} />
                                                </a>
                                            </Button>
                                        )}
                                        <Button
                                            asChild
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 w-8 p-0 hover:bg-amber-50 hover:text-amber-600 transition-colors rounded-lg"
                                            title="Lihat Detail"
                                        >
                                            <Link href={`/layanan/pengembalian-ukt/${row.id}`}>
                                                <Eye size={16} />
                                            </Link>
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

            <div className="flex items-center justify-between p-4 border-t border-slate-100 bg-slate-50/30">
                <p className="text-sm text-slate-500 font-medium">
                    Menampilkan{" "}
                    <span className="font-bold text-slate-700">
                        {displayTotal === 0 ? 0 : (currentPage - 1) * limit + 1}
                    </span>{" "}
                    -{" "}
                    <span className="font-bold text-slate-700">
                        {Math.min(currentPage * limit, displayTotal)}
                    </span>{" "}
                    dari{" "}
                    <span className="font-bold text-slate-700">{displayTotal}</span>{" "}
                    data
                </p>

                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
                    >
                        <ChevronLeft size={14} />
                        Sebelumnya
                    </Button>

                    <div className="hidden md:flex items-center gap-1">
                        {Array.from({ length: displayTotalPage }, (_, i) => i + 1).map(
                            (page) => (
                                <Button
                                    key={page}
                                    variant={
                                        page === currentPage
                                            ? "default"
                                            : "outline"
                                    }
                                    size="sm"
                                    onClick={() => onPageChange(page)}
                                    className={cn(
                                        "rounded-lg font-bold text-xs min-w-[36px]",
                                        page === currentPage
                                            ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                                            : ""
                                    )}
                                >
                                    {page}
                                </Button>
                            )
                        )}
                    </div>

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                            onPageChange(
                                Math.min(displayTotalPage, currentPage + 1)
                            )
                        }
                        disabled={currentPage === displayTotalPage}
                        className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
                    >
                        Berikutnya
                        <ChevronRight size={14} />
                    </Button>
                </div>
            </div>
        </div>
    );
}
