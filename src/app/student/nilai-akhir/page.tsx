"use client";

import * as React from "react";
import { GraduationCap } from "lucide-react";
import { useKhsList, useIpk, useSyncKhs } from "@/features/scores/hooks/useKhs";
import { toast } from "sonner";
import { KhsItem } from "@/features/scores/types";
import { GradeStatsCards } from "@/features/student/nilai-akhir/components/GradeStatsCards";
import { GradeTable } from "@/features/student/nilai-akhir/components/GradeTable";
import { GradeFilters } from "@/features/student/nilai-akhir/components/GradeFilters";

function formatSemester(semester: number): string {
    if (semester <= 0) return "-";
    const yearOffset = Math.floor((semester - 1) / 2);
    const baseYear = new Date().getFullYear() - 3;
    const year = baseYear + Math.floor(yearOffset / 2);
    const isGanjil = semester % 2 === 1;
    return isGanjil ? `Ganjil ${year}/${year + 1}` : `Genap ${year}/${year + 1}`;
}

export default function NilaiAkhirPage() {
    const [semesterFilter, setSemesterFilter] = React.useState<number | undefined>(undefined);

    const syncKhs = useSyncKhs();

    // Fetch data for stats (no pagination, get first 100 for semesters)
    const { data: khsData } = useKhsList({
        semester: semesterFilter,
        limit: 100,
    });
    const { data: ipkData } = useIpk();

    const courses = khsData?.data ?? [];
    const ipk = ipkData?.data?.ipk ?? 0;
    const totalSks = ipkData?.data?.totalSks ?? 0;

    const semesters = React.useMemo(() => {
        const set = new Set(courses.map((c) => c.semester));
        return Array.from(set).sort((a, b) => a - b);
    }, [courses]);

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
                            Daftar Nilai
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <GraduationCap size={12} />
                                Transkrip Nilai
                            </span>
                        </h1>
                        <p className="text-sm font-semibold text-slate-400">
                            Riwayat nilai akhir perkuliahan Anda
                        </p>
                    </div>
                </div>

                {/* Stats Section */}
                <GradeStatsCards
                    ipk={ipk}
                    totalSks={totalSks}
                    totalCourses={courses.length}
                    courses={courses}
                />

                {/* Filters Section */}
                <GradeFilters
                    semester={semesterFilter}
                    onSemesterChange={setSemesterFilter}
                    semesters={semesters}
                    onSync={handleSyncKhs}
                    isSyncing={syncKhs.isPending}
                    formatSemester={formatSemester}
                />

                {/* Table Section */}
                <GradeTable
                    semester={semesterFilter}
                    formatSemester={formatSemester}
                />
            </div>
        </div>
    );
}
