"use client";

import * as React from "react";
import {
  CalendarDays,
  Stethoscope,
  ClipboardCheck,
  Star,
  MoreHorizontal,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface StatCardProps {
  title: string;
  value: string;
  trend?: string;
  description?: string;
  icon: any;
  colorClass: string;
  children?: React.ReactNode;
}

const StatCard = ({
  title,
  value,
  trend,
  description,
  icon: Icon,
  colorClass,
  children,
}: StatCardProps) => (
  <Card className="rounded-2xl border-slate-100 shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white">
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
              <ArrowUpRight size={8} strokeWidth={4} /> {trend}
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

export function ClerkshipStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Hari Selesai"
        value="120/180"
        trend="5 Hari"
        description="Anda telah menyelesaikan 66% masa clerkship"
        icon={CalendarDays}
        colorClass="bg-indigo-600"
      >
        <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
          <div className="bg-indigo-600 h-full w-[66%] rounded-full transition-all duration-1000" />
        </div>
      </StatCard>

      <StatCard
        title="Rotasi Aktif"
        value="Pediatri"
        description="RSUD Kota Tangerang - Minggu ke-3"
        icon={Stethoscope}
        colorClass="bg-teal-400"
      >
        <div className="flex -space-x-2 mt-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[8px] font-bold text-slate-500"
            >
              {i}
            </div>
          ))}
          <div className="w-6 h-6 rounded-full border-2 border-white bg-indigo-50 flex items-center justify-center text-[8px] font-bold text-indigo-600">
            +4
          </div>
        </div>
      </StatCard>

      <StatCard
        title="Logbook Pending"
        value="4"
        trend="2 Baru"
        description="Segera lengkapi logbook harian Anda"
        icon={ClipboardCheck}
        colorClass="bg-pink-400"
      >
        <div className="flex items-center gap-2 mt-2">
          <Badge
            variant="outline"
            className="text-[9px] border-pink-200 text-pink-600 px-1 py-0"
          >
            Anamnesis
          </Badge>
          <Badge
            variant="outline"
            className="text-[9px] border-pink-200 text-pink-600 px-1 py-0"
          >
            Tindakan
          </Badge>
        </div>
      </StatCard>

      <StatCard
        title="Skor Rata-rata"
        value="88.5"
        trend="2.1"
        description="Performa Anda di atas rata-rata kelompok"
        icon={Star}
        colorClass="bg-yellow-400"
      >
        <div className="flex gap-0.5 mt-2">
          {[1, 2, 3, 4].map((i) => (
            <Star
              key={i}
              size={10}
              className="fill-yellow-400 text-yellow-400"
            />
          ))}
          <Star size={10} className="text-slate-200" />
        </div>
      </StatCard>
    </div>
  );
}
