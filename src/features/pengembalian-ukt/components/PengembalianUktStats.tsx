"use client";

import { ArrowDownLeft, CheckCircle2, Clock, XCircle } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

interface PengembalianUktStatsProps {
    total: number;
    menunggu: number;
    disetujui: number;
    ditolak: number;
}

export function PengembalianUktStats({
    total,
    menunggu,
    disetujui,
    ditolak,
}: PengembalianUktStatsProps) {
    const max = Math.max(total, 1);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md">
                <CardContent className="p-5 space-y-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-indigo-50 text-indigo-600">
                                <ArrowDownLeft size={18} />
                            </div>
                            <h3 className="text-sm font-semibold text-slate-600 truncate">
                                Total Pengembalian
                            </h3>
                        </div>
                    </div>

                    <div className="flex items-end gap-3">
                        <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none tabular-nums">
                            {total}
                        </span>
                        <div className="px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5 bg-indigo-50 text-indigo-600">
                            Total
                        </div>
                    </div>

                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                        Total pengembalian UKT dalam sistem
                    </p>

                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                            <div
                                className="h-full transition-all duration-700 ease-out bg-indigo-500"
                                style={{
                                    width: `${(total / max) * 100}%`,
                                    backgroundImage:
                                        "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                                }}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md">
                <CardContent className="p-5 space-y-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-blue-50 text-blue-600">
                                <Clock size={18} />
                            </div>
                            <h3 className="text-sm font-semibold text-slate-600 truncate">
                                Menunggu
                            </h3>
                        </div>
                    </div>

                    <div className="flex items-end gap-3">
                        <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none tabular-nums">
                            {menunggu}
                        </span>
                        <div className="px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5 bg-blue-50 text-blue-600">
                            Pending
                        </div>
                    </div>

                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                        Pengajuan yang belum diproses
                    </p>

                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                            <div
                                className="h-full transition-all duration-700 ease-out bg-blue-500"
                                style={{
                                    width: `${(menunggu / max) * 100}%`,
                                    backgroundImage:
                                        "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                                }}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md">
                <CardContent className="p-5 space-y-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-emerald-50 text-emerald-600">
                                <CheckCircle2 size={18} />
                            </div>
                            <h3 className="text-sm font-semibold text-slate-600 truncate">
                                Disetujui
                            </h3>
                        </div>
                    </div>

                    <div className="flex items-end gap-3">
                        <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none tabular-nums">
                            {disetujui}
                        </span>
                        <div className="px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5 bg-emerald-50 text-emerald-600">
                            Approved
                        </div>
                    </div>

                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                        Pengajuan yang sudah disetujui
                    </p>

                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                            <div
                                className="h-full transition-all duration-700 ease-out bg-emerald-500"
                                style={{
                                    width: `${(disetujui / max) * 100}%`,
                                    backgroundImage:
                                        "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                                }}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md">
                <CardContent className="p-5 space-y-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-red-50 text-red-600">
                                <XCircle size={18} />
                            </div>
                            <h3 className="text-sm font-semibold text-slate-600 truncate">
                                Ditolak
                            </h3>
                        </div>
                    </div>

                    <div className="flex items-end gap-3">
                        <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none tabular-nums">
                            {ditolak}
                        </span>
                        <div className="px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5 bg-red-50 text-red-600">
                            Rejected
                        </div>
                    </div>

                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                        Pengajuan yang ditolak
                    </p>

                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                            <div
                                className="h-full transition-all duration-700 ease-out bg-red-500"
                                style={{
                                    width: `${(ditolak / max) * 100}%`,
                                    backgroundImage:
                                        "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                                }}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
