"use client";

import * as React from "react";
import {
  Search,
  Filter,
  LayoutGrid,
  List,
  BookOpen,
  Download,
  Plus,
} from "lucide-react";
import { SubjectTable } from "@/features/e-learning/components/SubjectTable";
import { SubjectCards } from "@/features/e-learning/components/SubjectCards";
import { subjects } from "./constants";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ELearningPage() {
  const [viewMode, setViewMode] = React.useState<"table" | "card">("table");

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
            E-Learning
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
              <BookOpen size={12} />
              Portal Akademik
            </span>
          </h1>
          <p className="text-sm font-medium text-slate-400">
            Kelola mata kuliah aktif dan pertemuan mendatang Anda dengan mudah
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
          >
            <Download size={14} />
            Unduh Jadwal
          </Button>
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2">
            <Plus size={16} />
            Unggah Materi
          </Button>
        </div>
      </div>

      {/* Controls Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="relative w-64">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={16}
            />
            <Input
              placeholder="Cari mata pelajaran..."
              className="pl-9 h-10 bg-slate-50 border-none rounded-xl focus-visible:ring-indigo-600/20 text-sm font-medium"
            />
          </div>
          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 border-slate-100 text-slate-400 hover:text-indigo-600 rounded-xl bg-slate-50 border-none"
          >
            <Filter size={18} />
          </Button>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl">
          <Button
            size="icon"
            onClick={() => setViewMode("table")}
            className={cn(
              "h-8 w-8 transition-all rounded-lg",
              viewMode === "table"
                ? "bg-white text-indigo-600 shadow-sm"
                : "bg-transparent text-slate-400 hover:text-slate-600",
            )}
          >
            <List size={16} />
          </Button>
          <Button
            size="icon"
            onClick={() => setViewMode("card")}
            className={cn(
              "h-8 w-8 transition-all rounded-lg",
              viewMode === "card"
                ? "bg-white text-indigo-600 shadow-sm"
                : "bg-transparent text-slate-400 hover:text-slate-600",
            )}
          >
            <LayoutGrid size={16} />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-4">
        {viewMode === "table" ? (
          <SubjectTable subjects={subjects} />
        ) : (
          <SubjectCards subjects={subjects} />
        )}
      </div>
    </div>
  );
}
