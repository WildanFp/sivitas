"use client";

import * as React from "react";
import { Calendar, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useJadwalEvents } from "../hooks/useJadwalByRole";
import { formatDateForApi } from "../utils/dateUtils";

function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function UpcomingEvents() {
  const today = new Date();
  const endDate = new Date(today);
  endDate.setDate(endDate.getDate() + 14);

  const { data, isLoading } = useJadwalEvents({
    tanggal_awal: formatDateForApi(today),
    tanggal_akhir: formatDateForApi(endDate),
    limit: 20,
  });

  const upcoming = React.useMemo(() => {
    const list = data?.data ?? [];
    const todayStr = formatDateForApi(today);
    return list
      .filter((e) => {
        const d = (e as any).tanggal ?? (e as any).date ?? (e as any).start;
        return d && d >= todayStr;
      })
      .slice(0, 5)
      .map((e) => {
        const d = (e as any).tanggal ?? (e as any).date ?? (e as any).start ?? "";
        const dateObj = d ? new Date(d) : today;
        const daysLeft = Math.ceil(
          (dateObj.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
        );
        const title =
          (e as any).namaMatakuliah ?? (e as any).title ?? (e as any).nama ?? (e as any).topikKuliah ?? "Kegiatan";
        return {
          id: String((e as any).id ?? (e as any).idJadwal ?? (e as any).kodeJadwal),
          title,
          date: dateObj.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
          }),
          daysLeft,
          category: "Jadwal",
          color: "text-indigo-500",
          bg: "bg-indigo-50",
        };
      });
  }, [data?.data]);

  return (
    <Card className="rounded-[32px] border-slate-100 shadow-sm bg-white overflow-hidden border-none ring-1 ring-slate-100/50">
      <CardContent className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
            <Calendar size={14} className="text-orange-500" />
            Aktivitas Mendatang
          </h3>
          {upcoming.length > 0 && (
            <Badge className="bg-orange-50 text-orange-600 border-none font-bold text-[10px]">
              {upcoming.length} Baru
            </Badge>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-20 rounded-2xl bg-slate-50 animate-pulse"
              />
            ))}
          </div>
        ) : upcoming.length > 0 ? (
          <div className="space-y-4">
            {upcoming.map((event) => (
              <div
                key={event.id}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-50 hover:bg-white hover:shadow-md hover:border-slate-100 transition-all duration-300 group cursor-pointer"
              >
                <div
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                    event.bg,
                  )}
                >
                  <Calendar size={18} className={event.color} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "text-[9px] font-black uppercase tracking-widest",
                        event.color,
                      )}
                    >
                      {event.category}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                      {event.date}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 truncate leading-snug group-hover:text-indigo-600 transition-colors">
                    {event.title}
                  </h4>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-[10px] font-bold text-slate-400">
                      Tersisa {event.daysLeft} hari lagi
                    </span>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-slate-300 opacity-0 group-hover:opacity-100 group-hover:text-indigo-600 transition-all">
                  <ArrowRight size={14} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center">
            <p className="text-sm font-bold text-slate-400">
              Tidak ada aktivitas mendatang
            </p>
          </div>
        )}

        <Button
          variant="ghost"
          className="w-full text-xs font-bold text-slate-400 hover:text-indigo-600 hover:bg-slate-50 rounded-2xl h-11 border border-dashed border-slate-200 mt-2"
        >
          Lihat Kalender Akademik
        </Button>
      </CardContent>
    </Card>
  );
}
