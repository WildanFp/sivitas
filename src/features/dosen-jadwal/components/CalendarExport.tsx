"use client";

import * as React from "react";
import { useState, useRef } from "react";
import { Download, Calendar, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useDosenWeekSchedule } from "../hooks/useDosenJadwal";
import type { DosenJadwalItem } from "../types/dosenJadwal";

interface CalendarExportProps {
    isOpen: boolean;
    onClose: () => void;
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

function getDayName(dateStr: string): string {
    const date = new Date(dateStr);
    const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
    return days[date.getDay()];
}

function getStatusBadge(status: number) {
    switch (status) {
        case 1:
            return <Badge className="bg-blue-50 text-blue-600 border-none">Belum Mulai</Badge>;
        case 2:
            return <Badge className="bg-yellow-50 text-yellow-600 border-none">Berlangsung</Badge>;
        case 3:
            return <Badge className="bg-green-50 text-green-600 border-none">Selesai</Badge>;
        default:
            return <Badge variant="outline">{status}</Badge>;
    }
}

export function CalendarExport({ isOpen, onClose }: CalendarExportProps) {
    const [exporting, setExporting] = useState(false);
    const exportRef = useRef<HTMLDivElement>(null);

    const today = new Date();
    const day = today.getDay();
    const diff = today.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(today.setDate(diff));

    const startDate = monday.toISOString().split("T")[0];
    const endDate = new Date(monday);
    endDate.setDate(endDate.getDate() + 6);
    const endDateStr = endDate.toISOString().split("T")[0];

    const { data: weekSchedule, isLoading } = useDosenWeekSchedule({
        tanggal_awal: startDate,
        tanggal_akhir: endDateStr,
    });

    const handleExport = async () => {
        if (!exportRef.current) return;

        setExporting(true);
        try {
            // Use html2canvas to export as image
            const html2canvas = (await import("html2canvas")).default;
            const canvas = await html2canvas(exportRef.current, {
                scale: 2,
                backgroundColor: "#ffffff",
            });

            // Create download link
            const link = document.createElement("a");
            link.download = `jadwal-kuliah-${startDate}-${endDateStr}.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();
        } catch (error) {
            console.error("Export failed:", error);
        } finally {
            setExporting(false);
        }
    };

    // Group schedules by date
    const groupedSchedules = React.useMemo(() => {
        if (!weekSchedule?.data) return {};

        return weekSchedule.data.reduce((acc: Record<string, DosenJadwalItem[]>, item) => {
            if (!acc[item.tanggal]) {
                acc[item.tanggal] = [];
            }
            acc[item.tanggal].push(item);
            return acc;
        }, {});
    }, [weekSchedule?.data]);

    // Get all dates in the week
    const weekDates = React.useMemo(() => {
        const dates: string[] = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date(monday);
            date.setDate(monday.getDate() + i);
            dates.push(date.toISOString().split("T")[0]);
        }
        return dates;
    }, [monday]);

    if (isLoading) {
        return (
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent className="max-w-4xl max-h-[80vh]">
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin h-8 w-8 border-2 border-slate-300 border-t-slate-600 rounded-full" />
                    </div>
                </DialogContent>
            </Dialog>
        );
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <ImageIcon size={24} />
                        Export Jadwal Kuliah
                    </DialogTitle>
                </DialogHeader>

                <div className="overflow-y-auto max-h-[70vh] p-6">
                    {/* Export Preview */}
                    <div
                        ref={exportRef}
                        className="bg-white border-2 border-slate-200 rounded-lg p-6"
                    >
                        {/* Header */}
                        <div className="text-center mb-6 pb-4 border-b-2 border-slate-200">
                            <h2 className="text-xl font-bold text-slate-800 mb-2">
                                Jadwal Kuliah Mingguan
                            </h2>
                            <p className="text-sm text-slate-500">
                                {formatDate(startDate)} - {formatDate(endDateStr)}
                            </p>
                        </div>

                        {/* Schedule by Day */}
                        <div className="space-y-4">
                            {weekDates.map((date) => {
                                const schedules = groupedSchedules[date] || [];
                                const today = new Date();
                                const isToday = date === today.toISOString().split("T")[0];

                                return (
                                    <div
                                        key={date}
                                        className={`p-4 rounded-lg border ${
                                            isToday
                                                ? "bg-indigo-50 border-indigo-200"
                                                : "bg-slate-50 border-slate-200"
                                        }`}
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <div>
                                                <p className="text-sm font-semibold text-slate-700">
                                                    {getDayName(date)}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    {formatDate(date)}
                                                </p>
                                            </div>
                                            <Badge className={isToday ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-600"}>
                                                {schedules.length} Jadwal
                                            </Badge>
                                        </div>

                                        {schedules.length > 0 ? (
                                            <div className="space-y-2">
                                                {schedules.map((item, idx) => (
                                                    <div
                                                        key={`${item.kodeJadwal}-${idx}`}
                                                        className="bg-white p-3 rounded border border-slate-200"
                                                    >
                                                        <div className="flex items-start justify-between gap-3">
                                                            <div className="flex-1 space-y-1">
                                                                <div className="flex items-center gap-2">
                                                                    <Badge className="bg-indigo-100 text-indigo-600 border-none">
                                                                        {item.kodeBlok}
                                                                    </Badge>
                                                                    <Badge className="bg-slate-100 text-slate-600 border-none">
                                                                        {item.kodeKelas}
                                                                    </Badge>
                                                                    {getStatusBadge(item.status)}
                                                                </div>
                                                                <p className="text-sm font-medium text-slate-800">
                                                                    {item.topikKuliah}
                                                                </p>
                                                                <div className="flex items-center gap-4 text-xs text-slate-500">
                                                                    <span>{item.jamMulai} - {item.jamSelesai}</span>
                                                                    <span>•</span>
                                                                    <span>{item.namaLokasi}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-xs text-slate-400 text-center py-2">
                                                Tidak ada jadwal
                                            </p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {/* Footer */}
                        <div className="mt-6 pt-4 border-t-2 border-slate-200 text-center text-xs text-slate-400">
                            Generated on {new Date().toLocaleString("id-ID")}
                        </div>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>
                        Tutup
                    </Button>
                    <Button
                        onClick={handleExport}
                        disabled={exporting}
                        className="bg-indigo-600 hover:bg-indigo-700"
                    >
                        {exporting ? (
                            <>
                                <div className="animate-spin h-4 w-4 border-2 border-white/20 border-t-white rounded-full mr-2" />
                                Exporting...
                            </>
                        ) : (
                            <>
                                <Download size={16} className="mr-2" />
                                Export PNG
                            </>
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
