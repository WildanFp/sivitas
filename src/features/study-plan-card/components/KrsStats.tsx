"use client";

import * as React from "react";
import { BookOpen, Award, Calendar, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Krs } from "../types";

interface KrsStatsProps {
    data: Krs[];
    isLoading?: boolean;
    totalSks?: number;
    totalMk?: number;
}

interface StatItem {
    label: string;
    value: string | number;
    subValue?: string;
    icon: React.ElementType;
    bgColor: string;
    iconColor: string;
    textColor: string;
    isGradient?: boolean;
}

export function KrsStats({ data, isLoading, totalSks, totalMk }: KrsStatsProps) {
    const stats = React.useMemo<StatItem[]>(() => {
        // Use provided totals or calculate from current page data
        const calculatedTotalSks = totalSks ?? data.reduce((sum, item) => sum + (item.sksMatakuliah || 0), 0);
        const calculatedTotalMk = totalMk ?? data.length;

        // Get unique semesters and find the highest
        const semesters = [...new Set(data.map((item) => item.semester))].sort((a, b) => b - a);
        const currentSemester = semesters[0] ?? 0;

        // Get unique academic years and find the latest
        const tahunAkademik = [...new Set(data.map((item) => item.tahunAkademik))].sort((a, b) => Number(b) - Number(a))[0];

        return [
            {
                label: "Total SKS",
                value: calculatedTotalSks.toString(),
                subValue: totalSks ? "Total SKS" : "SKS dipilih",
                icon: BookOpen,
                bgColor: "bg-indigo-50",
                iconColor: "text-indigo-600",
                textColor: "text-indigo-600",
                isGradient: true,
            },
            {
                label: "Total Mata Kuliah",
                value: calculatedTotalMk.toString(),
                subValue: totalMk ? "Dari semua halaman" : "MK terdaftar",
                icon: Award,
                bgColor: "bg-teal-50",
                iconColor: "text-teal-600",
                textColor: "text-teal-600",
            },
            {
                label: "Semester Saat Ini",
                value: currentSemester > 0 ? `${currentSemester}` : "-",
                icon: Calendar,
                bgColor: "bg-pink-50",
                iconColor: "text-pink-600",
                textColor: "text-pink-600",
            },
            {
                label: "Tahun Akademik",
                value: tahunAkademik ? `${tahunAkademik}/${String(tahunAkademik + 1).slice(-2)}` : "-",
                icon: GraduationCap,
                bgColor: "bg-amber-50",
                iconColor: "text-amber-600",
                textColor: "text-amber-600",
            },
        ];
    }, [data, totalSks, totalMk]);

    if (isLoading) {
        return (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                    <Card key={i} className="rounded-2xl border-slate-100 shadow-sm overflow-hidden">
                        <CardContent className="p-5">
                            <div className="w-10 h-10 rounded-xl bg-slate-100 mb-3 animate-pulse" />
                            <div className="h-3 w-20 bg-slate-100 rounded mb-2 animate-pulse" />
                            <div className="h-7 w-16 bg-slate-100 rounded animate-pulse" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <Card
                        key={stat.label}
                        className={cn(
                            "rounded-2xl border-slate-100 shadow-sm overflow-hidden group hover:shadow-md transition-all relative bg-white",
                        )}
                    >

                        <CardContent className="p-5 relative z-10">
                            <div className="flex items-center justify-between mb-3">
                                <div
                                    className={cn(
                                        "w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm",
                                        stat.bgColor,
                                        stat.iconColor,
                                    )}
                                >
                                    <Icon size={20} />
                                </div>
                            </div>
                            <div className="mb-4">
                                <h3 className="text-[10px] font-black uppercase tracking-widest leading-none mb-1.5 text-slate-400">
                                    {stat.label}
                                </h3>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-black text-slate-800 tabular-nums tracking-tighter leading-none">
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
