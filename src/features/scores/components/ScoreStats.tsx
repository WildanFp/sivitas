"use client";

import { TrendingUp, Award, BookOpen, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { useIpk } from "../hooks/useKhs";
import { Skeleton } from "@/components/ui/skeleton";

const icons = [TrendingUp, BookOpen, Award, GraduationCap];

export function ScoreStats() {
    const { data: ipkData, isLoading } = useIpk();

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                    <Card key={i} className="rounded-2xl border-slate-100 shadow-sm overflow-hidden">
                        <CardContent className="p-5">
                            <Skeleton className="h-10 w-10 rounded-xl mb-3" />
                            <Skeleton className="h-4 w-24 mb-2" />
                            <Skeleton className="h-8 w-16" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        );
    }

    const ipk = ipkData?.data?.ipk ?? 0;
    const totalSks = ipkData?.data?.totalSks ?? 0;
    const totalMatakuliah = ipkData?.data?.totalMatakuliah ?? 0;

    const stats = [
        {
            title: "IPK Saat Ini",
            value: ipk.toFixed(2),
            lightColor: "bg-indigo-50",
            iconColor: "text-indigo-600",
        },
        {
            title: "Total SKS",
            value: totalSks.toString(),
            subValue: "SKS ditempuh",
            lightColor: "bg-teal-50",
            iconColor: "text-teal-600",
        },
        {
            title: "Total Mata Kuliah",
            value: totalMatakuliah.toString(),
            subValue: "MK selesai",
            lightColor: "bg-pink-50",
            iconColor: "text-pink-600",
        },
        {
            title: "Status Akademik",
            value: ipk >= 3 ? "Aktif" : ipk >= 2 ? "Bersyarat" : "Perhatian",
            subValue: ipk >= 3 ? "Memenuhi syarat" : "Perlu perbaikan",
            lightColor: "bg-teal-50",
            iconColor: "text-teal-600",
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
            {stats.map((stat, i) => {
                const Icon = icons[i];

                return (
                    <Card
                        key={stat.title}
                        className={cn(
                            "rounded-2xl border-slate-100 shadow-sm overflow-hidden group hover:shadow-md transition-all relative flex flex-col bg-white",
                        )}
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
                            <div className="mb-4">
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
