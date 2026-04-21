"use client";

import * as React from "react";
import Link from "next/link";
import {
  UserPlus,
  Search,
  Filter,
  Users,
  LayoutGrid,
  List,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LecturerCard } from "@/features/assign-lecturer/components/LecturerCard";
import { LecturerTable } from "@/features/assign-lecturer/components/LecturerTable";
import { AssignmentTable } from "@/features/assign-lecturer/components/AssignmentTable";
import { DosenForm } from "@/features/assign-lecturer/components/DosenForm";
import { useDosenList } from "@/features/assign-lecturer/hooks/useDosen";
import { lecturers } from "./constants";
import { cn } from "@/lib/utils";
import { mapDosenToLecturerUi } from "@/features/assign-lecturer/utils/mapDosenToLecturerUi";

export default function AssignLecturerPage() {
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const { data: dosenList } = useDosenList({ limit: 50, page: 1 });

  const lecturersData = React.useMemo(() => {
    if (dosenList?.data?.length) return dosenList.data.map(mapDosenToLecturerUi);
    return lecturers;
  }, [dosenList]);

  const lecturersPreview = React.useMemo(
    () => lecturersData.slice(0, 5),
    [lecturersData],
  );

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Penugasan Dosen
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-teal-50 text-teal-600 px-3 py-1 rounded-full ring-1 ring-teal-100">
                <Users size={12} />
                Manajemen
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400">
              Kelola staf akademik dan penugasan mata kuliah
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
            >
              Daftar Departemen
            </Button>
            <DosenForm
              trigger={
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2">
                  <UserPlus size={16} />
                  Tambah Dosen Baru
                </Button>
              }
            />
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative flex-1 max-w-sm">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={16}
              />
              <Input
                placeholder="Cari dosen atau departemen..."
                className="pl-10 h-10 bg-white border-slate-100 rounded-xl focus-visible:ring-indigo-600/20 text-sm font-medium"
              />
            </div>
            <Button
              variant="outline"
              className="h-10 border-slate-100 text-slate-500 rounded-xl gap-2 hover:bg-white transition-all whitespace-nowrap"
            >
              <Filter size={16} />
              Filters
            </Button>
          </div>

          <div className="flex items-center gap-1 bg-white p-1 rounded-xl shadow-sm border border-slate-100">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setViewMode("grid")}
              className={cn(
                "h-8 w-8 rounded-lg transition-all",
                viewMode === "grid"
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-400",
              )}
            >
              <LayoutGrid size={16} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setViewMode("list")}
              className={cn(
                "h-8 w-8 rounded-lg transition-all",
                viewMode === "list"
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-400",
              )}
            >
              <List size={16} />
            </Button>
          </div>
        </div>

        {/* Lecturer Directory Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800 tracking-tight">
              Direktori Dosen
            </h2>
            <Link
              href="/assign-lecturer/staff"
              className="text-[11px] font-bold text-indigo-600 hover:underline uppercase tracking-wider"
            >
              Lihat Semua Staf
            </Link>
          </div>

          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {lecturersPreview.map((lecturer) => (
                <LecturerCard key={lecturer.id} lecturer={lecturer} />
              ))}
            </div>
          ) : (
            <LecturerTable lecturers={lecturersPreview} />
          )}
        </section>

        {/* Assignment Section */}
        <section className="pt-4">
          <AssignmentTable />
        </section>

        {/* Summary Footer */}
        <div className="bg-linear-to-br from-indigo-500/5 to-transparent border border-indigo-100 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-indigo-100/50">
              <Users size={24} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800">
                Ikhtisar Staf Akademik
              </h4>
              <p className="text-xs font-medium text-slate-400">
                Kelola 5 dosen aktif di berbagai departemen akademik
              </p>
            </div>
          </div>
          <div className="flex items-center gap-8 pr-4">
            <div className="text-center">
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-0.5">
                Ditugaskan
              </p>
              <p className="text-sm font-black text-slate-700">
                12 Mata Kuliah
              </p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-0.5">
                Belum Ditugaskan
              </p>
              <p className="text-sm font-black text-slate-700">3 Mata Kuliah</p>
            </div>
            <div className="h-8 w-px bg-indigo-100/50" />
            <Button className="h-9 rounded-xl bg-white border border-indigo-100 text-indigo-600 hover:bg-indigo-50 font-bold text-xs shadow-none px-6">
              Laporan Penugasan
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
