"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calculator,
  Beaker,
  BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const scheduleItems = [
  {
    time: "08:00",
    duration: "90 menit",
    title: "Matematika Tingkat Lanjut",
    location: "Ruang 402, Gedung A",
    color: "bg-indigo-500",
    lightColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
    teacher: "Prof. Alberto Ricci",
    icon: Calculator,
  },
  {
    time: "10:00",
    duration: "90 menit",
    title: "Lab Kimia Organik",
    location: "Lab 3, Blok Sains",
    color: "bg-teal-500",
    lightColor: "bg-teal-50",
    iconColor: "text-teal-600",
    status: "Sedang Berlangsung",
    teacher: "Dr. Elena Gilbert",
    icon: Beaker,
  },
  {
    time: "13:00",
    duration: "90 menit",
    title: "Sejarah Dunia",
    location: "Auditorium 1",
    color: "bg-pink-500",
    lightColor: "bg-pink-50",
    iconColor: "text-pink-600",
    status: "Mendatang",
    teacher: "Prof. Marcus Aurelius Theodore III",
    icon: BookOpen,
  },
  {
    time: "15:00",
    duration: "60 menit",
    title: "Sejarah Seni",
    location: "Studio 2",
    color: "bg-teal-500",
    lightColor: "bg-teal-50",
    iconColor: "text-teal-600",
    status: "Mendatang",
    teacher: "Ms. Sophia Loren",
    icon: BookOpen,
  },
];

export function SidebarSchedule() {
  const [selectedDate, setSelectedDate] = React.useState<number>(20);
  const days = ["MIN", "SEN", "SEL", "RAB", "KAM", "JUM", "SAB"];

  const dates = Array.from({ length: 31 }, (_, i) => ({
    day: i + 1,
    current: true,
    hasActivity: [5, 8, 12, 15, 20, 22, 28].includes(i + 1),
  }));

  const displayItems = scheduleItems.slice(0, 3);

  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden flex flex-col">
      {/* Calendar Section */}
      <div className="p-4 pb-0">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-semibold text-slate-800 tracking-tight">
            Januari 2026
          </h3>
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="icon"
              className="h-7 w-7 border-slate-100 text-slate-400 hover:text-slate-600 rounded-lg transition-colors"
            >
              <ChevronLeft size={14} />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-7 w-7 border-slate-100 text-slate-400 hover:text-slate-600 rounded-lg transition-colors"
            >
              <ChevronRight size={14} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-y-1 text-center mb-2">
          {days.map((day) => (
            <span
              key={day}
              className="text-[10px] font-black text-slate-300 uppercase tracking-widest"
            >
              {day[0]}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center">
          {dates.map((date, i) => (
            <div key={i} className="flex justify-center items-center py-1">
              <button
                onClick={() => setSelectedDate(date.day)}
                className={cn(
                  "w-8 h-8 rounded-xl text-[11px] font-bold transition-all relative flex items-center justify-center",
                  selectedDate === date.day
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600",
                )}
              >
                {date.day}
                {date.hasActivity && selectedDate !== date.day && (
                  <div className="absolute bottom-1 w-1 h-1 bg-teal-400 rounded-full" />
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-50 mx-6" />

      {/* Timeline Section */}
      <div className="p-4 pt-4">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">
          Garis Waktu Jadwal
        </h3>
        <div className="space-y-6">
          {displayItems.map((item, index) => (
            <div key={index} className="flex gap-4 group">
              {/* Left Indicator - Aligned with Title */}
              <div className="flex flex-col items-center pt-1.5">
                <div
                  className={cn(
                    "w-2 h-2 rounded-full ring-4 ring-white shadow-sm z-10",
                    item.color,
                    item.status === "Current" && "animate-pulse",
                  )}
                />
                {index !== displayItems.length - 1 && (
                  <div className="w-0.5 h-full bg-slate-100 mt-1" />
                )}
              </div>

              {/* Content Box */}
              <div className="flex-1 min-w-0 pb-6">
                <div className="flex items-start justify-between gap-4">
                  {/* Title and Icon */}
                  <div className="flex items-start gap-2 flex-1 min-w-0">
                    <div className="space-y-1">
                      <h4
                        className={cn(
                          "text-sm font-semibold tracking-tight transition-colors truncate",
                          item.status === "Sedang Berlangsung"
                            ? "text-indigo-600"
                            : "text-slate-800",
                        )}
                      >
                        {item.title}
                      </h4>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <div className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
                          <MapPin
                            size={10}
                            className="text-slate-300 shrink-0"
                          />
                          <span className="truncate">{item.location}</span>
                        </div>
                        <div className="text-[10px] font-semibold text-slate-300 px-[14px] truncate">
                          {item.teacher}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className={cn(
                      "relative p-2 rounded-xl transition-all shrink-0 flex items-center justify-center",
                      item.lightColor,
                      item.iconColor,
                    )}
                  >
                    <item.icon size={20} />
                  </div>

                  {/* Time and Duration (Right) */}
                  <div className="text-right shrink-0">
                    <p className="text-[11px] font-black text-slate-800 tabular-nums">
                      {item.time}
                    </p>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                      {item.duration}
                    </p>
                    {item.status === "Sedang Berlangsung" && (
                      <span className="inline-block mt-1 text-[8px] font-black uppercase tracking-widest text-teal-600 bg-teal-50 px-1.5 py-0.5 rounded-full">
                        Sekarang
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {scheduleItems.length > 3 && (
          <div className="text-start">
            <button className="text-[11px] font-base italic text-indigo-600 hover:text-indigo-700 hover:underline transition-all">
              Lihat semua garis waktu jadwal
            </button>
          </div>
        )}
      </div>
    </Card>
  );
}
