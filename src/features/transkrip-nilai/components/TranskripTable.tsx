"use client";

import * as React from "react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import {
    ChevronLeft,
    ChevronRight,
    Eye,
    Download,
    FileText,
    Search,
    Filter,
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
import type { TranskripItem } from "@/features/transkrip-nilai/types";

type MahasiswaData = {
    nim?: string;
    namaMahasiswa?: string;
    email?: string;
};

type ApprovedByData = {
    nama?: string;
};

export type TranskripRow = {
    id: number;
    nim: string;
    nama: string;
    email: string;
    periode: string;
    tahunAkademik: string;
    kepentinganUntuk: string;
    status: TranskripItem["status"];
    fileLampiran: string | null;
    fileDokumen: string | null;
    approvedAt: string | null;
    approvedByName: string;
    createdAt: string | null | undefined;
};

interface TranskripTableProps {
    items: TranskripItem[];
    limit?: number;
    total: number;
    totalPage: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    isLoading?: boolean;
    onFilterChange?: (filters: { search?: string; tahunAkademik?: string; periode?: string; status?: string }) => void;
}

function safeJsonParse<T>(value: string | null | undefined): T | null {
    if (!value) return null;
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

function formatDateId(value: string | null | undefined) {
    if (!value) return "-";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "-";

    return format(date, "dd MMM yyyy", { locale: id });
}

function mapItemToRow(item: TranskripItem): TranskripRow {
    const mahasiswa = safeJsonParse<MahasiswaData>(item.dataMahasiswa);
    const approvedBy = item.dataApprovedBy
        ? safeJsonParse<ApprovedByData>(item.dataApprovedBy)
        : null;

    return {
        id: item.id,
        nim: mahasiswa?.nim ?? "-",
        nama: mahasiswa?.namaMahasiswa ?? "-",
        email: mahasiswa?.email ?? "-",
        periode: item.periode ?? "-",
        tahunAkademik: item.tahunAkademik ?? "-",
        kepentinganUntuk: item.kepentinganUntuk ?? "-",
        status: item.status,
        fileLampiran: item.fileLampiran || item.fileSuratApproval || null,
        fileDokumen: item.fileDokumen || null,
        approvedAt: item.updatedAt ?? null,
        approvedByName: approvedBy?.nama ?? item.updatedByName ?? item.createdByName ?? "-",
        createdAt: item.createdAt ?? null,
    };
}

export function TranskripTable({
    items,
    limit = 10,
    total,
    totalPage,
    currentPage,
    onPageChange,
    isLoading = false,
    onFilterChange,
}: TranskripTableProps) {
    const [isFilterOpen, setIsFilterOpen] = React.useState(false);
    const [searchInput, setSearchInput] = React.useState("");
    const [filters, setFilters] = React.useState({
        tahunAkademik: "",
        periode: "",
        status: "",
    });

    const rows = React.useMemo(() => items.map(mapItemToRow), [items]);
    const displayTotal = total;
    const displayTotalPage = totalPage;

    const handleSearch = (value: string) => {
        setSearchInput(value);
        onFilterChange?.({
            ...filters,
            search: value || undefined,
        });
    };

    const handleFilterChange = (key: string, value: string) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
        onFilterChange?.({
            ...newFilters,
            search: searchInput || undefined,
        });
    };

    const handleClearFilters = () => {
        const cleared = { tahunAkademik: "", periode: "", status: "" };
        setFilters(cleared);
        setSearchInput("");
        onFilterChange?.({
            ...cleared,
            search: undefined,
        });
    };

    const handleDownload = (url: string | null, filename: string) => {
        if (!url) return;
        window.open(url, "_blank");
    };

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
                            placeholder="Cari Transkrip Nilai"
                            value={searchInput}
                            onChange={(e) => handleSearch(e.target.value)}
                            className="pl-9 h-10 bg-slate-50 border-none rounded-xl focus-visible:ring-indigo-600/20 text-sm font-medium"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleClearFilters}
                            disabled={!searchInput && !filters.tahunAkademik && !filters.periode && !filters.status}
                            className="rounded-xl border-slate-100 text-slate-600 font-bold text-xs h-10"
                        >
                            Reset Filter
                        </Button>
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
                </div>

                <Collapsible
                    open={isFilterOpen}
                    onOpenChange={setIsFilterOpen}
                >
                    <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down space-y-4">
                        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6 mt-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                        Tahun Akademik
                                    </Label>
                                    <Select
                                        value={filters.tahunAkademik}
                                        onValueChange={(value) => handleFilterChange("tahunAkademik", value)}
                                    >
                                        <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white text-slate-600 h-10">
                                            <SelectValue placeholder="Pilih Tahun" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="2025">2025</SelectItem>
                                            <SelectItem value="2024">2024</SelectItem>
                                            <SelectItem value="2023">2023</SelectItem>
                                            <SelectItem value="2022">2022</SelectItem>
                                            <SelectItem value="2021">2021</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                        Periode
                                    </Label>
                                    <Select
                                        value={filters.periode}
                                        onValueChange={(value) => handleFilterChange("periode", value)}
                                    >
                                        <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white text-slate-600 h-10">
                                            <SelectValue placeholder="Pilih Periode" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="ganjil">Ganjil</SelectItem>
                                            <SelectItem value="genap">Genap</SelectItem>
                                            <SelectItem value="pendek">Pendek</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                        Status
                                    </Label>
                                    <Select
                                        value={filters.status}
                                        onValueChange={(value) => handleFilterChange("status", value)}
                                    >
                                        <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white text-slate-600 h-10">
                                            <SelectValue placeholder="Pilih Status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Menunggu">Menunggu</SelectItem>
                                            <SelectItem value="Disetujui">Disetujui</SelectItem>
                                            <SelectItem value="Ditolak">Ditolak</SelectItem>
                                            <SelectItem value="Dokumen Disetujui">Dokumen Disetujui</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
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
                                Tanggal Pengajuan
                            </TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                                NIM
                            </TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                                Mahasiswa
                            </TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                                Tahun Akademik
                            </TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                                Periode
                            </TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                                Kepentingan
                            </TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-center">
                                Status
                            </TableHead>
                            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                                File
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
                                            <FileText className="h-6 w-6" />
                                        </div>
                                        <h3 className="text-lg font-bold text-slate-600">
                                            Belum Ada Data Transkrip
                                        </h3>
                                        <p className="text-sm text-slate-400 max-w-sm">
                                            Belum ada pengajuan transkrip nilai sementara yang ditemukan.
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
                                    <TableCell className="py-4 text-slate-600 text-sm font-medium">
                                        {formatDateId(row.createdAt)}
                                    </TableCell>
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
                                                <div className="text-[11px] font-semibold text-slate-400 truncate">
                                                    {row.email}
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="py-4 text-slate-600 text-sm font-medium">
                                        {row.tahunAkademik}
                                    </TableCell>
                                    <TableCell className="py-4 text-slate-600 text-sm">
                                        <Badge
                                            variant="outline"
                                            className="text-[10px] font-semibold border-slate-200 bg-slate-50 text-slate-700"
                                        >
                                            {row.periode}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="py-4 text-slate-600 text-sm">
                                        <span className="max-w-[150px] block truncate" title={row.kepentinganUntuk}>
                                            {row.kepentinganUntuk}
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
                                                      : row.status === "Dokumen Disetujui"
                                                        ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                                        : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                                            )}
                                        >
                                            {row.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="py-4">
                                        <div className="flex items-center gap-2">
                                            {row.fileLampiran && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleDownload(row.fileLampiran, "lampiran")}
                                                    className="h-8 w-8 p-0 hover:bg-blue-50 hover:text-blue-600 transition-colors rounded-lg"
                                                    title="Download Lampiran"
                                                >
                                                    <Download size={16} />
                                                </Button>
                                            )}
                                            {row.fileDokumen && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleDownload(row.fileDokumen, "dokumen")}
                                                    className="h-8 w-8 p-0 hover:bg-emerald-50 hover:text-emerald-600 transition-colors rounded-lg"
                                                    title="Download Dokumen"
                                                >
                                                    <Download size={16} />
                                                </Button>
                                            )}
                                        </div>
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
                                                <Link href={`/transkrip-nilai-sementara/${row.id}`}>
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
        </div>
    );
}
