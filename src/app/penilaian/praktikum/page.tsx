"use client";

import * as React from "react";
import { useState } from "react";
import { PraktikumTable } from "@/features/dosen-penilaian/components/PraktikumTable";
import { PrePostTestForm } from "@/features/dosen-penilaian/components/PrePostTestForm";
import type { PraktikumItem } from "@/features/dosen-penilaian/types/dosenPenilaian";

export default function PenilaianPraktikum() {
    const [selectedPraktikumId, setSelectedPraktikumId] = useState<number | null>(null);
    const [isGradingOpen, setIsGradingOpen] = useState(false);

    const handleGrade = (item: PraktikumItem) => {
        setSelectedPraktikumId(item.id || 0);
        setIsGradingOpen(true);
    };

    const handleCloseGrading = () => {
        setIsGradingOpen(false);
        setSelectedPraktikumId(null);
    };

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                        Penilaian Praktikum
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Kelola dan beri nilai praktikum mahasiswa
                    </p>
                </div>

                {/* Praktikum List */}
                <PraktikumTable onGrade={handleGrade} />

                {/* Grading Modal */}
                <PrePostTestForm
                    isOpen={isGradingOpen}
                    onClose={handleCloseGrading}
                    praktikumId={selectedPraktikumId}
                />
            </div>
        </div>
    );
}
