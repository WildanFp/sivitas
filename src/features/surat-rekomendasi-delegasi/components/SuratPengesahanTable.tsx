"use client";

import * as React from "react";
import {
    ChevronLeft,
    ChevronRight,
    Eye,
    Filter,
    Paperclip,
    Search,
} from "lucide-react";
import Link from "next/link";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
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
import type { SuratPengesahanItem } from "@/features/surat-rekomendasi-delegasi/types";

type MahasiswaData = {
    nim?: string;
    namaMahasiswa?: string;
    email?: string;
};

type ApprovedByData = {
    nama?: string;
};

export type SuratPengesahanRow = {
    id: number;
    nim: string;
    nama: string;
    email: string;
    jenisSurat: string;
    keterangan: string;
    waktuMulai: string | null;
    waktuSelesai: string | null;
    lokasiKegiatan: string | null;
    lampiranLink: string | null;
    status: string;
    approvedAt: string | null;
    approvedByName: string;
    createdAt: string;
    alasanPenolakan: string | null;
};

interface SuratPengesahanTableProps {
    items: SuratPengesahanItem[];
    limit?: number;
    total: number;
    totalPage: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    isLoading?: boolean;
}

function safeJsonParse<T>(value: string): T | null {
    try {
        return JSON.parse(value) as T;
    } catch {
        return null;
    }
}

function getInitials(name: string) {
    return name
        .split(" ")
        .filter(Boolean)
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}

function formatDateId(value: string | null) {
    if (!value) return "-";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "-";

    return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function getStatusLabel(status: string): string {
    switch (status) {
        case "1":
            return "Menunggu";
        case "2":
            return "Disetujui";
        case "0":
            return "Ditolak";
        default:
            return status;
    }
}

function mapItemToRow(item: SuratPengesahanItem): SuratPengesahanRow {
    const mahasiswa = safeJsonParse<MahasiswaData>(item.data_mahasiswa);
    const approvedBy = item.data_approved_by
        ? safeJsonParse<ApprovedByData>(item.data_approved_by)
        : null;

    return {
        id: item.id,
        nim: mahasiswa?.nim ?? "",
        nama: mahasiswa?.namaMahasiswa ?? "",
        email: mahasiswa?.email ?? "",
        jenisSurat: item.jenis_surat ?? "-",
        keterangan: item.keterangan ?? "-",
        waktuMulai: item.waktu_mulai,
        waktuSelesai: item.waktu_selesai,
        lokasiKegiatan: item.lokasi_kegiatan,
        lampiranLink: item.link_lampiran,
        status: getStatusLabel(item.status),
        approvedAt: item.approved_at,
        approvedByName: approvedBy?.nama ?? item.created_by_name ?? item.updated_by_name ?? "-",
        createdAt: item.created_at,
        alasanPenolakan: item.alasan_penolakan,
    };
}

export function SuratPengesahanTable({
    items,
    limit = 10,
    total,
    totalPage,
    currentPage,
    onPageChange,
    isLoading = false,
}: SuratPengesahanTableProps) {
    const [isFilterOpen, setIsFilterOpen] = React.useState(false);

    const rows = React.useMemo(() => items.map(mapItemToRow), [items]);

    return (
        <div>
            <div className="space-y-4 mb-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="relative w-full md:w-96">
                        <Search
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            size={16}
                        />
                        <Input
                            placeholder="Cari Surat Rekomendasi/Delegasi"
                            className="pl-9 h-10 bg-slate-50 border-none rounded-xl focus-visible:ring-indigo-600/20 text-sm font-medium"
                        />
                    </div>

                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setIsFilterOpen(!isFilterOpen)}
                        className={cn(
                            "h-9 w-9 border-slate-100 text-slate-400 rounded-xl transition-all",
                            isFilterOpen &&
                                "bg-indigo-50 text-indigo-600 border-indigo-100"
                        )}
                    >
                        <Filter size={16} />
                    </Button>
                </div>

                <Collapsible
                    open={isFilterOpen}
                    onOpenChange={setIsFilterOpen}
                >
                    <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down space-y-4">
                        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6 mt-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                        Tahun Akademik
                                    </Label>
                                    <Select>
                                        <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white text-slate-600 h-10">
                                            <SelectValue placeholder="Pilih Tahun Akademik" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="2025">2025</SelectItem>
                                            <SelectItem value="2024">2024</SelectItem>
                                            <SelectItem value="2023">2023</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                        Periode
                                    </Label>
                                    <Select>
                                        <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white text-slate-600 h-10">
                                            <SelectValue placeholder="Pilih Periode" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="ganjil">Ganjil</SelectItem>
                                            <SelectItem value="genap">Genap</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                        Status
                                    </Label>
                                    <Select>
                                        <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white text-slate-600 h-10">
                                            <SelectValue placeholder="Pilih Status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="1">Menunggu</SelectItem>
                                            <SelectItem value="2">Disetujui</SelectItem>
                                            <SelectItem value="0">Ditolak</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                        Jenis Surat
                                    </Label>
                                    <Select>
                                        <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white text-slate-600 h-10">
                                            <SelectValue placeholder="Pilih Jenis Surat" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="rekomendasi">Rekomendasi</SelectItem>
                                            <SelectItem value="delegasi">Delegasi</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-2">
                                <Button className="h-10 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-100 transition-all gap-2 border border-indigo-500">
                                    <Filter size={14} />
                                    Saring
                                </Button>
                            </div>
                        </div>
                    </CollapsibleContent>
                </Collapsible>
            </div>

            <div className="rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden">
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
                                Jenis Surat
                            </TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                                Waktu Kegiatan
                            </TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                                Lokasi
                            </TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                                Status
                            </TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                                Lampiran
                            </TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                                Disetujui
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
                                    {[...Array(9)].map((_, j) => (
                                        <TableCell key={j} className="py-4">
                                            <div className="h-4 bg-slate-100 animate-pulse rounded" />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : rows.length === 0 ? (
                            <TableRow className="hover:bg-transparent">
                                <TableCell
                                    colSpan={9}
                                    className="py-12 text-center"
                                >
                                    <div className="flex flex-col items-center justify-center gap-2">
                                        <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center shadow-inner">
                                            <Paperclip className="h-6 w-6" />
                                        </div>
                                        <h3 className="text-lg font-bold text-slate-600">
                                            Belum Ada Data Surat
                                        </h3>
                                        <p className="text-sm text-slate-400 max-w-sm">
                                            Belum ada data surat rekomendasi/delegasi yang ditemukan.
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
                                                <AvatarFallback className="bg-linear-to-br from-indigo-500 to-pink-500 text-white font-bold text-[10px]">
                                                    {getInitials(row.nama || "-")}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="min-w-0">
                                                <div className="font-semibold text-slate-800 tracking-tight text-sm truncate">
                                                    {row.nama}
                                                </div>
                                                <div className="text-[11px] font-medium text-slate-400 truncate">
                                                    {row.email}
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="py-4">
                                        <div className="space-y-1">
                                            <Badge
                                                variant="outline"
                                                className="text-[10px] font-semibold border-slate-200 bg-slate-50 text-slate-700"
                                            >
                                                {row.jenisSurat}
                                            </Badge>
                                            <p className="text-sm text-slate-600 line-clamp-1">
                                                {row.keterangan}
                                            </p>
                                            {row.status === "Ditolak" &&
                                            row.alasanPenolakan ? (
                                                <p className="text-[11px] font-semibold text-red-500 line-clamp-1">
                                                    {row.alasanPenolakan}
                                                </p>
                                            ) : null}
                                        </div>
                                    </TableCell>
                                    <TableCell className="py-4 text-slate-600 text-sm">
                                        <div className="space-y-1">
                                            <div className="font-semibold">
                                                {formatDateId(row.waktuMulai)}{" "}
                                                <span className="text-slate-300">
                                                    →
                                                </span>{" "}
                                                {formatDateId(row.waktuSelesai)}
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="py-4 text-slate-600 text-sm">
                                        <span className="font-medium">
                                            {row.lokasiKegiatan || "-"}
                                        </span>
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
                                    <TableCell className="py-4 text-center">
                                        {row.lampiranLink ? (
                                            <Button
                                                asChild
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 px-2 hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors rounded-lg"
                                            >
                                                <a
                                                    href={row.lampiranLink}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    title="Buka Lampiran"
                                                >
                                                    <Paperclip size={16} />
                                                </a>
                                            </Button>
                                        ) : (
                                            <span className="text-[11px] font-semibold text-slate-300">
                                                -
                                            </span>
                                        )}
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
                                            <Button
                                                asChild
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 w-8 p-0 hover:bg-amber-50 hover:text-amber-600 transition-colors rounded-lg"
                                                title="Lihat Detail"
                                            >
                                                <Link href={`/layanan/surat-rekomendasi-delegasi/${row.id}`}>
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
                            {total === 0 ? 0 : (currentPage - 1) * limit + 1}
                        </span>{" "}
                        -{" "}
                        <span className="font-bold text-slate-700">
                            {Math.min(currentPage * limit, total)}
                        </span>{" "}
                        dari{" "}
                        <span className="font-bold text-slate-700">{total}</span>{" "}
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
                            {Array.from({ length: totalPage }, (_, i) => i + 1).map(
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
                                    Math.min(totalPage, currentPage + 1)
                                )
                            }
                            disabled={currentPage === totalPage}
                            className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
                        >
                            Berikutnya
                            <ChevronRight size={14} />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
