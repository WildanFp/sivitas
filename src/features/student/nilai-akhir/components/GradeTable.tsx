"use client";

import * as React from "react";
import { BookOpen, Calendar } from "lucide-react";
import { useKhsListPaginated } from "@/features/scores/hooks/useKhs";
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
import { GradePagination } from "./GradePagination";
import type { KhsItem } from "@/features/scores/types";

interface GradeTableProps {
    semester?: number;
    formatSemester: (semester: number) => string;
}

function getGradeColor(grade: string): { bg: string; text: string; border: string } {
    if (grade.startsWith("A")) {
        return { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" };
    }
    if (grade.startsWith("B")) {
        return { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-200" };
    }
    if (grade.startsWith("C")) {
        return { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" };
    }
    if (grade.startsWith("D")) {
        return { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" };
    }
    return { bg: "bg-slate-50", text: "text-slate-600", border: "border-slate-200" };
}

export function GradeTable({
    semester,
    formatSemester,
}: GradeTableProps) {
    const [currentPage, setCurrentPage] = React.useState(1);
    const limit = 10;

    const { data: khsData, isLoading } = useKhsListPaginated({
        semester,
        page: currentPage,
        limit,
        offset: (currentPage - 1) * limit,
    });

    const courses = khsData?.data ?? [];
    const total = khsData?.total ?? 0;
    const totalPage = khsData?.totalPage ?? 1;

    // Reset to page 1 when semester filter changes
    React.useEffect(() => {
        setCurrentPage(1);
    }, [semester]);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            {/* Table Section */}
            <div className="rounded-2xl border border-slate-100 overflow-hidden bg-white shadow-sm">
                {isLoading ? (
                    <div className="p-12 flex flex-col items-center justify-center">
                        <div className="w-12 h-12 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4" />
                        <p className="text-sm font-bold text-slate-400">Memuat data nilai...</p>
                    </div>
                ) : courses.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                            <BookOpen className="text-slate-300" size={32} />
                        </div>
                        <h3 className="text-lg font-black text-slate-800 tracking-tight">Belum Ada Data Nilai</h3>
                        <p className="text-slate-500 text-sm mt-1 text-center font-medium">
                            Tidak ada data nilai untuk ditampilkan. Silakan sinkronkan data KHS terlebih dahulu.
                        </p>
                    </div>
                ) : (
                    <Table>
                        <TableHeader className="bg-slate-50">
                            <TableRow>
                                <TableHead className="font-bold text-slate-700 text-xs uppercase tracking-wider">Kode MK</TableHead>
                                <TableHead className="font-bold text-slate-700 text-xs uppercase tracking-wider">Mata Kuliah</TableHead>
                                <TableHead className="font-bold text-slate-700 text-xs uppercase tracking-wider text-center">SKS</TableHead>
                                <TableHead className="font-bold text-slate-700 text-xs uppercase tracking-wider">Semester</TableHead>
                                <TableHead className="font-bold text-slate-700 text-xs uppercase tracking-wider text-center">Nilai</TableHead>
                                <TableHead className="font-bold text-slate-700 text-xs uppercase tracking-wider text-center">Bobot</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {courses.map((course: KhsItem, i: number) => {
                                const gradeColor = getGradeColor(course.indexnilai || "");
                                return (
                                    <TableRow key={`${course.kodeBlok}-${course.semester}-${i}`} className="hover:bg-slate-50/50 transition-colors">
                                        <TableCell className="align-top py-4">
                                            <Badge
                                                variant="outline"
                                                className="bg-slate-50 text-slate-700 border-slate-200 font-bold text-[10px] uppercase tracking-wider"
                                            >
                                                {course.kodeBlok}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="align-top py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center shadow-sm shrink-0">
                                                    <BookOpen size={14} />
                                                </div>
                                                <span className="font-bold text-slate-800 text-sm">
                                                    {course.namaMatakuliah}
                                                </span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="align-top py-4 text-center">
                                            <span className="text-sm font-medium text-slate-600">
                                                {course.sks}
                                            </span>
                                        </TableCell>
                                        <TableCell className="align-top py-4">
                                            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                                                <Calendar size={14} className="text-slate-400 shrink-0" />
                                                {formatSemester(course.semester)}
                                            </div>
                                        </TableCell>
                                        <TableCell className="align-top py-4 text-center">
                                            <Badge
                                                variant="outline"
                                                className={cn(
                                                    "font-bold text-[10px] uppercase tracking-wider px-2.5 py-1",
                                                    gradeColor.bg,
                                                    gradeColor.text,
                                                    gradeColor.border,
                                                )}
                                            >
                                                {course.indexnilai || "-"}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="align-top py-4 text-center">
                                            <span className="text-sm font-bold text-slate-800 tabular-nums">
                                                {course.nilai > 0 ? course.nilai.toFixed(2) : "-"}
                                            </span>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                )}
            </div>

            {/* Pagination Section */}
            {!isLoading && courses.length > 0 && (
                <GradePagination
                    currentPage={currentPage}
                    total={total}
                    totalPage={totalPage}
                    displayedCount={courses.length}
                    onPageChange={handlePageChange}
                />
            )}
        </div>
    );
}
