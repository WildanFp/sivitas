"use client";

import * as React from "react";
import { useState } from "react";
import { FlaskConical, Calendar, ChevronLeft, ChevronRight, Edit } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useDosenPraktikum } from "../hooks/useDosenPenilaian";
import type { PraktikumItem } from "../types/dosenPenilaian";

interface PraktikumTableProps {
    onGrade?: (item: PraktikumItem) => void;
}

export function PraktikumTable({ onGrade }: PraktikumTableProps) {
    const [page, setPage] = useState(0);
    const [limit, setLimit] = useState(10);
    const [keyword, setKeyword] = useState("");

    const { data: praktikumData, isLoading, error, refetch } = useDosenPraktikum({
        limit,
        offset: page * limit,
        keyword: keyword || undefined,
    });

    const totalPages = praktikumData?.total_data ? Math.ceil(praktikumData.total_data / limit) : 0;

    const handlePrevPage = () => {
        if (page > 0) setPage(page - 1);
    };

    const handleNextPage = () => {
        if (page < totalPages - 1) setPage(page + 1);
    };

    const formatDate = (dateStr?: string) => {
        if (!dateStr) return "-";
        const date = new Date(dateStr);
        return date.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const formatTime = (timeStr?: string) => {
        if (!timeStr) return "-";
        return timeStr.substring(0, 5);
    };

    const countGradedStudents = (nilai?: any[]) => {
        if (!nilai) return 0;
        return nilai.filter((n) => n.nilai !== null && n.nilai !== undefined).length;
    };

    const countTotalStudents = (nilai?: any[]) => {
        return nilai?.length || 0;
    };

    return (
        <Card className="rounded-2xl border-slate-100 shadow-sm">
            <CardHeader className="p-6 pb-4">
                <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight mb-4">
                    Daftar Praktikum
                </CardTitle>

                <div className="flex flex-col md:flex-row gap-3">
                    <div className="flex-1">
                        <Input
                            placeholder="Cari topik kuliah, kode blok..."
                            value={keyword}
                            onChange={(e) => {
                                setKeyword(e.target.value);
                                setPage(0);
                            }}
                            className="text-sm"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => refetch()}>
                            Refresh
                        </Button>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="p-6">
                {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin h-8 w-8 border-2 border-slate-300 border-t-slate-600 rounded-full" />
                    </div>
                ) : error ? (
                    <div className="flex items-center justify-center py-12">
                        <p className="text-sm text-red-500">Gagal memuat praktikum</p>
                    </div>
                ) : !praktikumData?.data || praktikumData.data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-center py-16">
                        <FlaskConical size={48} className="text-slate-300 mb-4" />
                        <h3 className="text-base font-semibold text-slate-700 mb-2">
                            Tidak ada praktikum ditemukan
                        </h3>
                        <p className="text-sm text-slate-500 max-w-md">
                            Coba ubah kata kunci pencarian.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {praktikumData.data.map((item, index) => {
                            const gradedCount = countGradedStudents(item.nilai);
                            const totalCount = countTotalStudents(item.nilai);
                            const isComplete = gradedCount === totalCount && totalCount > 0;

                            return (
                                <PraktikumCard
                                    key={`${item.id}-${index}`}
                                    item={item}
                                    onGrade={onGrade}
                                    gradedCount={gradedCount}
                                    totalCount={totalCount}
                                    isComplete={isComplete}
                                />
                            );
                        })}
                    </div>
                )}

                {/* Pagination */}
                {praktikumData?.data && praktikumData.data.length > 0 && (
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                        <div className="text-sm text-slate-500">
                            Halaman {page + 1} dari {totalPages}
                            <span className="ml-2 text-slate-400">
                                ({praktikumData.total_data} total)
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handlePrevPage}
                                disabled={page === 0}
                            >
                                <ChevronLeft size={16} />
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleNextPage}
                                disabled={page >= totalPages - 1}
                            >
                                <ChevronRight size={16} />
                            </Button>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

interface PraktikumCardProps {
    item: PraktikumItem;
    onGrade?: (item: PraktikumItem) => void;
    gradedCount: number;
    totalCount: number;
    isComplete: boolean;
}

function PraktikumCard({
    item,
    onGrade,
    gradedCount,
    totalCount,
    isComplete,
}: PraktikumCardProps) {
    const formatDate = (dateStr?: string) => {
        if (!dateStr) return "-";
        const date = new Date(dateStr);
        return date.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const formatTime = (timeStr?: string) => {
        if (!timeStr) return "-";
        return timeStr.substring(0, 5);
    };

    const progressPercentage = totalCount > 0 ? (gradedCount / totalCount) * 100 : 0;

    return (
        <div className="group p-4 rounded-xl border border-slate-100 bg-white hover:border-slate-200 hover:shadow-md transition-all">
            <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-2 flex-wrap">
                        <Badge className="bg-indigo-50 text-indigo-600 border-none">
                            {item.kodeBlok}
                        </Badge>
                        <Badge className="bg-slate-50 text-slate-600 border-none">
                            {item.kodeKelas}
                        </Badge>
                        {item.kelompokpbls && (
                            <Badge className="bg-purple-50 text-purple-600 border-none">
                                {item.kelompokpbls}
                            </Badge>
                        )}
                        <Badge className={`${isComplete ? "bg-green-50 text-green-600" : "bg-yellow-50 text-yellow-600"} border-none`}>
                            {isComplete ? "Selesai" : "In Progress"}
                        </Badge>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold text-slate-800 mb-1">
                            {item.topikKuliah}
                        </h4>
                        <p className="text-xs text-slate-500">
                            Semester {item.semester} • {item.tahunAkademik}
                        </p>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-500 flex-wrap">
                        <div className="flex items-center gap-1.5">
                            <Calendar size={14} />
                            <span className="font-medium">
                                {formatDate(item.tanggal)}
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="font-medium">
                                {formatTime(item.jamMulai)} - {formatTime(item.jamSelesai)}
                            </span>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    {totalCount > 0 && (
                        <div className="space-y-1">
                            <div className="flex items-center justify-between text-xs text-slate-600">
                                <span>Progress Penilaian</span>
                                <span className="font-medium">
                                    {gradedCount}/{totalCount} mahasiswa
                                </span>
                            </div>
                            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                <div
                                    className={`h-full transition-all ${
                                        isComplete
                                            ? "bg-green-500"
                                            : "bg-blue-500"
                                    }`}
                                    style={{ width: `${progressPercentage}%` }}
                                />
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                    {onGrade && (
                        <Button
                            size="sm"
                            onClick={() => onGrade(item)}
                            className="bg-indigo-600 hover:bg-indigo-700"
                        >
                            <Edit size={14} className="mr-1" />
                            Nilai
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
