"use client";

import * as React from "react";
import { useState } from "react";
import { TaskListTable } from "@/features/dosen-penilaian/components/TaskListTable";
import { IndividualGradingForm } from "@/features/dosen-penilaian/components/IndividualGradingForm";
import { GroupGradingForm } from "@/features/dosen-penilaian/components/GroupGradingForm";
import type { TugasItem } from "@/features/dosen-penilaian/types/dosenPenilaian";

export default function PenilaianTugas() {
    const [selectedItem, setSelectedItem] = useState<TugasItem | null>(null);
    const [isIndividuOpen, setIsIndividuOpen] = useState(false);
    const [isKelompokOpen, setIsKelompokOpen] = useState(false);

    const handleGradeIndividu = (item: TugasItem) => {
        setSelectedItem(item);
        setIsIndividuOpen(true);
    };

    const handleGradeKelompok = (item: TugasItem) => {
        setSelectedItem(item);
        setIsKelompokOpen(true);
    };

    const handleCloseIndividu = () => {
        setIsIndividuOpen(false);
        setSelectedItem(null);
    };

    const handleCloseKelompok = () => {
        setIsKelompokOpen(false);
        setSelectedItem(null);
    };

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                        Penilaian Tugas
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Kelola dan beri nilai tugas mahasiswa
                    </p>
                </div>

                {/* Task List */}
                <TaskListTable
                    onGradeIndividu={handleGradeIndividu}
                    onGradeKelompok={handleGradeKelompok}
                />

                {/* Grading Modals */}
                <IndividualGradingForm
                    isOpen={isIndividuOpen}
                    onClose={handleCloseIndividu}
                    item={selectedItem}
                />
                <GroupGradingForm
                    isOpen={isKelompokOpen}
                    onClose={handleCloseKelompok}
                    item={selectedItem}
                />
            </div>
        </div>
    );
}
