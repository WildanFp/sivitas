"use client";

import * as React from "react";
import { ClipboardList } from "lucide-react";
import { PanumMain } from "@/features/panum/components/PanumMain";

export default function PanumPage() {
    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Panum
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <ClipboardList size={12} />
                                Coassistant
                            </span>
                        </h1>
                        <p className="text-sm font-semibold text-slate-400 mt-1">
                            Informasi panum, jadwal kegiatan, dan logbook
                        </p>
                    </div>
                </div>
                <PanumMain />
            </div>
        </div>
    );
}
