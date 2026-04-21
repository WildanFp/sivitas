"use client";

import * as React from "react";
import { useState } from "react";
import { FileText, Users, Calendar, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useDosenTugas } from "../hooks/useDosenPenilaian";
import type { TugasItem } from "../types/dosenPenilaian";

interface TaskListTableProps {
    onGradeIndividu?: (item: TugasItem) => void;
    onGradeKelompok?: (item: TugasItem) => void;
}

export function TaskListTable({ onGradeIndividu, onGradeKelompok }: TaskListTableProps) {
    const [page, setPage] = useState(0);
    const [limit, setLimit] = useState(10);
    const [keyword, setKeyword] = useState("");

    const { data: tugasData, isLoading, error, refetch } = useDosenTugas({
        limit,
        offset: page * limit,
        keyword: keyword || undefined,
    });

    const totalPages = tugasData?.total_data ? Math.ceil(tugasData.total_data / limit) : 0;

    const handlePrevPage = () => {
        if (page > 0) setPage(page - 1);
    };

    const handleNextPage = () => {
        if (page < totalPages - 1) setPage(page + 1);
    };

    return (
        <Card className="rounded-2xl border-slate-100 shadow-sm">
            <CardHeader className="p-6 pb-4">
                <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight mb-4">
                    Daftar Tugas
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
                        <p className="text-sm text-red-500">Gagal memuat tugas</p>
                    </div>
                ) : !tugasData?.data || tugasData.data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-center py-16">
                        <FileText size={48} className="text-slate-300 mb-4" />
                        <h3 className="text-base font-semibold text-slate-700 mb-2">
                            Tidak ada tugas ditemukan
                        </h3>
                        <p className="text-sm text-slate-500 max-w-md">
                            Coba ubah kata kunci pencarian.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {tugasData.data.map((item, index) => (
                            <TaskCard
                                key={`${item.idBloktugas}-${index}`}
                                item={item}
                                onGradeIndividu={onGradeIndividu}
                                onGradeKelompok={onGradeKelompok}
                            />
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {tugasData?.data && tugasData.data.length > 0 && (
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                        <div className="text-sm text-slate-500">
                            Halaman {page + 1} dari {totalPages}
                            <span className="ml-2 text-slate-400">
                                ({tugasData.total_data} total)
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

interface TaskCardProps {
    item: TugasItem;
    onGradeIndividu?: (item: TugasItem) => void;
    onGradeKelompok?: (item: TugasItem) => void;
}

function TaskCard({ item, onGradeIndividu, onGradeKelompok }: TaskCardProps) {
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

    const hasIndividu = item.adakelompok === 0 || (item.daftarMahasiswa?.length ?? 0) > 0;
    const hasKelompok = item.adakelompok === 1 || (item.daftarKelompok?.length ?? 0) > 0;
    const hasPresentasi = item.adapresentasi === 1;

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
                        {item.kategoriTugas && (
                            <Badge className="bg-teal-50 text-teal-600 border-none">
                                {item.kategoriTugas}
                            </Badge>
                        )}
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold text-slate-800 mb-1">
                            {item.topikKuliah}
                        </h4>
                        <p className="text-xs text-slate-500">
                            {item.jenisTugas}
                        </p>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-500 flex-wrap">
                        <div className="flex items-center gap-1.5">
                            <Calendar size={14} />
                            <span className="font-medium">
                                {formatDate(item.targetSelesai)}
                            </span>
                        </div>
                        {item.jamTargetSelesai && (
                            <div className="flex items-center gap-1.5">
                                <span className="font-medium">
                                    Batas: {formatTime(item.jamTargetSelesai)}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Task Info */}
                    <div className="flex items-center gap-4 text-xs">
                        <span className="flex items-center gap-1.5 text-slate-600">
                            <Users size={14} />
                            {hasIndividu && (
                                <span>
                                    {item.daftarMahasiswa?.length || 0} Mahasiswa
                                </span>
                            )}
                            {hasKelompok && (
                                <span>
                                    {item.daftarKelompok?.length || 0} Kelompok
                                </span>
                            )}
                        </span>
                        {hasPresentasi && (
                            <Badge className="bg-orange-50 text-orange-600 border-none text-[10px]">
                                Ada Presentasi
                            </Badge>
                        )}
                    </div>
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                    {hasIndividu && onGradeIndividu && (
                        <Button
                            size="sm"
                            onClick={() => onGradeIndividu(item)}
                            className="bg-blue-600 hover:bg-blue-700"
                        >
                            <Users size={14} className="mr-1" />
                            Nilai Individu
                        </Button>
                    )}
                    {hasKelompok && onGradeKelompok && (
                        <Button
                            size="sm"
                            onClick={() => onGradeKelompok(item)}
                            className="bg-purple-600 hover:bg-purple-700"
                        >
                            <Users size={14} className="mr-1" />
                            Nilai Kelompok
                        </Button>
                    )}
                    {item.linkFile && (
                        <Button variant="outline" size="sm" asChild>
                            <a href={item.linkFile} target="_blank" rel="noopener noreferrer">
                                <Eye size={14} className="mr-1" />
                                Lihat
                            </a>
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
