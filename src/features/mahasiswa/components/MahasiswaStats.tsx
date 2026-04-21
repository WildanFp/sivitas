"use client";

import * as React from "react";
import { Users, BookOpen, GraduationCap, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { ListMahasiswaResponse } from "../types";

interface MahasiswaStatsProps {
    data?: ListMahasiswaResponse;
    currentPage: number;
    limit: number;
}

export function MahasiswaStats({
    data,
    currentPage,
    limit,
}: MahasiswaStatsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total Mahasiswa Card */}
            <Card className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md">
                <CardContent className="p-5 space-y-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-indigo-50 text-indigo-600">
                                <Users size={18} />
                            </div>
                            <h3 className="text-sm font-semibold text-slate-600 truncate">
                                Total Mahasiswa
                            </h3>
                        </div>
                    </div>

                    <div className="flex items-end gap-3">
                        <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
                            {data?.total || 0}
                        </span>
                        <div className="px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5 bg-indigo-50 text-indigo-600">
                            <span className="text-[8px] font-bold">↑</span>
                            Terdaftar
                        </div>
                    </div>

                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                        Total mahasiswa terdaftar dalam sistem
                    </p>

                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                            <div
                                className="h-full transition-all duration-1000 ease-out bg-indigo-500"
                                style={{
                                    width: "100%",
                                    backgroundImage:
                                        "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                                }}
                            />
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
                            100%
                        </span>
                    </div>
                </CardContent>
            </Card>

            {/* Halaman Card */}
            <Card className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md">
                <CardContent className="p-5 space-y-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-purple-50 text-purple-600">
                                <BookOpen size={18} />
                            </div>
                            <h3 className="text-sm font-semibold text-slate-600 truncate">
                                Halaman
                            </h3>
                        </div>
                    </div>

                    <div className="flex items-end gap-3">
                        <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
                            {currentPage}
                        </span>
                        <div className="px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5 bg-purple-50 text-purple-600">
                            / {data?.totalPage || 1}
                        </div>
                    </div>

                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                        Navigasi halaman data mahasiswa
                    </p>

                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                            <div
                                className="h-full transition-all duration-1000 ease-out bg-purple-500"
                                style={{
                                    width: `${((currentPage / (data?.totalPage || 1)) * 100).toFixed(0)}%`,
                                    backgroundImage:
                                        "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                                }}
                            />
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
                            {((currentPage / (data?.totalPage || 1)) * 100).toFixed(0)}%
                        </span>
                    </div>
                </CardContent>
            </Card>

            {/* Per Halaman Card */}
            <Card className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md">
                <CardContent className="p-5 space-y-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-teal-50 text-teal-600">
                                <Calendar size={18} />
                            </div>
                            <h3 className="text-sm font-semibold text-slate-600 truncate">
                                Per Halaman
                            </h3>
                        </div>
                    </div>

                    <div className="flex items-end gap-3">
                        <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
                            {limit}
                        </span>
                        <div className="px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5 bg-teal-50 text-teal-600">
                            Data
                        </div>
                    </div>

                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                        Jumlah data yang ditampilkan per halaman
                    </p>

                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                            <div
                                className="h-full transition-all duration-1000 ease-out bg-teal-500"
                                style={{
                                    width: "100%",
                                    backgroundImage:
                                        "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                                }}
                            />
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
                            Max
                        </span>
                    </div>
                </CardContent>
            </Card>

            {/* Status Aktif Card */}
            <Card className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md">
                <CardContent className="p-5 space-y-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-orange-50 text-orange-600">
                                <GraduationCap size={18} />
                            </div>
                            <h3 className="text-sm font-semibold text-slate-600 truncate">
                                Status Aktif
                            </h3>
                        </div>
                    </div>

                    <div className="flex items-end gap-3">
                        <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
                            {data?.data?.filter((m) => m.status === 1).length || 0}
                        </span>
                        <div className="px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5 bg-orange-50 text-orange-600">
                            <span className="text-[8px] font-bold">✓</span>
                            Aktif
                        </div>
                    </div>

                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                        Mahasiswa dengan status aktif saat ini
                    </p>

                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                            <div
                                className="h-full transition-all duration-1000 ease-out bg-orange-500"
                                style={{
                                    width: `${data?.total ? ((data.data?.filter((m) => m.status === 1).length || 0) / data.total) * 100 : 0}%`,
                                    backgroundImage:
                                        "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                                }}
                            />
                        </div>
                        <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
                            {data?.total
                                ? (
                                    ((data.data?.filter((m) => m.status === 1).length || 0) /
                                        data.total) *
                                    100
                                ).toFixed(0)
                                : 0}
                            %
                        </span>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
