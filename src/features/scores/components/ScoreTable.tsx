"use client";

import * as React from "react";
import {
    MoreHorizontal,
    BookOpen,
    GraduationCap,
    ChevronLeft,
    ChevronRight,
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
import { useKhsListPaginated } from "../hooks/useKhs";
import { KhsItem } from "../types";
import { Skeleton } from "@/components/ui/skeleton";

interface ScoreTableProps {
    idMahasiswa?: number;
    semester?: number;
    searchQuery?: string;
    formatSemester: (semester: number) => string;
}

export function ScoreTable({
    idMahasiswa,
    semester,
    searchQuery,
    formatSemester,
}: ScoreTableProps) {
    const [currentPage, setCurrentPage] = React.useState(1);
    const limit = 10;

    const { data: khsData, isLoading } = useKhsListPaginated({
        idMahasiswa,
        id_mahasiswa: idMahasiswa,
        semester,
        page: currentPage,
        limit,
    });

    // Reset to page 1 when filters change
    React.useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, semester]);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const courses = React.useMemo(() => {
        const list = khsData?.data ?? [];
        if (!searchQuery?.trim()) return list;
        const q = searchQuery.toLowerCase();
        return list.filter(
            (c) =>
                c.namaMatakuliah.toLowerCase().includes(q) ||
                c.kodeBlok.toLowerCase().includes(q),
        );
    }, [khsData?.data, searchQuery]);

    if (isLoading) {
        return (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                <div className="rounded-2xl border border-slate-100 bg-white overflow-hidden">
                    <Skeleton className="h-12 w-full" />
                    {[1, 2, 3, 4, 5].map((i) => (
                        <Skeleton key={i} className="h-16 w-full" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
                {courses.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                            <GraduationCap className="text-slate-300" size={32} />
                        </div>
                        <h3 className="text-lg font-black text-slate-800 tracking-tight">Tidak Ada Data KHS</h3>
                        <p className="text-slate-500 text-sm mt-1 text-center font-medium">
                            Tidak ada data KHS. Silakan sinkronkan data atau pilih semester lain.
                        </p>
                    </div>
                ) : (
                    <Table>
                        <TableHeader className="bg-slate-50/50">
                            <TableRow className="hover:bg-transparent border-slate-100">
                                <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                                    Kode MK
                                </TableHead>
                                <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                                    Nama Mata Kuliah
                                </TableHead>
                                <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                                    SKS
                                </TableHead>
                                <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                                    Semester
                                </TableHead>
                                <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                                    Nilai Huruf
                                </TableHead>
                                <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                                    Bobot
                                </TableHead>
                                <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-right">
                                    Aksi
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {courses.map((course: KhsItem, i: number) => (
                                <TableRow
                                    key={`${course.kodeBlok}-${course.semester}-${i}`}
                                    className="hover:bg-slate-50/50 border-slate-50 transition-colors group"
                                >
                                    <TableCell className="py-4">
                                        <Badge
                                            variant="outline"
                                            className="bg-slate-50 border-slate-200 text-slate-600 font-bold text-[10px] rounded-lg"
                                        >
                                            {course.kodeBlok}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center shrink-0 shadow-inner group-hover:bg-white transition-colors">
                                                <BookOpen size={16} />
                                            </div>
                                            <span className="font-semibold text-slate-800 tracking-tight text-sm">
                                                {course.namaMatakuliah}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="py-4 text-center">
                                        <span className="text-sm font-bold text-slate-600">
                                            {course.sks}
                                        </span>
                                    </TableCell>
                                    <TableCell className="py-4 text-center">
                                        <span className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                                            {formatSemester(course.semester)}
                                        </span>
                                    </TableCell>
                                    <TableCell className="py-4 text-center">
                                        <span
                                            className={cn(
                                                "inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-black shadow-sm",
                                                (course.indexnilai || "").startsWith("A")
                                                    ? "bg-indigo-50 text-indigo-600 ring-1 ring-indigo-200"
                                                    : "bg-slate-50 text-slate-600 ring-1 ring-slate-200",
                                            )}
                                        >
                                            {course.indexnilai || "-"}
                                        </span>
                                    </TableCell>
                                    <TableCell className="py-4 text-center">
                                        <span className="text-sm font-black text-slate-800 tabular-nums">
                                            {course.nilai > 0 ? course.nilai.toFixed(2) : "-"}
                                        </span>
                                    </TableCell>
                                    <TableCell className="py-4 text-right">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-slate-300 hover:text-slate-600 rounded-lg"
                                        >
                                            <MoreHorizontal size={18} />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </div>

            {/* Pagination */}
            {khsData && khsData.totalPage > 1 && (
                <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">
                        Menampilkan {courses.length} dari {khsData.total} data
                    </p>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="h-9 w-9 border-slate-100 text-slate-400 rounded-xl disabled:opacity-50"
                        >
                            <ChevronLeft size={16} />
                        </Button>
                        {Array.from({ length: khsData.totalPage }, (_, i) => i + 1).map((page) => (
                            <Button
                                key={page}
                                variant={currentPage === page ? "default" : "outline"}
                                onClick={() => handlePageChange(page)}
                                className={cn(
                                    "h-9 w-9 text-xs font-bold rounded-xl",
                                    currentPage === page
                                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-100"
                                        : "border-slate-100 text-slate-600 hover:bg-slate-50",
                                )}
                            >
                                {page}
                            </Button>
                        ))}
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === khsData.totalPage}
                            className="h-9 w-9 border-slate-100 text-slate-400 rounded-xl disabled:opacity-50"
                        >
                            <ChevronRight size={16} />
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
