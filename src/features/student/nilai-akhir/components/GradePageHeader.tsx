"use client";

import * as React from "react";
import { GraduationCap, Download, RefreshCw, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface GradePageHeaderProps {
  semesterFilter: number | undefined;
  onSemesterChange: (semester: number | undefined) => void;
  semesters: number[];
  onSync: () => void;
  isSyncing: boolean;
  formatSemester: (semester: number) => string;
}

export function GradePageHeader({
  semesterFilter,
  onSemesterChange,
  semesters,
  onSync,
  isSyncing,
  formatSemester,
}: GradePageHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
          Nilai Akhir
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
            <GraduationCap size={12} />
            Transkrip Nilai
          </span>
        </h1>
        <p className="text-sm font-medium text-slate-400">
          Daftar nilai akhir per mata kuliah
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative">
          <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <select
            value={semesterFilter ?? ""}
            onChange={(e) =>
              onSemesterChange(
                e.target.value ? Number(e.target.value) : undefined,
              )
            }
            className="pl-9 h-10 px-4 pr-8 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 appearance-none cursor-pointer hover:border-slate-300 transition-colors"
          >
            <option value="">Semua Semester</option>
            {semesters.map((s) => (
              <option key={s} value={s}>
                Semester {s} - {formatSemester(s)}
              </option>
            ))}
          </select>
        </div>
        <Button
          variant="outline"
          onClick={onSync}
          disabled={isSyncing}
          className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
        >
          <RefreshCw size={14} className={isSyncing ? "animate-spin" : ""} />
          Sync KHS
        </Button>
        <Button
          variant="outline"
          className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
        >
          <Download size={14} />
          Ekspor PDF
        </Button>
      </div>
    </div>
  );
}
