"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreateActivityModal } from "./CreateActivityModal";

const activityData: Record<
  number,
  { title: string; time: string; color: string }[]
> = {
  8: [
    { title: "Kuis Aljabar Linear", time: "11:00", color: "bg-blue-400" },
    { title: "Batas Akhir Proyek Sains", time: "15:00", color: "bg-red-400" },
    { title: "Sesi Grup Belajar", time: "16:00", color: "bg-yellow-400" },
  ],
  10: [
    { title: "Kuliah Fisika", time: "10:00", color: "bg-green-400" },
    { title: "Tinjauan Desain", time: "14:00", color: "bg-indigo-400" },
  ],
  15: [
    { title: "Konsultasi Matematika", time: "09:00", color: "bg-purple-400" },
  ],
};

export function WeeklyCalendar() {
  const [selectedDate, setSelectedDate] = React.useState<number>(8);
  const days = ["MIN", "SEN", "SEL", "RAB", "KAM", "JUM", "SAB"];
  const dates = [
    { day: 30, current: false },
    { day: 31, current: false },
    { day: 1, current: true },
    { day: 2, current: true },
    { day: 3, current: true },
    { day: 4, current: true },
    { day: 5, current: true },
    { day: 6, current: true },
    { day: 7, current: true },
    { day: 8, current: true, hasActivity: true },
    { day: 9, current: true },
    { day: 10, current: true, hasActivity: true },
    { day: 11, current: true },
    { day: 12, current: true },
    { day: 13, current: true },
    { day: 14, current: true },
    { day: 15, current: true, hasActivity: true },
    { day: 16, current: true },
    { day: 17, current: true },
    { day: 18, current: true },
    { day: 19, current: true },
    { day: 20, current: true },
    { day: 21, current: true },
    { day: 22, current: true },
    { day: 23, current: true },
    { day: 24, current: true },
    { day: 25, current: true },
    { day: 26, current: true },
  ];

  const currentActivities = activityData[selectedDate] || [];

  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm h-full flex flex-col bg-white overflow-hidden">
      <CardHeader className="p-6 pb-0">
        <div className="flex justify-between items-center mb-4">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 border-slate-100 text-slate-400 hover:text-slate-600 rounded-lg transition-colors"
          >
            <ChevronLeft size={18} />
          </Button>
          <h3 className="text-sm font-semibold text-slate-800 tracking-tight">
            Maret 2025
          </h3>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 border-slate-100 text-slate-400 hover:text-slate-600 rounded-lg transition-colors"
          >
            <ChevronRight size={18} />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-6 flex-1 flex flex-col gap-6">
        <div className="grid grid-cols-7 gap-y-2 text-center">
          {days.map((day) => (
            <span
              key={day}
              className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest pb-2"
            >
              {day}
            </span>
          ))}
          {dates.map((date, i) => (
            <div
              key={i}
              className="flex justify-center items-center relative py-1"
            >
              <Button
                variant="ghost"
                onClick={() => date.current && setSelectedDate(date.day)}
                className={cn(
                  "w-9 h-9 rounded-xl text-xs font-semibold transition-all relative",
                  selectedDate === date.day && date.current
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:text-white"
                    : !date.current
                      ? "text-slate-200 hover:text-slate-200 cursor-default"
                      : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600",
                )}
              >
                {date.day}
                {date.hasActivity && selectedDate !== date.day && (
                  <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-indigo-400 rounded-full" />
                )}
              </Button>
            </div>
          ))}
        </div>

        {/* Dynamic Activity Section under the calendar */}
        <div
          key={selectedDate}
          className="mt-auto border-t border-slate-50 pt-6 animate-in fade-in slide-in-from-bottom-2 duration-500"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
              Detail Aktivitas — {selectedDate} Maret
            </h4>
            <CreateActivityModal selectedDate={selectedDate} />
          </div>

          <div className="space-y-4">
            {currentActivities.length > 0 ? (
              currentActivities.map((activity, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn("w-1.5 h-7 rounded-full", activity.color)}
                    />
                    <div className="space-y-0.5">
                      <p className="text-sm font-semibold text-slate-800 tracking-tight leading-none group-hover:text-indigo-600 transition-colors">
                        {activity.title}
                      </p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        Aktivitas Akademik
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-500 font-bold tabular-nums bg-slate-50 px-2 py-1 rounded-md">
                    {activity.time}
                  </span>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-6 bg-slate-50/50 rounded-2xl border border-dashed border-slate-100">
                <p className="text-[11px] text-slate-400 font-medium">
                  Tidak ada aktivitas terjadwal
                </p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
