"use client";

import * as React from "react";
import { Award, CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const stats = [
  {
    label: "Total Sertifikasi",
    value: "12",
    subValue: "2 Baru",
    icon: Award,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    trend: "up",
  },
  {
    label: "Aktif / Terverifikasi",
    value: "8",
    subValue: "66% Selesai",
    icon: CheckCircle2,
    color: "text-green-600",
    bgColor: "bg-green-50",
    trend: "neutral",
  },
  {
    label: "Menunggu Verifikasi",
    value: "3",
    subValue: "Dalam Proses",
    icon: Clock,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    trend: "down",
  },
  {
    label: "Segera Kadaluarsa",
    value: "1",
    subValue: "30 Hari Lagi",
    icon: AlertTriangle,
    color: "text-rose-600",
    bgColor: "bg-rose-50",
    trend: "up",
  },
];

export function CertificationStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <Card
          key={i}
          className="rounded-2xl border-slate-100 shadow-sm overflow-hidden bg-white hover:shadow-md transition-shadow duration-300"
        >
          <CardContent className="p-5 flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                {stat.label}
              </p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-2xl font-black text-slate-800 leading-none">
                  {stat.value}
                </h3>
                {stat.subValue && (
                  <span
                    className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full",
                      stat.color === "text-indigo-600"
                        ? "bg-indigo-50 text-indigo-600"
                        : stat.color === "text-green-600"
                          ? "bg-green-50 text-green-600"
                          : stat.color === "text-amber-600"
                            ? "bg-amber-50 text-amber-600"
                            : "bg-rose-50 text-rose-600",
                    )}
                  >
                    {stat.subValue}
                  </span>
                )}
              </div>
            </div>
            <div
              className={cn(
                "p-3 rounded-2xl shrink-0 flex items-center justify-center shadow-inner",
                stat.bgColor,
                stat.color,
              )}
            >
              <stat.icon size={24} strokeWidth={2.5} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
