"use client";

import * as React from "react";
import { GraduationCap } from "lucide-react";
import { YudisiumMain } from "@/features/yudisium/components/YudisiumMain";

export default function YudisiumPage() {
    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                        <GraduationCap className="h-8 w-8 text-indigo-600" />
                        Yudisium
                    </h1>
                    <p className="text-sm font-medium text-slate-400 mt-1">
                        Pengajuan yudisium dan upload dokumen persyaratan
                    </p>
                </div>
                <YudisiumMain />
            </div>
        </div>
    );
}
