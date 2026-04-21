"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function CalendarWidget() {
  const [selectedDate, setSelectedDate] = React.useState<number>(20);
  const days = ["MIN", "SEN", "SEL", "RAB", "KAM", "JUM", "SAB"];

  // Simplified date generation for March 2026 (assuming current time is around then)
  const dates = Array.from({ length: 31 }, (_, i) => ({
    day: i + 1,
    current: true,
    hasActivity: [5, 8, 12, 15, 20, 22, 28].includes(i + 1),
  }));

  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden">
      <CardHeader className="p-6 pb-2">
        <div className="flex justify-between items-center">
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
      </CardHeader>

      <CardContent className="p-6 pt-2">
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
      </CardContent>
    </Card>
  );
}
