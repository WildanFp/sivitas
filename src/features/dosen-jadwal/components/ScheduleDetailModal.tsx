"use client";

import * as React from "react";
import { Clock, MapPin, Users, Calendar, X } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useDosenDetailJadwal } from "../hooks/useDosenJadwal";
import type { DosenJadwalItem } from "../types/dosenJadwal";

interface ScheduleDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    item: DosenJadwalItem | null;
}

function formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function getStatusBadge(status: number) {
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
}

export function ScheduleDetailModal({ isOpen, onClose, item }: ScheduleDetailModalProps) {
    const { data: detailData, isLoading: detailLoading } = useDosenDetailJadwal(item?.kodeJadwal || 0);

    const canStart = item?.status === 1 && item?.startAble === 1;
    const canEnd = item?.status === 2;

    if (!item) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden">
                <DialogHeader>
                    <div className="flex items-center justify-between">
                        <DialogTitle className="text-xl font-bold text-slate-800">
                            Detail Jadwal Kuliah
                        </DialogTitle>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={onClose}
                            className="h-8 w-8"
                        >
                            <X size={20} />
                        </Button>
                    </div>
                </DialogHeader>

                <div className="overflow-y-auto max-h-[70vh] p-6">
                    {detailLoading ? (
                        <div className="flex items-center justify-center py-12">
                            <div className="animate-spin h-8 w-8 border-2 border-slate-300 border-t-slate-600 rounded-full" />
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {/* Main Info */}
                            <Card className="border-slate-100 shadow-sm">
                                <CardContent className="p-6">
                                    <div className="space-y-4">
                                        {/* Status & Code */}
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <Badge className="bg-indigo-50 text-indigo-600 border-none px-3 py-1">
                                                {item.kodeBlok}
                                            </Badge>
                                            <Badge className="bg-slate-50 text-slate-600 border-none px-3 py-1">
                                                {item.kodeKelas}
                                            </Badge>
                                            {item.kelompokpbls && (
                                                <Badge className="bg-purple-50 text-purple-600 border-none px-3 py-1">
                                                    {item.kelompokpbls}
                                                </Badge>
                                            )}
                                            {getStatusBadge(item.status)}
                                        </div>

                                        {/* Title */}
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-800 mb-1">
                                                {item.topikKuliah}
                                            </h3>
                                            <p className="text-sm text-slate-500">
                                                {item.jenisKuliah}
                                            </p>
                                        </div>

                                        {/* Time & Location */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                                                <Clock size={20} className="text-slate-600" />
                                                <div>
                                                    <p className="text-[10px] text-slate-500 font-semibold uppercase">
                                                        Waktu
                                                    </p>
                                                    <p className="text-sm font-semibold text-slate-800">
                                                        {item.jamMulai} - {item.jamSelesai}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                                                <MapPin size={20} className="text-slate-600" />
                                                <div>
                                                    <p className="text-[10px] text-slate-500 font-semibold uppercase">
                                                        Lokasi
                                                    </p>
                                                    <p className="text-sm font-semibold text-slate-800">
                                                        {item.namaLokasi}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Date */}
                                        <div className="flex items-center gap-3 p-3 bg-indigo-50 rounded-lg">
                                            <Calendar size={20} className="text-indigo-600" />
                                            <div>
                                                <p className="text-[10px] text-indigo-500 font-semibold uppercase">
                                                    Tanggal
                                                </p>
                                                <p className="text-sm font-semibold text-indigo-800">
                                                    {formatDate(item.tanggal)}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* QR Code (if available) */}
                            {item.qrImage && (
                                <Card className="border-slate-100 shadow-sm">
                                    <CardContent className="p-6">
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 bg-white rounded-lg border-2 border-slate-200">
                                                {item.uniqueCode && (
                                                    <div className="text-center">
                                                        <p className="text-[10px] text-slate-500 mb-1">
                                                            Unique Code
                                                        </p>
                                                        <p className="text-lg font-mono font-bold text-slate-800">
                                                            {item.uniqueCode}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm text-slate-600">
                                                    Gunakan kode unik atau scan QR code untuk kehadiran
                                                </p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Action Buttons */}
                            {canStart && (
                                <Card className="border-green-100 shadow-sm bg-green-50/50">
                                    <CardContent className="p-6">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-semibold text-green-800">
                                                    Siap memulai kelas
                                                </p>
                                                <p className="text-xs text-green-600 mt-1">
                                                    Klik tombol di bawah untuk membuka kelas
                                                </p>
                                            </div>
                                            <Button className="bg-green-600 hover:bg-green-700">
                                                Buka Kelas
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {canEnd && (
                                <Card className="border-red-100 shadow-sm bg-red-50/50">
                                    <CardContent className="p-6">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-semibold text-red-800">
                                                    Kelas sedang berlangsung
                                                </p>
                                                <p className="text-xs text-red-600 mt-1">
                                                    Klik tombol di bawah untuk menutup kelas
                                                </p>
                                            </div>
                                            <Button variant="destructive">
                                                Tutup Kelas
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
