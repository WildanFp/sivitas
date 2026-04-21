"use client";

import * as React from "react";
import { Calendar, Search, Filter, Download, Plus } from "lucide-react";
import { CalendarView } from "@/features/schedules/components/CalendarView";
import { DailyAgenda } from "@/features/schedules/components/DailyAgenda";
import { UpcomingEvents } from "@/features/schedules/components/UpcomingEvents";
import { PersonalReminders } from "@/features/schedules/components/PersonalReminders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function SchedulesPage() {
  const [selectedDate, setSelectedDate] = React.useState<Date>(() => new Date());

  return (
    <div className="min-h-screen bg-[#fafbfc] px-4 py-4">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
            Jadwal Akademik
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
              <Calendar size={12} />
              Portal Agenda
            </span>
          </h1>
          <p className="text-sm font-medium text-slate-400">
            Kelola kegiatan perkuliahan, tenggat waktu tugas, dan agenda kampus
            dalam satu tampilan terpadu
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
          >
            <Download size={14} />
            Unduh Jadwal
          </Button>
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2">
            <Plus size={16} />
            Buat Agenda Baru
          </Button>
        </div>
      </div>

      {/* Controls Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm mb-4">
        <div className="flex items-center gap-2">
          <div className="relative w-64">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={16}
            />
            <Input
              placeholder="Cari kegiatan atau agenda..."
              className="pl-9 h-10 bg-slate-50 border-none rounded-xl focus-visible:ring-indigo-600/20 text-sm font-medium"
            />
          </div>
          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 border-slate-100 text-slate-400 hover:text-indigo-600 rounded-xl bg-slate-50 border-none"
          >
            <Filter size={18} />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hidden md:block">
            {selectedDate.toLocaleDateString("id-ID", {
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Calendar & Reminders */}
        <div className="lg:col-span-12 xl:col-span-8 space-y-6">
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000">
            <CalendarView
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
            />
          </div>
          <div
            className="animate-in fade-in slide-in-from-bottom-6 duration-1000"
            style={{ animationDelay: "200ms" }}
          >
            <PersonalReminders />
          </div>
        </div>

        {/* Right Column: Agenda & Upcoming */}
        <div className="lg:col-span-12 xl:col-span-4 space-y-6">
          <div
            className="animate-in fade-in slide-in-from-right-6 duration-1000"
            style={{ animationDelay: "300ms" }}
          >
            <DailyAgenda selectedDate={selectedDate} />
          </div>
          <div
            className="animate-in fade-in slide-in-from-right-6 duration-1000"
            style={{ animationDelay: "500ms" }}
          >
            <UpcomingEvents />
          </div>
        </div>
      </div>
    </div>
  );
}
