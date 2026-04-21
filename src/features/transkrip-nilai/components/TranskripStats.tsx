"use client";

import * as React from "react";
import {
    FileText,
    CheckCircle2,
    Clock,
    XCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface TranskripStatsProps {
    total: number;
    approved: number;
    pending: number;
    rejected: number;
    isLoading?: boolean;
}

export function TranskripStats({
    total,
    approved,
    pending,
    rejected,
    isLoading = false,
}: TranskripStatsProps) {
    const stats = [
        {
            label: "Total Pengajuan",
            value: total,
            icon: FileText,
            color: "text-indigo-600",
            bgColor: "bg-indigo-50",
            borderColor: "border-indigo-100",
        },
        {
            label: "Disetujui",
            value: approved,
            icon: CheckCircle2,
            color: "text-emerald-600",
            bgColor: "bg-emerald-50",
            borderColor: "border-emerald-100",
        },
        {
            label: "Menunggu",
            value: pending,
            icon: Clock,
            color: "text-blue-600",
            bgColor: "bg-blue-50",
            borderColor: "border-blue-100",
        },
        {
            label: "Ditolak",
            value: rejected,
            icon: XCircle,
            color: "text-red-600",
            bgColor: "bg-red-50",
            borderColor: "border-red-100",
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
                <Card
                    key={index}
                    className={cn(
                        "rounded-2xl border shadow-sm transition-all hover:shadow-md",
                        stat.borderColor
                    )}
                >
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div className="flex flex-col gap-1">
                                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
                                    {stat.label}
                                </span>
                                {isLoading ? (
                                    <div className="h-8 w-20 bg-slate-100 animate-pulse rounded-lg" />
                                ) : (
                                    <span className="text-3xl font-black text-slate-800 tracking-tight">
                                        {stat.value}
                                    </span>
                                )}
                            </div>
                            <div
                                className={cn(
                                    "h-12 w-12 rounded-xl flex items-center justify-center shadow-inner",
                                    stat.bgColor
                                )}
                            >
                                <stat.icon
                                    size={24}
                                    className={cn(stat.color)}
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
