"use client";

import * as React from "react";
import { ScoreStats } from "@/features/scores/components/ScoreStats";
import { ScoreTable } from "@/features/scores/components/ScoreTable";
import { ScoreFilters } from "@/features/scores/components/ScoreFilters";
import { TrendingUp, Download, RefreshCw, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSyncKhs, useKhsList } from "@/features/scores/hooks/useKhs";
import { toast } from "sonner";

/**
 * Decode JWT token to get user ID
 */
function getStudentIdFromToken(): number {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) return 1;

    try {
        const payload = token.split(".")[1];
        const decoded = JSON.parse(atob(payload));
        return decoded.id || 1;
    } catch (error) {
        console.error("Failed to decode token:", error);
        return 1;
    }
}

function formatSemester(semester: number): string {
    if (semester <= 0) return "-";
    const yearOffset = Math.floor((semester - 1) / 2);
    const baseYear = new Date().getFullYear() - 3;
    const year = baseYear + Math.floor(yearOffset / 2);
    const isGanjil = semester % 2 === 1;
    return isGanjil ? `Ganjil ${year}/${year + 1}` : `Genap ${year}/${year + 1}`;
}

export default function KhsPage() {
    const [semesterFilter, setSemesterFilter] = React.useState<number | undefined>(undefined);
    const [searchQuery, setSearchQuery] = React.useState("");

    const syncKhs = useSyncKhs();
    const studentId = React.useMemo(() => getStudentIdFromToken(), []);

    // Fetch data for semesters list
    const { data: khsData } = useKhsList({
        idMahasiswa: studentId,
        id_mahasiswa: studentId,
        limit: 100,
    });

    const semesters = React.useMemo(() => {
        const list = khsData?.data ?? [];
        const set = new Set(list.map((c) => c.semester));
        return Array.from(set).sort((a, b) => a - b);
    }, [khsData?.data]);

    const handleSyncKhs = async () => {
        try {
            const res = await syncKhs.mutateAsync();
            toast.success(res.detail);
        } catch {
            toast.error("Terjadi kesalahan saat sinkronisasi KHS.");
        }
    };

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Kartu Hasil Studi (KHS)
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <TrendingUp size={12} />
                                Mahasiswa Berprestasi
                            </span>
                        </h1>
                        <p className="text-sm font-semibold text-slate-400">
                            Performa akademik keseluruhan dan riwayat nilai Anda
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            onClick={handleSyncKhs}
                            disabled={syncKhs.isPending}
                            className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
                        >
                            <RefreshCw size={14} className={syncKhs.isPending ? "animate-spin" : ""} />
                            Sync KHS
                        </Button>
                        <Button
                            variant="outline"
                            className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
                        >
                            <Download size={14} />
                            Ekspor PDF
                        </Button>
                        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all">
                            Pendaftaran Semester
                        </Button>
                    </div>
                </div>

                <ScoreStats />

                <ScoreFilters
                    semester={semesterFilter}
                    onSemesterChange={setSemesterFilter}
                    semesters={semesters}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    formatSemester={formatSemester}
                />

                <ScoreTable
                    idMahasiswa={studentId}
                    semester={semesterFilter}
                    searchQuery={searchQuery}
                    formatSemester={formatSemester}
                />

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                    <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                            <ShieldCheck size={16} className="text-indigo-500" />
                            Verifikasi Transkrip
                        </h4>
                        <p className="text-xs font-medium text-slate-400">
                            Transkrip ini valid dan telah ditandatangani secara
                            digital oleh Registrat Universitas.
                        </p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="text-center">
                            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-0.5">
                                Terakhir Diperbarui
                            </p>
                            <p className="text-xs font-bold text-slate-600">
                                Jan 26, 2026
                            </p>
                        </div>
                        <div className="text-center">
                            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-0.5">
                                Diverifikasi Oleh
                            </p>
                            <p className="text-xs font-bold text-slate-600">
                                Biro Akademik
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
