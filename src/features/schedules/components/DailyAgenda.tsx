"use client";

import * as React from "react";
import { Clock, MapPin, User, ArrowRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useJadwalByDate } from "../hooks/useJadwalByRole";
import { jadwalToScheduleEvent } from "../utils/transformJadwal";
import { formatDateForApi } from "../utils/dateUtils";
import type { ScheduleEventUI } from "../utils/transformJadwal";

interface DailyAgendaProps {
  selectedDate: Date;
}

export function DailyAgenda({ selectedDate }: DailyAgendaProps) {
  const tanggal = formatDateForApi(selectedDate);
  const { data, isLoading, isError } = useJadwalByDate({
    tanggal,
    limit: 100,
    offset: 0,
  });

  const events: ScheduleEventUI[] = React.useMemo(() => {
    const list = data?.data ?? [];
    return list
      .map((item, i) => jadwalToScheduleEvent(item, i, selectedDate))
      .sort((a, b) => {
        const aM = parseTimeToMinutes(a.time);
        const bM = parseTimeToMinutes(b.time);
        return aM - bM;
      });
  }, [data?.data, selectedDate]);

  const dayLabel = selectedDate.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
  });

  return (
    <div className="space-y-6 flex flex-col h-full max-h-[520px] overflow-hidden bg-white/40 backdrop-blur-sm rounded-[32px] p-6 border border-slate-100 shadow-sm shadow-indigo-100/10">
      <div className="flex items-center justify-between px-2 shrink-0">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
          Agenda Hari Ini ({dayLabel})
        </h3>
        <Button
          variant="ghost"
          className="text-[10px] font-black text-indigo-600 hover:bg-indigo-50 rounded-xl px-4 py-0 h-8 uppercase tracking-widest"
        >
          Sinkronisasi
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar relative">
        {isLoading ? (
          <div className="h-full flex flex-col items-center justify-center py-24 space-y-4">
            <div className="w-12 h-12 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
            <p className="text-sm font-bold text-slate-400">Memuat jadwal...</p>
          </div>
        ) : isError ? (
          <div className="h-full flex flex-col items-center justify-center py-24 text-center space-y-4">
            <div className="w-16 h-16 bg-red-50 rounded-3xl flex items-center justify-center text-red-200">
              <Clock size={32} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-400">
                Gagal memuat jadwal
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Periksa koneksi atau coba lagi nanti
              </p>
            </div>
          </div>
        ) : events.length > 0 ? (
          <div className="space-y-8 relative pl-6 pr-2 py-4">
            <div className="absolute left-[31px] top-0 bottom-0 w-0.5 bg-slate-100" />
            {events.map((event, i) => (
              <div
                key={event.id}
                className="relative flex gap-8 animate-in fade-in slide-in-from-right-4 duration-500"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex flex-col items-center shrink-0 w-12 pt-1.5">
                  <div
                    className={cn(
                      "w-3 h-3 rounded-full border-4 border-white shadow-md z-10 transition-all duration-500",
                      event.status === "Sedang Berlangsung"
                        ? "bg-indigo-600 scale-125 ring-4 ring-indigo-50"
                        : event.status === "Selesai"
                          ? "bg-teal-500"
                          : "bg-slate-300",
                    )}
                  />
                  <span className="text-[10px] font-black text-slate-400 mt-2 tabular-nums">
                    {event.time}
                  </span>
                </div>
                <Card
                  className={cn(
                    "flex-1 rounded-[24px] border-slate-100 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md hover:-translate-y-1 group min-w-0 bg-white",
                    event.status === "Sedang Berlangsung"
                      ? "ring-2 ring-indigo-500/10 shadow-indigo-100/50"
                      : "",
                  )}
                >
                  <CardContent className="p-0">
                    <div className="flex h-full">
                      <div
                        className={cn(
                          "w-1.5 shrink-0 transition-opacity group-hover:opacity-80",
                          event.color,
                        )}
                      />
                      <div className="p-5 flex-1 space-y-4 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className={cn(
                                  "text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full",
                                  event.lightColor,
                                  event.iconColor,
                                )}
                              >
                                {event.category}
                              </span>
                              {event.status === "Sedang Berlangsung" && (
                                <span className="flex items-center gap-1.5">
                                  <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                                  </span>
                                  <span className="text-[9px] font-bold text-teal-600 uppercase tracking-widest">
                                    Sekarang
                                  </span>
                                </span>
                              )}
                            </div>
                            <h4 className="text-sm font-bold text-slate-800 leading-tight truncate group-hover:text-indigo-600 transition-colors">
                              {event.title}
                            </h4>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-slate-300 rounded-xl hover:text-slate-600 shrink-0"
                          >
                            <MoreHorizontal size={18} />
                          </Button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 min-w-0">
                            <div className="w-7 h-7 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400 group-hover:text-indigo-500 transition-colors shrink-0">
                              <MapPin size={12} />
                            </div>
                            <span className="truncate">{event.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-[11px] font-medium text-slate-500 min-w-0">
                            <div className="w-7 h-7 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400 group-hover:text-indigo-500 transition-colors shrink-0">
                              <User size={12} />
                            </div>
                            <span className="truncate">{event.teacher}</span>
                          </div>
                        </div>
                        <div className="pt-4 border-t border-slate-50 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-[9px] font-bold text-slate-400 uppercase tracking-widest truncate">
                            <Clock size={11} />
                            {event.duration} • Selesai {event.endTime}
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 text-indigo-600 text-[10px] font-black uppercase tracking-wider gap-1 rounded-xl group-hover:bg-indigo-50 shrink-0 px-2"
                          >
                            Detail <ArrowRight size={12} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center py-24 text-center space-y-4">
            <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-200">
              <Clock size={32} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-400">
                Tidak ada agenda untuk tanggal ini
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Nikmati waktu istirahat Anda!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function parseTimeToMinutes(t?: string): number {
  if (!t) return 0;
  const parts = String(t).split(":");
  const h = parseInt(parts[0] ?? "0", 10);
  const m = parseInt(parts[1] ?? "0", 10);
  return h * 60 + m;
}
