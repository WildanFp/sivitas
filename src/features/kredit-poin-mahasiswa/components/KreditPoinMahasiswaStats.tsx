import * as React from "react";
import { Briefcase, Calendar, Users, CheckCircle, Clock } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StatCardProps = {
    title: string;
    value: string | number;
    badgeLabel: string;
    description: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
    iconWrapperClassName: string;
    badgeClassName: string;
    barClassName: string;
};

function StatCard({
    title,
    value,
    badgeLabel,
    description,
    icon: Icon,
    iconWrapperClassName,
    badgeClassName,
    barClassName,
}: StatCardProps) {
    return (
        <Card className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md">
            <CardContent className="p-5 space-y-5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                        <div
                            className={cn(
                                "w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0",
                                iconWrapperClassName,
                            )}
                        >
                            <Icon size={18} />
                        </div>
                        <h3 className="text-sm font-semibold text-slate-600 truncate">
                            {title}
                        </h3>
                    </div>
                </div>

                <div className="flex items-end gap-3">
                    <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
                        {value}
                    </span>
                    <div
                        className={cn(
                            "px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5",
                            badgeClassName,
                        )}
                    >
                        {badgeLabel}
                    </div>
                </div>

                <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                    {description}
                </p>

                <div className="flex items-center gap-4">
                    <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                        <div
                            className={cn(
                                "h-full transition-all duration-1000 ease-out",
                                barClassName,
                            )}
                            style={{
                                width: "100%",
                                backgroundImage:
                                    "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                            }}
                        />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export function KreditPoinMahasiswaStats() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
                title="Total Pengajuan"
                value={0}
                badgeLabel="Total"
                description="Total pengajuan kredit poin mahasiswa"
                icon={Users}
                iconWrapperClassName="bg-indigo-50 text-indigo-600"
                badgeClassName="bg-indigo-50 text-indigo-600"
                barClassName="bg-indigo-500"
            />
            <StatCard
                title="Menunggu Persetujuan"
                value={0}
                badgeLabel="Menunggu"
                description="Pengajuan yang menunggu persetujuan"
                icon={Clock}
                iconWrapperClassName="bg-amber-50 text-amber-600"
                badgeClassName="bg-amber-50 text-amber-600"
                barClassName="bg-amber-500"
            />
            <StatCard
                title="Disetujui"
                value={0}
                badgeLabel="Disetujui"
                description="Pengajuan yang telah disetujui"
                icon={CheckCircle}
                iconWrapperClassName="bg-green-50 text-green-600"
                badgeClassName="bg-green-50 text-green-600"
                barClassName="bg-green-500"
            />
            <StatCard
                title="Tahun Akademik"
                value="2024/2025"
                badgeLabel="Aktif"
                description="Tahun akademik yang sedang berjalan"
                icon={Calendar}
                iconWrapperClassName="bg-teal-50 text-teal-600"
                badgeClassName="bg-teal-50 text-teal-600"
                barClassName="bg-teal-500"
            />
        </div>
    );
}
