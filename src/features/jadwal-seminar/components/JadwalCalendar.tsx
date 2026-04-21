"use client";

import * as React from "react";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { JadwalSeminar } from "../types";

interface JadwalCalendarProps {
  seminars: JadwalSeminar[];
  onEventClick: (seminar: JadwalSeminar) => void;
  onDateSelect?: (date: Date) => void;
  variant?: "dosen" | "mahasiswa";
}

export function JadwalCalendar({ seminars, onEventClick, onDateSelect, variant = "dosen" }: JadwalCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const daysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null);
    }

    // Add days of the month
    for (let day = 1; day <= lastDay.getDate(); day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  const days = daysInMonth(currentMonth);
  const seminarsByDate = seminars.reduce((acc, seminar) => {
    const dateKey = new Date(seminar.jadwal).toDateString();
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(seminar);
    return acc;
  }, {} as Record<string, JadwalSeminar[]>);

  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const goToToday = () => {
    setCurrentMonth(new Date());
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    onDateSelect?.(date);
  };

  const subtitleText = variant === "mahasiswa"
    ? "Pilih tanggal untuk melihat detail jadwal"
    : "Pilih tanggal untuk melihat detail seminar";

  return (
    <Card className="rounded-[32px] border-slate-100 shadow-sm bg-white overflow-hidden flex flex-col border-none ring-1 ring-slate-100/50 shadow-indigo-100/20">
      <CardHeader className="p-8 pb-4 flex flex-row items-center justify-between space-y-0">
        <div>
          <CardTitle className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
            <CalendarIcon className="text-indigo-600" size={24} />
            <span>{monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}</span>
            <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
              {seminars.length}
            </span>
          </CardTitle>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
            {subtitleText}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={goToToday}
            className="h-10 rounded-xl text-xs font-bold border-slate-100 text-slate-600 hover:bg-slate-50"
          >
            Hari Ini
          </Button>
          <div className="flex gap-1 bg-slate-50 p-1 rounded-xl border border-slate-100">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-400 hover:text-slate-600 rounded-lg"
              onClick={goToPreviousMonth}
            >
              <ChevronLeft size={16} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-400 hover:text-slate-600 rounded-lg"
              onClick={goToNextMonth}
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
              {day}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-4">
          {days.map((date, index) => {
            const dateSeminars = date ? (seminarsByDate[date.toDateString()] || []) : [];
            const seminarCount = dateSeminars.length;
            const isToday = date?.toDateString() === new Date().toDateString();
            const isSelected = selectedDate && date && date.toDateString() === selectedDate.toDateString();

            return (
              <div
                key={index}
                className="aspect-square relative flex items-center justify-center"
              >
                {date !== null ? (
                  <button
                    onClick={() => handleDateClick(date)}
                    disabled={false}
                    className={`
                      w-full h-full rounded-2xl text-sm font-bold transition-all duration-300 relative flex items-center justify-center gap-1 group
                      ${isSelected
                        ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200 z-10 scale-105'
                        : isToday
                          ? 'ring-2 ring-indigo-500 text-indigo-600 hover:bg-indigo-50'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
                      }
                    `}
                  >
                    <span className="relative z-10">{date.getDate()}</span>
                    {seminarCount > 0 && (
                      <div className="absolute -top-1 -right-1 bg-indigo-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-md">
                        {seminarCount}
                      </div>
                    )}
                    {isSelected && (
                      <div className="absolute top-0 left-0 w-full h-full bg-white/10 rounded-2xl blur-sm" />
                    )}
                  </button>
                ) : null}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
