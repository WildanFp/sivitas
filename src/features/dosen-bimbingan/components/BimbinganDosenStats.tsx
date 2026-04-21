"use client";

import * as React from "react";
import {
  FileText,
  Calendar,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BimbinganDosen } from "../types";

interface BimbinganDosenStatsProps {
  bimbingan: BimbinganDosen[];
}

export function BimbinganDosenStats({ bimbingan }: BimbinganDosenStatsProps) {
  const totalBimbingan = bimbingan.length;
  const scheduledBimbingan = bimbingan.filter((b) => b.status === "scheduled").length;
  const completedBimbingan = bimbingan.filter((b) => b.status === "completed").length;
  const pendingBimbingan = bimbingan.filter(
    (b) => b.status === "pending" || b.status === "submitted"
  ).length;

  const stats = [
    {
      title: "Total Bimbingan",
      value: totalBimbingan.toString(),
      description: "Semua bimbingan skripsi yang tersedia",
      icon: FileText,
      colorClass: "bg-indigo-600",
      badgeColor: "bg-indigo-50 text-indigo-600",
      badgeText: "Total",
    },
    {
      title: "Terjadwal",
      value: scheduledBimbingan.toString(),
      description: "Bimbingan yang sudah dijadwalkan",
      icon: Calendar,
      colorClass: "bg-blue-500",
      badgeColor: "bg-blue-50 text-blue-600",
      badgeText: "Terjadwal",
    },
    {
      title: "Selesai",
      value: completedBimbingan.toString(),
      description: "Bimbingan yang sudah selesai",
      icon: CheckCircle2,
      colorClass: "bg-green-500",
      badgeColor: "bg-green-50 text-green-600",
      badgeText: "Selesai",
    },
    {
      title: "Menunggu",
      value: pendingBimbingan.toString(),
      description: "Bimbingan yang menunggu jadwal",
      icon: Clock,
      colorClass: "bg-orange-500",
      badgeColor: "bg-orange-50 text-orange-600",
      badgeText: "Menunggu",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className="rounded-2xl border-slate-100 shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white"
        >
          <CardContent className="p-5 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 ${stat.colorClass}`}
                >
                  <stat.icon size={18} className="text-white" />
                </div>
                <h3 className="text-sm font-semibold text-slate-600 truncate">
                  {stat.title}
                </h3>
              </div>
              <Badge
                variant="outline"
                className={`${stat.badgeColor} border-none font-semibold text-[10px] h-5 px-2`}
              >
                {stat.badgeText}
              </Badge>
            </div>

            {/* Metric Section */}
            <div className="flex items-end gap-3">
              <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
                {stat.value}
              </span>
              <div
                className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5 ${stat.badgeColor}`}
              >
                <span className="text-[8px] font-bold">●</span>
                Data
              </div>
            </div>

            {/* Description */}
            <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
              {stat.description}
            </p>

            {/* Footer - Progress Bar */}
            <div className="flex items-center gap-4">
              <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                <div
                  className={`h-full transition-all duration-1000 ease-out ${stat.colorClass}`}
                  style={{
                    width: `${Math.min(100, (parseInt(stat.value) || 0) * 20)}%`,
                    backgroundImage:
                      "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
