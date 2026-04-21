"use client";

import * as React from "react";
import {
  Users,
  Calendar,
  FileText,
  ClipboardCheck,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useDosenDashboard } from "../hooks/useDosenDashboard";

interface StatCardProps {
  title: string;
  value: string;
  trend?: string;
  description?: string;
  icon: any;
  colorClass: string;
  children?: React.ReactNode;
  onClick?: () => void;
}

const StatCard = ({
  title,
  value,
  trend,
  description,
  icon: Icon,
  colorClass,
  children,
  onClick,
}: StatCardProps) => (
  <Card
    className={cn(
      "rounded-2xl border-slate-100 shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white",
      onClick && "cursor-pointer"
    )}
    onClick={onClick}
  >
    <CardContent className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div className={cn("p-2 rounded-xl shadow-sm", colorClass)}>
          <Icon size={20} className="text-white" />
        </div>
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-1 text-center">
          {title}
        </p>
        <div className="w-11 flex justify-end">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-slate-300 hover:text-slate-600 transition-colors"
          >
            <MoreHorizontal size={20} />
          </Button>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-black text-slate-800 tracking-tighter">
            {value}
          </h3>
          {trend && (
            <Badge className="bg-green-50 text-green-600 border-none font-semibold text-[10px] h-5 px-1.5 flex items-center gap-0.5">
              {trend}
            </Badge>
          )}
        </div>
      </div>

      {description && (
        <p className="text-[11px] text-slate-400 mt-2 leading-relaxed font-medium">
          {description}
        </p>
      )}

      {children && <div className="mt-2">{children}</div>}
    </CardContent>
  </Card>
);

export function DosenStatsCards() {
  const { mahasiswaBimbingan, dataLogbook, jadwalBimbingan } = useDosenDashboard();

  const mahasiswaCount = mahasiswaBimbingan.data?.data?.count || 0;
  const logbookCount = dataLogbook.data?.data?.count || 0;
  const jadwalCount = jadwalBimbingan.data?.data?.count || 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Mahasiswa Bimbingan"
        value={mahasiswaCount.toString()}
        description="Total mahasiswa di bawah bimbingan akademik"
        icon={Users}
        colorClass="bg-indigo-600"
      >
        <div className="flex items-end gap-1 h-12">
          {[40, 70, 45, 90, 60].map((h, i) => (
            <div
              key={i}
              className="flex-1 bg-indigo-200 rounded-sm"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </StatCard>

      <StatCard
        title="Jadwal Hari Ini"
        value="0"
        description="Kelas yang dijadwalkan untuk hari ini"
        icon={Calendar}
        colorClass="bg-teal-400"
      >
        <div className="flex items-end h-8 gap-0.5">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "flex-1 h-full rotate-45 border-r-2 border-teal-400",
                i % 2 === 0 ? "opacity-30" : "opacity-10",
              )}
            />
          ))}
        </div>
        <p className="text-[10px] text-slate-400 mt-2 text-right font-medium">
          0 sedang berlangsung
        </p>
      </StatCard>

      <StatCard
        title="Tugas Belum Dinilai"
        value="0"
        icon={FileText}
        colorClass="bg-pink-400"
      >
        <div className="space-y-3 mt-2">
          <div className="flex justify-between items-center text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-yellow-400" />
              <span className="text-slate-500 font-semibold">Menunggu</span>
            </div>
            <span className="font-black text-slate-800">0</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-400" />
              <span className="text-slate-500 font-semibold">Terlambat</span>
            </div>
            <span className="font-black text-slate-800">0</span>
          </div>
        </div>
      </StatCard>

      <StatCard
        title="Jadwal Bimbingan"
        value={jadwalCount.toString()}
        description="Jadwal bimbingan akademik yang akan datang"
        icon={ClipboardCheck}
        colorClass="bg-slate-400"
      >
        <div className="flex items-end h-8 gap-0.5 mt-2">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "flex-1 h-full -rotate-45 border-l-2 border-indigo-400",
                i % 2 === 0 ? "opacity-30" : "opacity-10",
              )}
            />
          ))}
        </div>
        <p className="text-[10px] text-slate-400 mt-2 text-right font-medium">
          {jadwalCount > 0 ? `${jadwalCount} tersedia` : "Tidak ada jadwal"}
        </p>
      </StatCard>
    </div>
  );
}
