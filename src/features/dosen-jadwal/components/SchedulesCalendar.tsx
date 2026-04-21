"use client";

import * as React from "react";
import { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useDosenWeekSchedule } from "../hooks/useDosenJadwal";
import type { DosenJadwalItem } from "../types/dosenJadwal";
import { cn } from "@/lib/utils";

// Simple calendar view component (placeholder for FullCalendar integration)
export function SchedulesCalendar() {
    const [currentWeekStart, setCurrentWeekStart] = useState<Date>(() => {
        const today = new Date();
        const day = today.getDay();
        const diff = today.getDate() - day + (day === 0 ? -6 : 1); // Adjust to Monday
        const monday = new Date(today.setDate(diff));
        return monday;
    });

    const getWeekDates = useCallback((startDate: Date) => {
        const dates = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + i);
            dates.push(date);
        }
        return dates;
    }, []);

    const weekDates = getWeekDates(currentWeekStart);

    const startDateStr = currentWeekStart.toISOString().split("T")[0];
    const endDate = new Date(currentWeekStart);
    endDate.setDate(endDate.getDate() + 6);
    const endDateStr = endDate.toISOString().split("T")[0];

    const { data: weekSchedule, isLoading } = useDosenWeekSchedule({
        tanggal_awal: startDateStr,
        tanggal_akhir: endDateStr,
    });

    const handlePrevWeek = () => {
        const newDate = new Date(currentWeekStart);
        newDate.setDate(newDate.getDate() - 7);
        setCurrentWeekStart(newDate);
    };

    const handleNextWeek = () => {
        const newDate = new Date(currentWeekStart);
        newDate.setDate(newDate.getDate() + 7);
        setCurrentWeekStart(newDate);
    };

    const handleToday = () => {
        const today = new Date();
        const day = today.getDay();
        const diff = today.getDate() - day + (day === 0 ? -6 : 1);
        setCurrentWeekStart(new Date(today.setDate(diff)));
    };

    const getScheduleForDate = (date: Date) => {
        const dateStr = date.toISOString().split("T")[0];
        return weekSchedule?.data?.filter((item: DosenJadwalItem) =>
            item.tanggal === dateStr
        ) || [];
    };

    const isToday = (date: Date) => {
        const today = new Date();
        return date.toDateString() === today.toDateString();
    };

    const getDayName = (date: Date) => {
        const days = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
        return days[date.getDay()];
    };

    const getDayNumber = (date: Date) => {
        return date.getDate();
    };

    const getStatusColor = (status: number) => {
        switch (status) {
            case 1: return "bg-blue-50 text-blue-600 border-blue-200";
            case 2: return "bg-yellow-50 text-yellow-600 border-yellow-200";
            case 3: return "bg-green-50 text-green-600 border-green-200";
            default: return "bg-slate-50 text-slate-600 border-slate-200";
        }
    };

    const weekRangeStr = `${weekDates[0].toLocaleDateString("id-ID", { day: "numeric", month: "short" })} - ${weekDates[6].toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}`;

    return (
        <Card className="rounded-2xl border-slate-100 shadow-sm">
            <CardHeader className="p-6 pb-4">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight">
                        Kalender Mingguan
                    </CardTitle>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={handleToday}>
                            Hari Ini
                        </Button>
                        <Button variant="ghost" size="icon" onClick={handlePrevWeek}>
                            <ChevronLeft size={18} />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={handleNextWeek}>
                            <ChevronRight size={18} />
                        </Button>
                    </div>
                </div>
                <p className="text-sm text-slate-500 mt-2 text-center">
                    {weekRangeStr}
                </p>
            </CardHeader>

            <CardContent className="p-6">
                {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin h-8 w-8 border-2 border-slate-300 border-t-slate-600 rounded-full" />
                    </div>
                ) : (
                    <div className="grid grid-cols-7 gap-2">
                        {weekDates.map((date) => {
                            const daySchedules = getScheduleForDate(date);
                            const today = isToday(date);

                            return (
                                <div
                                    key={date.toISOString()}
                                    className={cn(
                                        "min-h-[120px] rounded-lg border p-2 flex flex-col",
                                        today
                                            ? "bg-indigo-50 border-indigo-200"
                                            : "bg-white border-slate-100"
                                    )}
                                >
                                    <div className="text-center mb-2">
                                        <p className="text-[10px] text-slate-500 font-semibold uppercase">
                                            {getDayName(date)}
                                        </p>
                                        <p
                                            className={cn(
                                                "text-sm font-bold",
                                                today
                                                    ? "text-indigo-600"
                                                    : "text-slate-800"
                                            )}
                                        >
                                            {getDayNumber(date)}
                                        </p>
                                    </div>

                                    <div className="flex-1 space-y-1 overflow-y-auto">
                                        {daySchedules.slice(0, 3).map((item, idx) => (
                                            <div
                                                key={`${item.kodeJadwal}-${idx}`}
                                                className={cn(
                                                    "text-[9px] p-1 rounded border truncate",
                                                    getStatusColor(item.status)
                                                )}
                                                title={`${item.topikKuliah} (${item.jamMulai})`}
                                            >
                                                <div className="font-medium truncate">
                                                    {item.kodeBlok}
                                                </div>
                                                <div className="truncate">
                                                    {item.jamMulai}
                                                </div>
                                            </div>
                                        ))}
                                        {daySchedules.length > 3 && (
                                            <div
                                                className="text-[9px] text-slate-500 text-center"
                                                title={`${daySchedules.length - 3} jadwal lainnya`}
                                            >
                                                +{daySchedules.length - 3}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
