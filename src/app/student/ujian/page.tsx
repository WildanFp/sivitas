"use client";

import * as React from "react";
import { GraduationCap, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useUjianMahasiswa } from "@/features/perkuliahan/hooks/useUjianMahasiswa";
import { UjianMahasiswaTable } from "@/features/perkuliahan/components/UjianMahasiswaTable";
import { UjianMahasiswaStats } from "@/features/perkuliahan/components/UjianMahasiswaStats";
import { useKrsSemesters } from "@/features/study-plan-card/hooks/useStudyPlan";

export default function UjianMahasiswaPage() {
    const [semester, setSemester] = React.useState<number | undefined>(undefined);
    const [keyword, setKeyword] = React.useState("");

    const { data: semestersData } = useKrsSemesters();
    const semesters = semestersData?.data ?? [];

    const { data, isLoading } = useUjianMahasiswa({
        semester: semester ?? undefined,
        limit: 100,
        offset: 0,
    });

    const list = data?.data ?? [];
    const filteredList = React.useMemo(() => {
        if (!keyword.trim()) return list;
        const k = keyword.toLowerCase();
        return list.filter(
            (item) =>
                (item.jenisUjian ?? "").toLowerCase().includes(k) ||
                (item.namaBlok ?? "").toLowerCase().includes(k),
        );
    }, [list, keyword]);

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Daftar Ujian
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <GraduationCap size={12} />
                                Perkuliahan
                            </span>
                        </h1>
                        <p className="text-sm font-medium text-slate-400">
                            Jadwal ujian perkuliahan Anda
                        </p>
                    </div>
                </div>

                {/* Stats Cards */}
                {!isLoading && <UjianMahasiswaStats data={data?.data ?? []} />}

                <div className="flex flex-col md:flex-row md:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="relative flex-1 max-w-sm">
                        <Input
                            placeholder="Cari jenis ujian, blok, atau mata kuliah..."
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            className="pl-9 h-10 bg-slate-50 border-none rounded-xl"
                        />
                        <Filter
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            size={16}
                        />
                    </div>
                    <Select
                        value={semester != null ? String(semester) : "all"}
                        onValueChange={(v) =>
                            setSemester(v === "all" ? undefined : Number(v))
                        }
                    >
                        <SelectTrigger className="w-[180px] h-10 bg-slate-50 border-none rounded-xl">
                            <SelectValue placeholder="Semua Semester" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Semester</SelectItem>
                            {semesters.map((s) => (
                                <SelectItem key={s} value={String(s)}>
                                    Semester {s}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <UjianMahasiswaTable data={filteredList} isLoading={isLoading} />
            </div>
        </div>
    );
}
