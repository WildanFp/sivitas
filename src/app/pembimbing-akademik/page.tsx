"use client";

import * as React from "react";
import { useState } from "react";
import { Users, Calendar, MessageSquare, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GuidanceScheduleTable } from "@/features/dosen-pa/components/GuidanceScheduleTable";
import { GuidanceModal } from "@/features/dosen-pa/components/GuidanceModal";
import { StudentGuidanceList } from "@/features/dosen-pa/components/StudentGuidanceList";
import { GuidanceStatusModal } from "@/features/dosen-pa/components/GuidanceStatusModal";
import { useCountJadwalBimbingan, useCountMahasiswaBimbingan } from "@/features/dosen-pa/hooks/useDosenPa";
import type { JadwalBimbinganItem } from "@/features/dosen-pa/types/dosenPa";

type ViewMode = "jadwal" | "mahasiswa";

export default function PembimbingAkademik() {
    const [viewMode, setViewMode] = useState<ViewMode>("jadwal");
    const [selectedGuidance, setSelectedGuidance] = useState<JadwalBimbinganItem | null>(null);
    const [isGuidanceModalOpen, setIsGuidanceModalOpen] = useState(false);
    const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);

    const { data: jadwalCountData } = useCountJadwalBimbingan();
    const { data: mahasiswaCountData } = useCountMahasiswaBimbingan();

    const handleUpdateStatus = (item: JadwalBimbinganItem) => {
        setSelectedGuidance(item);
        setIsStatusModalOpen(true);
    };

    const handleAddGuidance = () => {
        setIsGuidanceModalOpen(true);
    };

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                {/* Header */}
                <div className="mb-6 text-center md:text-left">
                    <h1 className="text-3xl font-black text-slate-800 tracking-tight">
                        Pembimbing Akademik
                    </h1>
                    <p className="text-sm font-bold text-slate-400 mt-1 uppercase tracking-widest">
                        Academic Advisor Portal
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div className="p-8 bg-white rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50 flex items-center gap-6 relative overflow-hidden group transition-all hover:scale-[1.01]">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 group-hover:bg-indigo-100/50 transition-colors" />
                        <div className="h-16 w-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200 shrink-0">
                            <Calendar size={32} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-1 leading-none">
                                Total Jadwal Bimbingan
                            </p>
                            <p className="text-4xl font-black text-slate-800">
                                {jadwalCountData?.data || 0}
                            </p>
                        </div>
                    </div>

                    <div className="p-8 bg-white rounded-[32px] border border-slate-100 shadow-xl shadow-slate-200/50 flex items-center gap-6 relative overflow-hidden group transition-all hover:scale-[1.01]">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-violet-50/50 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 group-hover:bg-violet-100/50 transition-colors" />
                        <div className="h-16 w-16 rounded-2xl bg-violet-600 flex items-center justify-center text-white shadow-lg shadow-violet-200 shrink-0">
                            <Users size={32} />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-violet-500 uppercase tracking-widest mb-1 leading-none">
                                Total Mahasiswa Bimbingan
                            </p>
                            <p className="text-4xl font-black text-slate-800">
                                {mahasiswaCountData?.data || 0}
                            </p>
                        </div>
                    </div>
                </div>

                {/* View Mode Toggle & Add Button */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/50">
                        <Button
                            variant={viewMode === "jadwal" ? "default" : "ghost"}
                            size="sm"
                            onClick={() => setViewMode("jadwal")}
                            className={viewMode === "jadwal" ? "bg-white text-indigo-600 shadow-sm rounded-xl font-bold hover:bg-white" : "text-slate-500 font-bold rounded-xl hover:bg-slate-200/50"}
                        >
                            <MessageSquare size={16} className="mr-2" />
                            Jadwal Bimbingan
                        </Button>
                        <Button
                            variant={viewMode === "mahasiswa" ? "default" : "ghost"}
                            size="sm"
                            onClick={() => setViewMode("mahasiswa")}
                            className={viewMode === "mahasiswa" ? "bg-white text-indigo-600 shadow-sm rounded-xl font-bold hover:bg-white" : "text-slate-500 font-bold rounded-xl hover:bg-slate-200/50"}
                        >
                            <Users size={16} className="mr-2" />
                            Mahasiswa Bimbingan
                        </Button>
                    </div>

                    <Button
                        variant="default"
                        size="lg"
                        onClick={handleAddGuidance}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 h-11 px-6 active:scale-95 transition-all"
                    >
                        <Plus size={18} className="mr-2" />
                        Tambah Jadwal
                    </Button>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 gap-6">
                    {viewMode === "jadwal" ? (
                        <GuidanceScheduleTable onUpdateStatus={handleUpdateStatus} />
                    ) : (
                        <StudentGuidanceList />
                    )}
                </div>

                {/* Modals */}
                <GuidanceModal
                    isOpen={isGuidanceModalOpen}
                    onClose={() => {
                        setIsGuidanceModalOpen(false);
                        setSelectedGuidance(null);
                    }}
                />
                {selectedGuidance && (
                    <GuidanceStatusModal
                        isOpen={isStatusModalOpen}
                        onClose={() => {
                            setIsStatusModalOpen(false);
                            setSelectedGuidance(null);
                        }}
                        item={selectedGuidance}
                    />
                )}
            </div>
        </div>
    );
}
