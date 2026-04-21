"use client";

import * as React from "react";
import {
    Beaker,
    Calendar,
    CheckCircle2,
    Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import type { PraktikumMahasiswaItem } from "../types/praktikum";

interface PraktikumMahasiswaStatsProps {
    data: PraktikumMahasiswaItem[];
}

interface StatItem {
    title: string;
    value: string;
    subValue?: string;
    icon: React.ElementType;
    lightColor: string;
    iconColor: string;
}

export function PraktikumMahasiswaStats({ data }: PraktikumMahasiswaStatsProps) {
    const stats = React.useMemo<StatItem[]>(() => {
        const total = data.length;

        // Get today's date in YYYY-MM-DD format for comparison
        const today = new Date().toISOString().split("T")[0];
        const jadwalHariIni = data.filter((item) => {
            if (!item.tanggal) return false;
            const itemDate = new Date(item.tanggal).toISOString().split("T")[0];
            return itemDate === today;
        }).length;

        const selesai = data.filter((item) => item.status === "done").length;
        const pending = data.filter((item) => item.status === "checkin" || !item.status).length;

        return [
            {
                title: "Total Praktikum",
                value: total.toString(),
                subValue: "Semua jadwal",
                icon: Beaker,
                lightColor: "bg-purple-50",
                iconColor: "text-purple-600",
            },
            {
                title: "Jadwal Hari Ini",
                value: jadwalHariIni.toString(),
                subValue: "Praktikum hari ini",
                icon: Calendar,
                lightColor: "bg-indigo-50",
                iconColor: "text-indigo-600",
            },
            {
                title: "Selesai",
                value: selesai.toString(),
                subValue: total > 0 ? `${Math.round((selesai / total) * 100)}% selesai` : "-",
                icon: CheckCircle2,
                lightColor: "bg-emerald-50",
                iconColor: "text-emerald-600",
            },
            {
                title: "Pending",
                value: pending.toString(),
                subValue: total > 0 ? `${Math.round((pending / total) * 100)}% tersisa` : "-",
                icon: Clock,
                lightColor: "bg-amber-50",
                iconColor: "text-amber-600",
            },
        ];
    }, [data]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
            {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                    <Card
                        key={stat.title}
                        className="rounded-2xl border-slate-100 shadow-sm overflow-hidden group hover:shadow-md transition-all relative flex flex-col bg-white"
                    >
                        <CardContent className="p-5 flex-1 relative z-10">
                            <div className="flex items-center justify-between mb-3">
                                <div
                                    className={cn(
                                        "w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm",
                                        stat.lightColor,
                                        stat.iconColor,
                                    )}
                                >
                                    <Icon size={20} />
                                </div>
                            </div>
                            <div>
                                <h3 className="text-[10px] font-black uppercase tracking-widest leading-none mb-1.5 text-slate-400">
                                    {stat.title}
                                </h3>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-black text-slate-800 tabular-nums tracking-tight">
                                        {stat.value}
                                    </span>
                                    {stat.subValue && (
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                            {stat.subValue}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
