"use client";

import * as React from "react";
import { GraduationCap, RefreshCw, CheckCircle2, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import type { UjianMahasiswaItem } from "../types/ujian";

interface UjianMahasiswaStatsProps {
    data: UjianMahasiswaItem[];
}

interface StatItem {
    title: string;
    value: string;
    subValue?: string;
    icon: React.ElementType;
    lightColor: string;
    iconColor: string;
}

export function UjianMahasiswaStats({ data }: UjianMahasiswaStatsProps) {
    const stats = React.useMemo<StatItem[]>(() => {
        const total = data.length;
        const remedial = data.filter((item) => item.remedial === true).length;
        const reguler = data.filter((item) => item.remedial === false).length;
        const bisaRemedial = data.filter((item) => item.remediable === true).length;

        return [
            {
                title: "Total Ujian",
                value: total.toString(),
                subValue: "Semua ujian",
                icon: GraduationCap,
                lightColor: "bg-purple-50",
                iconColor: "text-purple-600",
            },
            {
                title: "Reguler",
                value: reguler.toString(),
                subValue: "Ujian reguler",
                icon: CheckCircle2,
                lightColor: "bg-emerald-50",
                iconColor: "text-emerald-600",
            },
            {
                title: "Remedial",
                value: remedial.toString(),
                subValue: "Ujian remedial",
                icon: RefreshCw,
                lightColor: "bg-amber-50",
                iconColor: "text-amber-600",
            },
            {
                title: "Bisa Remedial",
                value: bisaRemedial.toString(),
                subValue: "Dapat remedial",
                icon: ShieldCheck,
                lightColor: "bg-blue-50",
                iconColor: "text-blue-600",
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
