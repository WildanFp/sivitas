"use client";

import * as React from "react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import {
    CalendarIcon,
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
import { Calendar } from "@/components/ui/calendar";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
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
import type { IzinItem } from "@/features/layanan-izin/types";

type MahasiswaData = {
    nim?: string;
    namaMahasiswa?: string;
    email?: string;
};

type ApprovedByData = {
    nama?: string;
};

export type IzinRow = {
    id: string;
    nim: string;
    nama: string;
    email: string;
    jenisIjin: string;
    keterangan: string;
    ijinMulai: string;
    ijinBerakhir: string;
    lampiranLink: string | null;
    status: IzinItem["status"];
    approvedAt: string | null;
    approvedByName: string;
    createdAt: string;
    alasanPenolakan: string | null;
};

interface IzinTableProps {
    items: IzinItem[];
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

function mapItemToRow(item: IzinItem): IzinRow {
    const mahasiswa = safeJsonParse<MahasiswaData>(item.dataMahasiswa);
    const approvedBy = item.dataApprovedBy
        ? safeJsonParse<ApprovedByData>(item.dataApprovedBy)
        : null;

    return {
        id: item.id,
        nim: mahasiswa?.nim ?? "",
        nama: mahasiswa?.namaMahasiswa ?? "",
        email: mahasiswa?.email ?? "",
        jenisIjin: item.jenisIjin,
        keterangan: item.keterangan,
        ijinMulai: item.ijinMulai,
        ijinBerakhir: item.ijinBerakhir,
        lampiranLink: item.lampiranLink,
        status: item.status,
        approvedAt: item.approvedAt,
        approvedByName: approvedBy?.nama ?? item.createdByName ?? "-",
        createdAt: item.createdAt,
        alasanPenolakan: item.alasanPenolakan,
    };
}

export function IzinTable({
    items,
    limit = 10,
    total,
    totalPage,
    currentPage,
    onPageChange,
    isLoading = false,
}: IzinTableProps) {
    const [isFilterOpen, setIsFilterOpen] = React.useState(false);
    const [tanggalMulai, setTanggalMulai] = React.useState<Date | undefined>();
    const [tanggalAkhir, setTanggalAkhir] = React.useState<Date | undefined>();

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
                            placeholder="Cari Izin"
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
                                        Tanggal Mulai
                                    </Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className={cn(
                                                    "w-full justify-start text-left font-normal rounded-xl border-slate-100 h-10 bg-white",
                                                    !tanggalMulai &&
                                                        "text-slate-400"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4 text-slate-400" />
                                                {tanggalMulai ? (
                                                    format(
                                                        tanggalMulai,
                                                        "dd/MM/yyyy",
                                                        { locale: id }
                                                    )
                                                ) : (
                                                    <span>mm/dd/yyyy</span>
                                                )}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent
                                            className="w-auto p-0 rounded-2xl border-slate-100 shadow-xl"
                                            align="start"
                                        >
                                            <Calendar
                                                mode="single"
                                                selected={tanggalMulai}
                                                onSelect={setTanggalMulai}
                                                initialFocus
                                                className="rounded-2xl"
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                        Tanggal Akhir
                                    </Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className={cn(
                                                    "w-full justify-start text-left font-normal rounded-xl border-slate-100 h-10 bg-white",
                                                    !tanggalAkhir &&
                                                        "text-slate-400"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4 text-slate-400" />
                                                {tanggalAkhir ? (
                                                    format(
                                                        tanggalAkhir,
                                                        "dd/MM/yyyy",
                                                        { locale: id }
                                                    )
                                                ) : (
                                                    <span>mm/dd/yyyy</span>
                                                )}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent
                                            className="w-auto p-0 rounded-2xl border-slate-100 shadow-xl"
                                            align="start"
                                        >
                                            <Calendar
                                                mode="single"
                                                selected={tanggalAkhir}
                                                onSelect={setTanggalAkhir}
                                                initialFocus
                                                className="rounded-2xl"
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                        Jenis Izin
                                    </Label>
                                    <Select>
                                        <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white text-slate-600 h-10">
                                            <SelectValue placeholder="Pilih Jenis Izin" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="sakit">
                                                Sakit
                                            </SelectItem>
                                            <SelectItem value="kedukaan">
                                                Kedukaan
                                            </SelectItem>
                                            <SelectItem value="lomba">
                                                Lomba
                                            </SelectItem>
                                            <SelectItem value="lainnya">
                                                Lainnya
                                            </SelectItem>
                                            <SelectItem value="cuti">
                                                Cuti
                                            </SelectItem>
                                            <SelectItem value="ijin-keluar-kota">
                                                Ijin Keluar Kota
                                            </SelectItem>
                                            <SelectItem value="ijin-akademik">
                                                Ijin Akademik
                                            </SelectItem>
                                            <SelectItem value="ijin-tidak-masuk">
                                                Ijin Tidak Masuk Kuliah
                                            </SelectItem>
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
                                            <SelectItem value="menunggu">
                                                Pengajuan
                                            </SelectItem>
                                            <SelectItem value="disetujui">
                                                Disetujui
                                            </SelectItem>
                                            <SelectItem value="ditolak">
                                                Ditolak
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                        Sorting Data
                                    </Label>
                                    <Select>
                                        <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white text-slate-600 h-10">
                                            <SelectValue placeholder="Z - A" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="asc">
                                                A - Z
                                            </SelectItem>
                                            <SelectItem value="desc">
                                                Z - A
                                            </SelectItem>
                                            <SelectItem value="newest">
                                                Terbaru
                                            </SelectItem>
                                            <SelectItem value="oldest">
                                                Terlama
                                            </SelectItem>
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
                                Jenis Izin
                            </TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                                Periode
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
                                    {[...Array(8)].map((_, j) => (
                                        <TableCell key={j} className="py-4">
                                            <div className="h-4 bg-slate-100 animate-pulse rounded" />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : rows.length === 0 ? (
                            <TableRow className="hover:bg-transparent">
                                <TableCell
                                    colSpan={8}
                                    className="py-12 text-center"
                                >
                                    <div className="flex flex-col items-center justify-center gap-2">
                                        <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center shadow-inner">
                                            <Paperclip className="h-6 w-6" />
                                        </div>
                                        <h3 className="text-lg font-bold text-slate-600">
                                            Belum Ada Data Izin
                                        </h3>
                                        <p className="text-sm text-slate-400 max-w-sm">
                                            Belum ada data izin yang ditemukan.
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
                                                {row.jenisIjin}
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
                                                {formatDateId(row.ijinMulai)}{" "}
                                                <span className="text-slate-300">
                                                    →
                                                </span>{" "}
                                                {formatDateId(row.ijinBerakhir)}
                                            </div>
                                        </div>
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
                                                <Link href={`/layanan/izin/${row.id}`}>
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

