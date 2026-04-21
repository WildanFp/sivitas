"use client";

import * as React from "react";
import { Calendar, Clock, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface BimbinganStatsProps {
    totalJadwal: number;
    totalHistory: number;
    isLoading: boolean;
}

export function BimbinganStats({
    totalJadwal,
    totalHistory,
    isLoading,
}: BimbinganStatsProps) {
    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                    <Card key={i} className="rounded-2xl border-slate-100">
                        <CardContent className="p-5">
                            <Skeleton className="h-10 w-10 rounded-xl mb-3" />
                            <Skeleton className="h-4 w-24 mb-2" />
                            <Skeleton className="h-8 w-12" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        );
    }

    const stats = [
        {
            title: "Jadwal Mendatang",
            value: totalJadwal.toString(),
            icon: Calendar,
            className: "bg-indigo-50 text-indigo-600",
        },
        {
            title: "Riwayat Bimbingan",
            value: totalHistory.toString(),
            icon: Clock,
            className: "bg-teal-50 text-teal-600",
        },
        {
            title: "Total Bimbingan",
            value: (totalJadwal + totalHistory).toString(),
            icon: CheckCircle,
            className: "bg-slate-50 text-slate-600",
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                    <Card
                        key={stat.title}
                        className="rounded-2xl border-slate-100 shadow-sm hover:shadow-md transition-all"
                    >
                        <CardContent className="p-5">
                            <div
                                className={cn(
                                    "w-10 h-10 rounded-xl flex items-center justify-center mb-3",
                                    stat.className,
                                )}
                            >
                                <Icon size={20} />
                            </div>
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                                {stat.title}
                            </h3>
                            <p className="text-2xl font-black text-slate-800 tabular-nums">
                                {stat.value}
                            </p>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
