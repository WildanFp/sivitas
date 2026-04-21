"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { dayNames } from "@/app/dosen/jadwal/constants";
import { getMonthRange } from "../utils/dateUtils";
import { useJadwalEvents } from "../hooks/useJadwalByRole";

interface CalendarViewProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
}

export function CalendarView({
  selectedDate,
  onSelectDate,
}: CalendarViewProps) {
  const [viewMonth, setViewMonth] = React.useState<Date>(() => new Date(selectedDate));

  const { start, end } = getMonthRange(viewMonth);
  const { data: eventsData, isLoading } = useJadwalEvents({
    tanggal_awal: start,
    tanggal_akhir: end,
    limit: 500,
  });

  const totalEvents = (eventsData?.data ?? []).length;

  // Count events per date
  const eventsByDate = React.useMemo(() => {
    const map: Record<number, number> = {};
    (eventsData?.data ?? []).forEach((e) => {
      // Handle both DosenCalendarEvent and JadwalEventsItem
      const d = (e as any).tanggal ?? (e as any).date ?? (e as any).start;
      if (d) {
        const day = new Date(d).getDate();
        map[day] = (map[day] ?? 0) + 1;
      }
    });
    return map;
  }, [eventsData?.data]);

  const daysWithActivity = React.useMemo(() => {
    const set = new Set<number>();
    (eventsData?.data ?? []).forEach((e) => {
      // Handle both DosenCalendarEvent and JadwalEventsItem
      const d = (e as any).tanggal ?? (e as any).date ?? (e as any).start;
      if (d) {
        const day = new Date(d).getDate();
        set.add(day);
      }
    });
    return set;
  }, [eventsData?.data]);

  const currentMonth = viewMonth.getMonth();
  const currentYear = viewMonth.getFullYear();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const startDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();

  const calendarDays: { day: number | null; current: boolean; eventCount: number }[] = [];

  for (let i = 0; i < startDayOfWeek; i++) {
    calendarDays.push({ day: null, current: false, eventCount: 0 });
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push({
      day: i,
      current: true,
      eventCount: eventsByDate[i] ?? 0,
    });
  }

  const monthNames = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
  ];

  const handlePrevMonth = () => {
    setViewMonth((d) => new Date(d.getFullYear(), d.getMonth() - 1));
  };
  const handleNextMonth = () => {
    setViewMonth((d) => new Date(d.getFullYear(), d.getMonth() + 1));
  };
  const handleSelectDay = (day: number) => {
    onSelectDate(new Date(currentYear, currentMonth, day));
  };

  const isSelected = (day: number) =>
    selectedDate.getDate() === day &&
    selectedDate.getMonth() === currentMonth &&
    selectedDate.getFullYear() === currentYear;

  return (
    <Card className="rounded-[32px] border-slate-100 shadow-sm bg-white overflow-hidden flex flex-col border-none ring-1 ring-slate-100/50 shadow-indigo-100/20">
      <CardHeader className="p-8 pb-4 flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
            <CalendarIcon className="text-indigo-600" size={24} />
            <span>{monthNames[currentMonth]} {currentYear}</span>
            <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
              {totalEvents}
            </span>
          </CardTitle>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
            Pilih tanggal untuk melihat detail jadwal
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 border-slate-100 text-slate-400 hover:text-indigo-600 hover:bg-slate-50 rounded-xl transition-all"
          >
            <Filter size={18} />
          </Button>
          <div className="flex gap-1 bg-slate-50 p-1 rounded-xl border border-slate-100">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-400 hover:text-slate-600 rounded-lg"
              onClick={handlePrevMonth}
            >
              <ChevronLeft size={16} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-400 hover:text-slate-600 rounded-lg"
              onClick={handleNextMonth}
            >
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-8 pt-6 flex-1">
        <div className="grid grid-cols-7 gap-4 text-center mb-6">
          {dayNames.map((day) => (
            <span
              key={day}
              className="text-[11px] font-black text-slate-300 uppercase tracking-[0.2em]"
            >
              {day.substring(0, 3)}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-4">
          {calendarDays.map((date, i) => (
            <div
              key={i}
              className="aspect-square relative flex items-center justify-center"
            >
              {date.day !== null ? (
                <button
                  onClick={() => handleSelectDay(date.day!)}
                  disabled={isLoading}
                  className={cn(
                    "w-full h-full rounded-2xl text-sm font-bold transition-all duration-300 relative flex flex-col items-center justify-center gap-1 group",
                    isSelected(date.day)
                      ? "bg-indigo-600 text-white shadow-xl shadow-indigo-200 z-10 scale-105"
                      : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600",
                  )}
                >
                  <span className="relative z-10">{date.day}</span>
                  {date.eventCount > 0 && (
                    <div className="absolute -top-1 -right-1 bg-indigo-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-md">
                      {date.eventCount}
                    </div>
                  )}
                  {isSelected(date.day) && (
                    <div className="absolute top-0 left-0 w-full h-full bg-white/10 rounded-2xl blur-sm" />
                  )}
                </button>
              ) : null}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
