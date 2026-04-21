"use client";

import * as React from "react";
import { GraduationCap, Users, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BimbinganTable } from "@/features/tugas-akhir/components/BimbinganTable";
import { InformasiTugasAkhirCards } from "@/features/tugas-akhir/components/InformasiTugasAkhirCards";
import { TugasAkhirStats } from "@/features/tugas-akhir/components/TugasAkhirStats";
import {
    useMyJudul,
    useMyBimbingan,
} from "@/features/tugas-akhir/hooks/useTugasAkhir";
import type { TugasAkhirJudul } from "@/features/tugas-akhir/types";

function getDisplayJudul(judulList: TugasAkhirJudul[]): TugasAkhirJudul | null {
    if (judulList.length === 0) return null;
    const approved = judulList.find((j) => j.status === "approved");
    if (approved) return approved;
    const submitted = judulList.find((j) => j.status === "submitted");
    if (submitted) return submitted;
    return judulList[0] ?? null;
}

export default function TugasAkhirPage() {
    const { data: judulList = [], isLoading: loadingJudul } = useMyJudul();
    const { data: bimbinganList = [] } = useMyBimbingan();

    const displayJudul = getDisplayJudul(judulList);

    // Calculate stats
    const judulDisetujui = judulList.filter((j) => j.status === "approved").length;
    const judulPending = judulList.filter((j) => j.status === "submitted" || j.status === "draft").length;

    if (loadingJudul) {
        return (
            <div className="flex h-[calc(100vh-140px)] w-full items-center justify-center p-6">
                <div className="h-12 w-48 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800" />
            </div>
        );
    }

    if (judulList.length === 0) {
        return (
            <div className="flex h-[calc(100vh-140px)] w-full flex-col items-center justify-center p-6">
                <figure className="flex flex-col items-center gap-4">
                    <div className="flex h-48 w-48 items-center justify-center rounded-full bg-indigo-50 dark:bg-slate-800">
                        <GraduationCap className="h-24 w-24 text-indigo-400" />
                    </div>
                    <figcaption className="flex max-w-md flex-col items-center gap-4 text-center">
                        <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                            Belum ada pengajuan judul tugas akhir. Silakan ajukan judul terlebih
                            dahulu untuk mengakses jadwal dan bimbingan.
                        </p>
                        <Button
                            asChild
                            className="bg-indigo-600 font-bold hover:bg-indigo-700 rounded-xl"
                        >
                            <Link href="/tugas-akhir/pengajuan-judul">
                                <Plus className="mr-2 h-4 w-4" />
                                Ajukan Judul
                            </Link>
                        </Button>
                    </figcaption>
                </figure>
            </div>
        );
    }

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Tugas Akhir
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <GraduationCap size={12} />
                                Skripsi
                            </span>
                        </h1>
                        <p className="text-sm font-semibold text-slate-400 mt-1">
                            Jadwal dan bimbingan tugas akhir
                        </p>
                    </div>
                </div>

                {/* Stats Section */}
                <TugasAkhirStats
                    totalJudul={judulList.length}
                    totalBimbingan={bimbinganList.length}
                    judulDisetujui={judulDisetujui}
                    judulPending={judulPending}
                />

                {/* Informasi Cards */}
                {displayJudul && <InformasiTugasAkhirCards judul={displayJudul} />}

                {/* Bimbingan Section */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold text-slate-800 tracking-tight flex items-center gap-2">
                                <Users size={18} className="text-indigo-600" />
                                Riwayat Bimbingan
                            </h2>
                            <p className="text-sm font-semibold text-slate-400 mt-1">
                                Daftar bimbingan dengan dosen pembimbing
                            </p>
                        </div>
                    </div>
                    <BimbinganTable data={bimbinganList} isLoading={false} />
                </div>
            </div>
        </div>
    );
}
