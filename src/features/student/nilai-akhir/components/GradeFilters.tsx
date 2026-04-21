"use client";

import * as React from "react";
import { Filter, RefreshCw, Download } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface GradeFiltersProps {
    semester: number | undefined;
    onSemesterChange: (semester: number | undefined) => void;
    semesters: number[];
    onSync: () => void;
    isSyncing: boolean;
    formatSemester: (semester: number) => string;
}

export function GradeFilters({
    semester,
    onSemesterChange,
    semesters,
    onSync,
    isSyncing,
    formatSemester,
}: GradeFiltersProps) {
    return (
        <div className="flex flex-col md:flex-row md:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <div className="relative flex-1 max-w-sm">
                <Input
                    placeholder="Cari mata kuliah..."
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
                    onSemesterChange(v === "all" ? undefined : Number(v))
                }
            >
                <SelectTrigger className="w-[200px] h-10 bg-slate-50 border-none rounded-xl">
                    <SelectValue placeholder="Semua Semester" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">Semua Semester</SelectItem>
                    {semesters.map((s) => (
                        <SelectItem key={s} value={String(s)}>
                            Semester {s} - {formatSemester(s)}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <div className="flex items-center gap-2">
                <Button
                    variant="outline"
                    onClick={onSync}
                    disabled={isSyncing}
                    className="h-10 bg-slate-50 border-none text-slate-600 font-bold text-xs rounded-xl hover:bg-slate-100 transition-all gap-2"
                >
                    <RefreshCw size={14} className={isSyncing ? "animate-spin" : ""} />
                    Sync KHS
                </Button>
                <Button
                    variant="outline"
                    className="h-10 bg-slate-50 border-none text-slate-600 font-bold text-xs rounded-xl hover:bg-slate-100 transition-all gap-2"
                >
                    <Download size={14} />
                    Ekspor PDF
                </Button>
            </div>
        </div>
    );
}
