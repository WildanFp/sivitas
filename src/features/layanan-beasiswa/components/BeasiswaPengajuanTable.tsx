"use client";

import { ChevronLeft, ChevronRight, Eye, FileEdit, Paperclip } from "lucide-react";
import Link from "next/link";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export interface BeasiswaPengajuanRow {
    id: string;
    nim: string;
    nama: string;
    email: string;
    beasiswa: string;
    penyelenggara: string;
    tipe: string;
    periode: string;
    tahunAkademik: string;
    status: string;
    linkLampiran: string | null;
    approvedByName: string;
    approvedAt: string | null;
    tanggal: string;
    alasanPenolakan: string | null;
}

interface BeasiswaPengajuanTableProps {
    rows: BeasiswaPengajuanRow[];
    currentPage: number;
    limit: number;
    total: number;
    totalPage: number;
    onPageChange: (page: number) => void;
    isLoading?: boolean;
}

const getInitials = (name: string) => {
    return name
        .split(" ")
        .filter(Boolean)
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
};

export function BeasiswaPengajuanTable({
    rows,
    currentPage,
    limit,
    total,
    totalPage,
    onPageChange,
    isLoading = false,
}: BeasiswaPengajuanTableProps) {
    return (
        <div className="rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden">
            <Table>
                <TableHeader className="bg-slate-50/50">
                    <TableRow className="hover:bg-transparent border-slate-100">
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                            NIM
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                            Mahasiswa
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                            Beasiswa
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                            Periode
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                            Status
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                            Lampiran
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                            Disetujui
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10">
                            Tanggal
                        </TableHead>
                        <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-10 text-center">
                            Tindakan
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {isLoading ? (
                        [...Array(5)].map((_, i) => (
                            <TableRow
                                key={i}
                                className="hover:bg-transparent border-slate-50"
                            >
                                {[...Array(9)].map((_, j) => (
                                    <TableCell
                                        key={j}
                                        className="py-3"
                                    >
                                        <div className="h-3.5 bg-slate-100 animate-pulse rounded" />
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))
                    ) : rows.length === 0 ? (
                        <TableRow className="hover:bg-transparent">
                            <TableCell
                                colSpan={9}
                                className="py-10 text-center"
                            >
                                <div className="flex flex-col items-center justify-center gap-2">
                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center shadow-inner">
                                        <FileEdit className="h-6 w-6" />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-600">
                                        Belum Ada Data Pengajuan
                                    </h3>
                                    <p className="text-sm text-slate-400 max-w-sm">
                                        Belum ada data pengajuan beasiswa yang
                                        ditemukan.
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
                                <TableCell className="py-3 font-medium text-slate-700 tabular-nums">
                                    {row.nim}
                                </TableCell>
                                <TableCell className="py-3">
                                    <div className="flex items-center gap-2.5">
                                        <Avatar className="h-7 w-7 ring-2 ring-slate-100 shrink-0">
                                            <AvatarFallback className="bg-linear-to-br from-indigo-500 to-pink-500 text-white font-bold text-[10px]">
                                                {getInitials(row.nama || "-")}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0">
                                            <div className="font-semibold text-slate-800 tracking-tight text-sm truncate">
                                                {row.nama}
                                            </div>
                                            <div className="text-[11px] font-medium text-slate-400 truncate">
                                                {row.email || "-"}
                                            </div>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="py-3">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-3 flex-wrap">
                                            <Badge
                                                variant="outline"
                                                className={cn(
                                                    "text-[10px] font-semibold border-slate-200",
                                                    row.tipe?.toUpperCase() === "REGULER"
                                                        ? "bg-sky-50 text-sky-700 border-sky-200"
                                                        : "bg-amber-50 text-amber-700 border-amber-200"
                                                )}
                                            >
                                                {row.tipe}
                                            </Badge>
                                            <span className="font-semibold text-slate-800 text-sm truncate">
                                                {row.beasiswa}
                                            </span>
                                        </div>
                                        <p className="text-[11px] font-medium text-slate-500 truncate">
                                            {row.penyelenggara}
                                        </p>
                                        {row.status === "Ditolak" &&
                                        row.alasanPenolakan ? (
                                            <p className="text-[11px] font-semibold text-red-500 line-clamp-1">
                                                {row.alasanPenolakan}
                                            </p>
                                        ) : null}
                                    </div>
                                </TableCell>
                                <TableCell className="py-3 text-slate-600 text-sm">
                                    <span className="font-semibold">
                                        {row.tahunAkademik}
                                    </span>
                                </TableCell>
                                <TableCell className="py-3 text-center">
                                    <Badge
                                        className={cn(
                                            "rounded-md px-2.5 py-0.5 text-[10px] font-bold shadow-none hover:bg-opacity-100 pointer-events-none",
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
                                <TableCell className="py-3 text-center">
                                    {row.linkLampiran ? (
                                        <Button
                                            asChild
                                            variant="ghost"
                                            size="sm"
                                            className="h-7 px-2 hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors rounded-lg"
                                        >
                                            <a
                                                href={row.linkLampiran}
                                                target="_blank"
                                                rel="noreferrer"
                                                title="Buka Lampiran"
                                            >
                                                <Paperclip size={14} />
                                            </a>
                                        </Button>
                                    ) : (
                                        <span className="text-[11px] font-semibold text-slate-300">
                                            -
                                        </span>
                                    )}
                                </TableCell>
                                <TableCell className="py-3 text-slate-600 text-sm">
                                    <div className="space-y-0.5">
                                        <div className="font-semibold text-slate-700 text-[13px]">
                                            {row.approvedByName}
                                        </div>
                                        <div className="text-[11px] font-medium text-slate-400">
                                            {row.approvedAt ?? "-"}
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="py-3 text-slate-600 text-sm">
                                    <span className="font-semibold">
                                        {row.tanggal}
                                    </span>
                                </TableCell>
                                <TableCell className="py-3 text-center">
                                    <Button
                                        asChild
                                        variant="ghost"
                                        size="sm"
                                        className="h-7 w-7 p-0 hover:bg-amber-50 hover:text-amber-600 transition-colors rounded-lg"
                                        title="Lihat Detail"
                                    >
                                        <Link
                                            href={`/layanan/beasiswa-reguler/daftar/${row.id}`}
                                        >
                                            <Eye size={14} />
                                        </Link>
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 border-t border-slate-100 bg-slate-50/30">
                <p className="text-xs sm:text-sm text-slate-500 font-medium order-2 sm:order-1">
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
                <div className="flex items-center gap-2 order-1 sm:order-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                            onPageChange(Math.max(1, currentPage - 1))
                        }
                        disabled={currentPage === 1}
                        className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50 h-8"
                    >
                        <ChevronLeft size={14} />
                        Sebelumnya
                    </Button>
                    <div className="hidden md:flex items-center gap-1">
                        {Array.from(
                            { length: totalPage },
                            (_, i) => i + 1
                        ).map((page) => (
                            <Button
                                key={page}
                                variant={
                                    page === currentPage ? "default" : "outline"
                                }
                                size="sm"
                                onClick={() => onPageChange(page)}
                                className={cn(
                                    "rounded-lg font-bold text-xs min-w-[32px] h-8",
                                    page === currentPage
                                        ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                                        : ""
                                )}
                            >
                                {page}
                            </Button>
                        ))}
                    </div>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                            onPageChange(Math.min(totalPage, currentPage + 1))
                        }
                        disabled={currentPage === totalPage}
                        className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50 h-8"
                    >
                        Berikutnya
                        <ChevronRight size={14} />
                    </Button>
                </div>
            </div>
        </div>
    );
}
