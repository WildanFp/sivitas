"use client";

import * as React from "react";
import { useState } from "react";
import { Calendar, Clock, MessageSquare, ChevronLeft, ChevronRight, Plus, Eye } from "lucide-react";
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
import { useJadwalBimbingan, useUpdateStatusBimbingan } from "../hooks/useDosenPa";
import type { JadwalBimbinganItem } from "../types/dosenPa";

interface GuidanceScheduleTableProps {
    onUpdateStatus?: (item: JadwalBimbinganItem) => void;
}

export function GuidanceScheduleTable({ onUpdateStatus }: GuidanceScheduleTableProps) {
    const [page, setPage] = useState(0);
    const [limit, setLimit] = useState(10);
    const [keyword, setKeyword] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("all");

    const { data: jadwalData, isLoading, error, refetch } = useJadwalBimbingan({
        limit,
        offset: page * limit,
        keyword: keyword || undefined,
        period_start: undefined,
        period_end: undefined,
        status: statusFilter === "all" ? undefined : parseInt(statusFilter),
    });

    const totalPages = jadwalData?.total_data ? Math.ceil(jadwalData.total_data / limit) : 0;

    const handlePrevPage = () => {
        if (page > 0) setPage(page - 1);
    };

    const handleNextPage = () => {
        if (page < totalPages - 1) setPage(page + 1);
    };

    const getStatusBadge = (status: number) => {
        switch (status) {
            case 1:
                return <Badge className="bg-blue-50 text-blue-600 border-none">Belum Bimbingan</Badge>;
            case 2:
                return <Badge className="bg-red-50 text-red-600 border-none">Tidak Bimbingan</Badge>;
            case 3:
                return <Badge className="bg-green-50 text-green-600 border-none">Selesai</Badge>;
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    const formatTime = (timeStr: string) => {
        return timeStr.substring(0, 5);
    };

    return (
        <Card className="rounded-2xl border-slate-100 shadow-sm">
            <CardHeader className="p-6 pb-4">
                <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight mb-4">
                    Jadwal Bimbingan
                </CardTitle>

                <div className="flex flex-col md:flex-row gap-3">
                    <div className="flex-1">
                        <Input
                            placeholder="Cari mahasiswa, NIM..."
                            value={keyword}
                            onChange={(e) => {
                                setKeyword(e.target.value);
                                setPage(0);
                            }}
                            className="text-sm"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-full md:w-[180px] text-sm">
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Semua Status</SelectItem>
                                <SelectItem value="1">Belum Bimbingan</SelectItem>
                                <SelectItem value="2">Tidak Bimbingan</SelectItem>
                                <SelectItem value="3">Selesai</SelectItem>
                            </SelectContent>
                        </Select>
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
                        <p className="text-sm text-red-500">Gagal memuat jadwal bimbingan</p>
                    </div>
                ) : !jadwalData?.data || jadwalData.data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-center py-16">
                        <MessageSquare size={48} className="text-slate-300 mb-4" />
                        <h3 className="text-base font-semibold text-slate-700 mb-2">
                            Tidak ada jadwal bimbingan
                        </h3>
                        <p className="text-sm text-slate-500 max-w-md">
                            Coba ubah filter atau kata kunci pencarian.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {jadwalData.data.map((item, index) => (
                            <GuidanceCard
                                key={`${item.id_jadwal_bimbingan}-${index}`}
                                item={item}
                                onUpdateStatus={onUpdateStatus}
                            />
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {jadwalData?.data && jadwalData.data.length > 0 && (
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                        <div className="text-sm text-slate-500">
                            Halaman {page + 1} dari {totalPages}
                            <span className="ml-2 text-slate-400">
                                ({jadwalData.total_data} total)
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

interface GuidanceCardProps {
    item: JadwalBimbinganItem;
    onUpdateStatus?: (item: JadwalBimbinganItem) => void;
}

function GuidanceCard({ item, onUpdateStatus }: GuidanceCardProps) {
    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    const formatTime = (timeStr: string) => {
        return timeStr.substring(0, 5);
    };

    const getStatusBadge = (status: number) => {
        switch (status) {
            case 1:
                return <Badge className="bg-blue-50 text-blue-600 border-none">Belum Bimbingan</Badge>;
            case 2:
                return <Badge className="bg-red-50 text-red-600 border-none">Tidak Bimbingan</Badge>;
            case 3:
                return <Badge className="bg-green-50 text-green-600 border-none">Selesai</Badge>;
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    const canUpdate = item.status === 1 || item.status === 2;

    return (
        <div className="group p-4 rounded-xl border border-slate-100 bg-white hover:border-slate-200 hover:shadow-md transition-all">
            <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-2 flex-wrap">
                        <Badge className="bg-indigo-50 text-indigo-600 border-none">
                            Sem {item.semester}
                        </Badge>
                        <Badge className="bg-slate-50 text-slate-600 border-none">
                            TA {item.tahun_akademik}
                        </Badge>
                        {getStatusBadge(item.status)}
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold text-slate-800 mb-1">
                            {item.nama_mahasiswa || "Mahasiswa"}
                        </h4>
                        <p className="text-xs text-slate-500">
                            {item.nim || "N/A"}
                        </p>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-500 flex-wrap">
                        <div className="flex items-center gap-1.5">
                            <Calendar size={14} />
                            <span className="font-medium">
                                {formatDate(item.tanggal_bimbingan)}
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Clock size={14} />
                            <span className="font-medium">
                                {formatTime(item.jam_mulai)} - {formatTime(item.jam_selesai)}
                            </span>
                        </div>
                    </div>

                    {item.deskripsi && (
                        <div className="flex items-start gap-2 text-xs text-slate-600 bg-slate-50 p-2 rounded-lg">
                            <MessageSquare size={14} className="shrink-0 mt-0.5" />
                            <p className="line-clamp-2">{item.deskripsi}</p>
                        </div>
                    )}

                    {item.solusi && (
                        <div className="flex items-start gap-2 text-xs text-green-700 bg-green-50 p-2 rounded-lg">
                            <MessageSquare size={14} className="shrink-0 mt-0.5 text-green-600" />
                            <p className="font-medium">Solusi: {item.solusi}</p>
                        </div>
                    )}

                    {item.alasan_ditolak && (
                        <div className="flex items-start gap-2 text-xs text-red-700 bg-red-50 p-2 rounded-lg">
                            <MessageSquare size={14} className="shrink-0 mt-0.5 text-red-600" />
                            <p className="font-medium">Ditolak: {item.alasan_ditolak}</p>
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                    {onUpdateStatus && canUpdate && (
                        <Button
                            size="sm"
                            onClick={() => onUpdateStatus(item)}
                            disabled={item.status === 3}
                            className="w-full"
                        >
                            {item.status === 3 ? "Selesai" : "Update Status"}
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
