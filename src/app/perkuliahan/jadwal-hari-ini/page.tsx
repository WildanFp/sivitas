"use client";

import * as React from "react";
import { TodayScheduleTable } from "@/features/dosen-jadwal/components/TodayScheduleTable";

export default function JadwalHariIni() {
  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Jadwal Hari Ini
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Kelola dan monitor jadwal kuliah Anda hari ini
          </p>
        </div>

        {/* Today's Schedule Table */}
        <TodayScheduleTable />
      </div>
    </div>
  );
}
