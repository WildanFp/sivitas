"use client";

import * as React from "react";
import { useState } from "react";
import { Clock, MapPin, ChevronLeft, ChevronRight, Filter, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useDosenTodaySchedule } from "../hooks/useDosenJadwal";
import type { DosenJadwalItem } from "../types/dosenJadwal";

interface ScheduleRowProps {
    item: DosenJadwalItem;
    onViewDetail: (item: DosenJadwalItem) => void;
}

function ScheduleRow({ item, onViewDetail }: ScheduleRowProps) {
    const getStatusBadge = (status: number) => {
        switch (status) {
            case 1:
                return <Badge className="bg-blue-50 text-blue-600 border-none">Belum Mulai</Badge>;
            case 2:
                return <Badge className="bg-yellow-50 text-yellow-600 border-none">Sedang Berlangsung</Badge>;
            case 3:
                return <Badge className="bg-green-50 text-green-600 border-none">Selesai</Badge>;
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    return (
        <div
            className="group p-4 rounded-xl border border-slate-100 bg-white hover:border-slate-200 hover:shadow-md transition-all cursor-pointer"
            onClick={() => onViewDetail(item)}
        >
            <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-2 flex-wrap">
                        <Badge className="bg-indigo-50 text-indigo-600 border-none">
                            {item.kodeBlok}
                        </Badge>
                        <Badge className="bg-slate-50 text-slate-600 border-none">
                            {item.kodeKelas}
                        </Badge>
                        <Badge className="bg-purple-50 text-purple-600 border-none">
                            {item.kelompokpbls || "-"}
                        </Badge>
                        {getStatusBadge(item.status)}
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold text-slate-800 mb-1">
                            {item.topikKuliah}
                        </h4>
                        <p className="text-xs text-slate-500">{item.jenisKuliah}</p>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-500 flex-wrap">
                        <div className="flex items-center gap-1.5">
                            <Clock size={14} />
                            <span className="font-medium">{item.jamMulai} - {item.jamSelesai}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <MapPin size={14} />
                            <span className="font-medium">{item.namaLokasi}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 group-hover:text-slate-600">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 18l6-6-6-6" />
                        </svg>
                    </Button>
                </div>
            </div>
        </div>
    );
}

export function SchedulesTable() {
    const [page, setPage] = useState(0);
    const [limit, setLimit] = useState(10);
    const [keyword, setKeyword] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("all");
    const [selectedItem, setSelectedItem] = useState<DosenJadwalItem | null>(null);

    const { data: scheduleData, isLoading, error, refetch } = useDosenTodaySchedule({
        limit,
        offset: page * limit,
        keyword: keyword || undefined,
        status: statusFilter === "all" ? undefined : parseInt(statusFilter) as 1 | 2 | 3,
    });

    const totalPages = scheduleData?.total_data
        ? Math.ceil(scheduleData.total_data / limit)
        : 0;

    const handlePrevPage = () => {
        if (page > 0) setPage(page - 1);
    };

    const handleNextPage = () => {
        if (page < totalPages - 1) setPage(page + 1);
    };

    const handleExport = () => {
        // TODO: Implement export functionality
        console.log("Export schedule");
    };

    return (
        <Card className="rounded-2xl border-slate-100 shadow-sm">
            <CardHeader className="p-6 pb-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight">
                        Jadwal Kuliah
                    </CardTitle>
                    <Button variant="outline" size="sm" onClick={handleExport}>
                        <Download size={14} className="mr-2" />
                        Export
                    </Button>
                </div>

                <div className="flex flex-col md:flex-row gap-3 mt-4">
                    <div className="flex-1">
                        <Input
                            placeholder="Cari mata kuliah, kode blok..."
                            value={keyword}
                            onChange={(e) => {
                                setKeyword(e.target.value);
                                setPage(0);
                            }}
                            className="text-sm"
                        />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-full md:w-[180px] text-sm">
                            <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Status</SelectItem>
                            <SelectItem value="1">Belum Mulai</SelectItem>
                            <SelectItem value="2">Sedang Berlangsung</SelectItem>
                            <SelectItem value="3">Selesai</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={limit.toString()} onValueChange={(v) => setLimit(parseInt(v))}>
                        <SelectTrigger className="w-full md:w-[120px] text-sm">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="10">10 per halaman</SelectItem>
                            <SelectItem value="20">20 per halaman</SelectItem>
                            <SelectItem value="50">50 per halaman</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </CardHeader>

            <CardContent className="p-6">
                {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin h-8 w-8 border-2 border-slate-300 border-t-slate-600 rounded-full" />
                    </div>
                ) : error ? (
                    <div className="flex items-center justify-center py-12">
                        <p className="text-sm text-red-500">Gagal memuat jadwal</p>
                    </div>
                ) : !scheduleData?.data || scheduleData.data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-center py-16">
                        <Clock size={48} className="text-slate-300 mb-4" />
                        <h3 className="text-base font-semibold text-slate-700 mb-2">
                            Tidak ada jadwal ditemukan
                        </h3>
                        <p className="text-sm text-slate-500 max-w-md">
                            Coba ubah filter atau kata kunci pencarian.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {scheduleData.data.map((item, index) => (
                            <ScheduleRow
                                key={`${item.kodeJadwal}-${index}`}
                                item={item}
                                onViewDetail={setSelectedItem}
                            />
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {scheduleData?.data && scheduleData.data.length > 0 && (
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                        <div className="text-sm text-slate-500">
                            Halaman {page + 1} dari {totalPages}
                            <span className="ml-2 text-slate-400">
                                ({scheduleData.total_data} total)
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
