"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Bookmark,
    Users,
    CheckCircle2,
    TrendingUp,
    MoreHorizontal,
    Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
    title: string;
    value: string;
    trend?: string;
    description?: string;
    icon: any;
    colorClass: string;
    children?: React.ReactNode;
}

const StatCard = ({
    title,
    value,
    trend,
    description,
    icon: Icon,
    colorClass,
    children,
}: StatCardProps) => (
    <Card className="rounded-2xl border-slate-100 shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white">
        <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
                <div className={cn("p-2 rounded-xl shadow-sm", colorClass)}>
                    <Icon size={20} className="text-white" />
                </div>
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-1 text-center">
                    {title}
                </p>
                <div className="w-11 flex justify-end">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-slate-300 hover:text-slate-600 transition-colors"
                    >
                        <MoreHorizontal size={20} />
                    </Button>
                </div>
            </div>

            <div className="space-y-1">
                <div className="flex items-center gap-3">
                    <h3 className="text-xl font-black text-slate-800 tracking-tighter">
                        {value}
                    </h3>
                    {trend && (
                        <Badge className="bg-green-50 text-green-600 border-none font-semibold text-[10px] h-5 px-1.5 flex items-center gap-0.5">
                            <Plus size={8} strokeWidth={4} /> {trend}
                        </Badge>
                    )}
                </div>
            </div>

            {description && (
                <p className="text-[11px] text-slate-400 mt-2 leading-relaxed font-medium">
                    {description}
                </p>
            )}

            {children && <div className="mt-2">{children}</div>}
        </CardContent>
    </Card>
);

interface TugasAkhirStatsProps {
    totalJudul?: number;
    totalBimbingan?: number;
    judulDisetujui?: number;
    judulPending?: number;
}

export function TugasAkhirStats({
    totalJudul = 0,
    totalBimbingan = 0,
    judulDisetujui = 0,
    judulPending = 0,
}: TugasAkhirStatsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
                title="Total Judul"
                value={totalJudul.toString()}
                trend={totalJudul > 0 ? "1" : undefined}
                description={totalJudul > 0 ? "Judul yang telah diajukan" : "Belum ada judul"}
                icon={Bookmark}
                colorClass="bg-indigo-600"
            >
                <div className="flex items-end gap-1 h-12">
                    {[40, 70, 45, 90, 60].map((h, i) => (
                        <div
                            key={i}
                            className="flex-1 bg-yellow-400 rounded-sm"
                            style={{ height: `${h}%` }}
                        />
                    ))}
                </div>
            </StatCard>

            <StatCard
                title="Total Bimbingan"
                value={totalBimbingan.toString()}
                trend={totalBimbingan > 0 ? "2" : undefined}
                description={totalBimbingan > 0 ? "Sesi bimbingan tercatat" : "Belum ada bimbingan"}
                icon={Users}
                colorClass="bg-teal-400"
            >
                <div className="flex items-end h-8 gap-0.5">
                    {Array.from({ length: 40 }).map((_, i) => (
                        <div
                            key={i}
                            className={cn(
                                "flex-1 h-full rotate-45 border-r-2 border-teal-400",
                                i % 2 === 0 ? "opacity-30" : "opacity-10",
                            )}
                        />
                    ))}
                </div>
                <p className="text-[10px] text-slate-400 mt-2 text-right font-medium">
                    {totalBimbingan > 0 ? "Aktif" : "Tidak aktif"}
                </p>
            </StatCard>

            <StatCard
                title="Judul Disetujui"
                value={judulDisetujui.toString()}
                description={judulDisetujui > 0 ? "Siap untuk seminar" : "Menunggu persetujuan"}
                icon={CheckCircle2}
                colorClass="bg-green-400"
            >
                <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500" />
                            <span className="text-slate-500 font-semibold">Disetujui</span>
                        </div>
                        <span className="font-black text-slate-800">{judulDisetujui}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-amber-400" />
                            <span className="text-slate-500 font-semibold">Pending</span>
                        </div>
                        <span className="font-black text-slate-800">{judulPending}</span>
                    </div>
                </div>
            </StatCard>

            <StatCard
                title="Progres TA"
                value={`${totalJudul > 0 ? '60' : '0'}%`}
                trend="5%"
                description="Kemajuan tugas akhir Anda"
                icon={TrendingUp}
                colorClass="bg-pink-400"
            >
                <div className="flex items-end h-8 gap-0.5 mt-2">
                    {Array.from({ length: 40 }).map((_, i) => (
                        <div
                            key={i}
                            className={cn(
                                "flex-1 h-full -rotate-45 border-l-2 border-indigo-400",
                                i % 2 === 0 ? "opacity-30" : "opacity-10",
                            )}
                        />
                    ))}
                </div>
                <p className="text-[10px] text-slate-400 mt-2 text-right font-medium">
                    {totalJudul > 0 ? "On track" : "Belum mulai"}
                </p>
            </StatCard>
        </div>
    );
}
