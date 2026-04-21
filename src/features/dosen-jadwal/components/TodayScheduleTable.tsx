"use client";

import * as React from "react";
import { Clock, MapPin, Users, Play, Square, RefreshCw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
    useDosenTodaySchedule,
    useBukaKelas,
    useTutupKelas,
} from "../hooks/useDosenJadwal";
import type { DosenJadwalItem } from "../types/dosenJadwal";

interface ScheduleRowProps {
    item: DosenJadwalItem;
    onBukaKelas: (id: number) => void;
    onTutupKelas: (id: number) => void;
    isBukaLoading?: boolean;
    isTutupLoading?: boolean;
}

function ScheduleRow({ item, onBukaKelas, onTutupKelas, isBukaLoading, isTutupLoading }: ScheduleRowProps) {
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

    const canStart = item.status === 1 && item.startAble === 1;
    const canEnd = item.status === 2;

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

                <div className="flex flex-col gap-2 shrink-0">
                    {canStart && (
                        <Button
                            size="sm"
                            onClick={() => onBukaKelas(item.kodeJadwal)}
                            disabled={isBukaLoading}
                            className="bg-green-600 hover:bg-green-700"
                        >
                            {isBukaLoading ? (
                                <RefreshCw size={14} className="animate-spin" />
                            ) : (
                                <>
                                    <Play size={14} className="mr-1" />
                                    Buka Kelas
                                </>
                            )}
                        </Button>
                    )}
                    {canEnd && (
                        <Button
                            size="sm"
                            onClick={() => onTutupKelas(item.kodeJadwal)}
                            disabled={isTutupLoading}
                            variant="destructive"
                        >
                            {isTutupLoading ? (
                                <RefreshCw size={14} className="animate-spin" />
                            ) : (
                                <>
                                    <Square size={14} className="mr-1" />
                                    Tutup Kelas
                                </>
                            )}
                        </Button>
                    )}
                    {!canStart && !canEnd && (
                        <Button size="sm" variant="outline" disabled>
                            {item.status === 3 ? "Selesai" : "Tidak Tersedia"}
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}

export function TodayScheduleTable() {
    const today = new Date().toISOString().split("T")[0];
    const { data: todaySchedule, isLoading, error, refetch } = useDosenTodaySchedule({
        tanggal: today,
    });

    const bukaKelas = useBukaKelas();
    const tutupKelas = useTutupKelas();

    const handleBukaKelas = (id: number) => {
        bukaKelas.mutate(id);
    };

    const handleTutupKelas = (id: number) => {
        tutupKelas.mutate(id);
    };

    return (
        <Card className="rounded-2xl border-slate-100 shadow-sm">
            <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800 mb-1">
                            Jadwal Hari Ini
                        </h2>
                        <p className="text-sm text-slate-500">
                            {new Date().toLocaleDateString("id-ID", {
                                weekday: "long",
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}
                        </p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => refetch()}>
                        <RefreshCw size={16} className="mr-2" />
                        Refresh
                    </Button>
                </div>

                {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin h-8 w-8 border-2 border-slate-300 border-t-slate-600 rounded-full" />
                    </div>
                ) : error ? (
                    <div className="flex items-center justify-center py-12">
                        <p className="text-sm text-red-500">Gagal memuat jadwal</p>
                    </div>
                ) : !todaySchedule?.data || todaySchedule.data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-center py-16">
                        <Clock size={48} className="text-slate-300 mb-4" />
                        <h3 className="text-base font-semibold text-slate-700 mb-2">
                            Tidak ada jadwal hari ini
                        </h3>
                        <p className="text-sm text-slate-500 max-w-md">
                            Anda tidak memiliki jadwal kuliah untuk hari ini.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {todaySchedule.data.map((item, index) => (
                            <ScheduleRow
                                key={`${item.kodeJadwal}-${index}`}
                                item={item}
                                onBukaKelas={handleBukaKelas}
                                onTutupKelas={handleTutupKelas}
                                isBukaLoading={bukaKelas.isPending}
                                isTutupLoading={tutupKelas.isPending}
                            />
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
