"use client";

import * as React from "react";
import { useState } from "react";
import { List, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SchedulesTable } from "@/features/dosen-jadwal/components/SchedulesTable";
import { SchedulesCalendar } from "@/features/dosen-jadwal/components/SchedulesCalendar";
import { CalendarExport } from "@/features/dosen-jadwal/components/CalendarExport";
import { ScheduleDetailModal } from "@/features/dosen-jadwal/components/ScheduleDetailModal";
import type { DosenJadwalItem } from "@/features/dosen-jadwal/types/dosenJadwal";

type ViewMode = "table" | "calendar";

export default function JadwalPerkuliahan() {
    const [viewMode, setViewMode] = useState<ViewMode>("table");
    const [isExportOpen, setIsExportOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<DosenJadwalItem | null>(null);
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    const handleViewDetail = (item: DosenJadwalItem) => {
        setSelectedItem(item);
        setIsDetailOpen(true);
    };

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                        Jadwal Perkuliahan
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Kelola dan lihat jadwal kuliah Anda
                    </p>
                </div>

                {/* View Mode Toggle */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                        <Button
                            variant={viewMode === "table" ? "default" : "ghost"}
                            size="sm"
                            onClick={() => setViewMode("table")}
                            className={viewMode === "table" ? "shadow-sm" : ""}
                        >
                            <List size={16} className="mr-2" />
                            Table View
                        </Button>
                        <Button
                            variant={viewMode === "calendar" ? "default" : "ghost"}
                            size="sm"
                            onClick={() => setViewMode("calendar")}
                            className={viewMode === "calendar" ? "shadow-sm" : ""}
                        >
                            <Calendar size={16} className="mr-2" />
                            Calendar View
                        </Button>
                    </div>

                    <Button
                        variant="outline"
                        onClick={() => setIsExportOpen(true)}
                    >
                        Export Calendar
                    </Button>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 gap-6">
                    {viewMode === "table" ? (
                        <SchedulesTable />
                    ) : (
                        <SchedulesCalendar />
                    )}
                </div>

                {/* Modals */}
                <CalendarExport
                    isOpen={isExportOpen}
                    onClose={() => setIsExportOpen(false)}
                />
                <ScheduleDetailModal
                    isOpen={isDetailOpen}
                    onClose={() => {
                        setIsDetailOpen(false);
                        setSelectedItem(null);
                    }}
                    item={selectedItem}
                />
            </div>
        </div>
    );
}
