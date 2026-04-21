"use client";

import * as React from "react";
import { FileText, Clock, CheckCircle2, Award } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import type { TugasMahasiswaItem } from "../types/tugas";

interface TugasMahasiswaStatsProps {
    data: TugasMahasiswaItem[];
}

interface StatItem {
    title: string;
    value: string;
    subValue?: string;
    icon: React.ElementType;
    lightColor: string;
    iconColor: string;
}

export function TugasMahasiswaStats({ data }: TugasMahasiswaStatsProps) {
    const stats = React.useMemo<StatItem[]>(() => {
        const total = data.length;
        const belumDikumpulkan = data.filter(
            (item) => !item.linkFileLaporan
        ).length;
        const sudahDikumpulkan = data.filter(
            (item) => !!item.linkFileLaporan
        ).length;
        const sudahDinilai = data.filter(
            (item) => item.nilai != null
        ).length;

        return [
            {
                title: "Total Tugas",
                value: total.toString(),
                subValue: "Semua tugas",
                icon: FileText,
                lightColor: "bg-purple-50",
                iconColor: "text-purple-600",
            },
            {
                title: "Belum Dikumpulkan",
                value: belumDikumpulkan.toString(),
                subValue: "Perlu dikerjakan",
                icon: Clock,
                lightColor: "bg-amber-50",
                iconColor: "text-amber-600",
            },
            {
                title: "Sudah Dikumpulkan",
                value: sudahDikumpulkan.toString(),
                subValue: "Terkumpul",
                icon: CheckCircle2,
                lightColor: "bg-blue-50",
                iconColor: "text-blue-600",
            },
            {
                title: "Sudah Dinilai",
                value: sudahDinilai.toString(),
                subValue: "Selesai",
                icon: Award,
                lightColor: "bg-green-50",
                iconColor: "text-green-600",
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
