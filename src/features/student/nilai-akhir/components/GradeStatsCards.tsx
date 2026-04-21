"use client";

import * as React from "react";
import {
    GraduationCap,
    Award,
    CheckCircle2,
    TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

interface GradeStatsCardsProps {
    ipk: number;
    totalSks: number;
    totalCourses: number;
    courses: any[];
}

interface StatItem {
    title: string;
    value: string;
    subValue?: string;
    icon: React.ElementType;
    lightColor: string;
    iconColor: string;
}

export function GradeStatsCards({ ipk, totalSks, totalCourses, courses }: GradeStatsCardsProps) {
    const stats = React.useMemo<StatItem[]>(() => {
        // Count courses by grade
        const gradeA = courses.filter((c) => (c.indexnilai || "").startsWith("A")).length;
        const gradeB = courses.filter((c) => (c.indexnilai || "").startsWith("B")).length;
        const excellentGrades = gradeA + gradeB;

        return [
            {
                title: "IPK",
                value: ipk.toFixed(2),
                subValue: "dari 4.00",
                icon: GraduationCap,
                lightColor: "bg-indigo-50",
                iconColor: "text-indigo-600",
            },
            {
                title: "Total SKS",
                value: totalSks.toString(),
                subValue: "SKS lulus",
                icon: Award,
                lightColor: "bg-emerald-50",
                iconColor: "text-emerald-600",
            },
            {
                title: "Mata Kuliah",
                value: totalCourses.toString(),
                subValue: "Total kuliah",
                icon: CheckCircle2,
                lightColor: "bg-purple-50",
                iconColor: "text-purple-600",
            },
            {
                title: "Nilai A & B",
                value: excellentGrades.toString(),
                subValue: totalCourses > 0 ? `${Math.round((excellentGrades / totalCourses) * 100)}% excellent` : "-",
                icon: TrendingUp,
                lightColor: "bg-pink-50",
                iconColor: "text-pink-600",
            },
        ];
    }, [ipk, totalSks, totalCourses, courses]);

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
