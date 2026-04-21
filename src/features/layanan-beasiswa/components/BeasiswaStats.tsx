"use client";

import { Briefcase, Calendar, Users } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export function BeasiswaStats() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md">
                <CardContent className="p-5 space-y-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-indigo-50 text-indigo-600">
                                <Users size={18} />
                            </div>
                            <h3 className="text-sm font-semibold text-slate-600 truncate">
                                Total Beasiswa
                            </h3>
                        </div>
                    </div>

                    <div className="flex items-end gap-3">
                        <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
                            20
                        </span>
                        <div className="px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5 bg-indigo-50 text-indigo-600">
                            Total
                        </div>
                    </div>

                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                        Total beasiswa terdaftar dalam sistem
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
                    </div>
                </CardContent>
            </Card>

            <Card className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md">
                <CardContent className="p-5 space-y-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-purple-50 text-purple-600">
                                <Briefcase size={18} />
                            </div>
                            <h3 className="text-sm font-semibold text-slate-600 truncate">
                                Total Beasiswa Aktif
                            </h3>
                        </div>
                    </div>

                    <div className="flex items-end gap-3">
                        <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
                            20
                        </span>
                        <div className="px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5 bg-purple-50 text-purple-600">
                            Aktif
                        </div>
                    </div>

                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                        Total beasiswa aktif
                    </p>

                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                            <div
                                className="h-full transition-all duration-1000 ease-out bg-purple-500"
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

            <Card className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md">
                <CardContent className="p-5 space-y-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-teal-50 text-teal-600">
                                <Calendar size={18} />
                            </div>
                            <h3 className="text-sm font-semibold text-slate-600 truncate">
                                Kuota Aktif
                            </h3>
                        </div>
                    </div>

                    <div className="flex items-end gap-3">
                        <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
                            3000
                        </span>
                        <div className="px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5 bg-teal-50 text-teal-600">
                            Kuota
                        </div>
                    </div>

                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                        Kuota beasiswa aktif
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
                    </div>
                </CardContent>
            </Card>

            <Card className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md">
                <CardContent className="p-5 space-y-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0 bg-orange-50 text-orange-600">
                                <Users size={18} />
                            </div>
                            <h3 className="text-sm font-semibold text-slate-600 truncate">
                                Penyelenggara
                            </h3>
                        </div>
                    </div>

                    <div className="flex items-end gap-3">
                        <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
                            7
                        </span>
                        <div className="px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5 bg-orange-50 text-orange-600">
                            Total
                        </div>
                    </div>

                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                        Total penyelenggara beasiswa
                    </p>

                    <div className="flex items-center gap-4">
                        <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                            <div
                                className="h-full transition-all duration-1000 ease-out bg-orange-500"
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
        </div>
    );
}
