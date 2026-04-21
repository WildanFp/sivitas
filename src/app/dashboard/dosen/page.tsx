"use client";

import * as React from "react";
import { DosenStatsCards } from "@/features/dosen-dashboard/components/DosenStatsCards";
import { TodayScheduleCard } from "@/features/dosen-dashboard/components/TodayScheduleCard";

export default function DosenDashboard() {
  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            Dashboard Dosen
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Selamat datang di portal akademik dosen
          </p>
        </div>

        {/* Top Stats Section */}
        <DosenStatsCards />

        {/* Today's Schedule */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-1 min-h-[500px]">
            <TodayScheduleCard />
          </div>
        </section>
      </div>
    </div>
  );
}
