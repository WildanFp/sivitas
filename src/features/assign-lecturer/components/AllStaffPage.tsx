"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Users, LayoutGrid, List } from "lucide-react";

import { Button } from "@/components/ui/button";
import { LecturerCard } from "@/features/assign-lecturer/components/LecturerCard";
import { LecturerTable } from "@/features/assign-lecturer/components/LecturerTable";
import { useDosenList } from "@/features/assign-lecturer/hooks/useDosen";
import { lecturers as dummyLecturers } from "@/app/assign-lecturer/constants";
import { mapDosenToLecturerUi } from "../utils/mapDosenToLecturerUi";
import { cn } from "@/lib/utils";



export function AllStaffPage() {
  const [page, setPage] = React.useState(1);
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const LIMIT = 10;

  const { data: dosenList, isLoading } = useDosenList({ limit: LIMIT, page });

  const lecturersData = React.useMemo(() => {
    if (dosenList?.data?.length) return dosenList.data.map(mapDosenToLecturerUi);
    if (!isLoading) return dummyLecturers; // Fallback only if not loading
    return [];
  }, [dosenList, isLoading]);

  const totalPages = dosenList?.totalPage || 1;

  const handlePrevious = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => Math.min(totalPages, p + 1));



  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <Button
                asChild
                variant="outline"
                className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
              >
                <Link href="/assign-lecturer">
                  <ArrowLeft size={16} />
                  Kembali
                </Link>
              </Button>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-teal-50 text-teal-600 px-3 py-1 rounded-full ring-1 ring-teal-100">
                <Users size={12} />
                Direktori
              </span>
            </div>

            <h1 className="text-2xl font-black text-slate-800 tracking-tight">
              Semua Staf Akademik
            </h1>
            <p className="text-sm font-medium text-slate-400">
              Menampilkan seluruh dosen dalam bentuk kartu.
            </p>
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

        <section className="space-y-4">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {lecturersData.map((lecturer) => (
                <LecturerCard key={lecturer.id} lecturer={lecturer} />
              ))}
            </div>
          ) : (
            <LecturerTable lecturers={lecturersData} />
          )}

          <div className="flex items-center justify-between p-4 border-t border-slate-100 bg-slate-50/30 rounded-b-xl mt-4">
            <p className="text-sm text-slate-500 font-medium">
              Menampilkan{" "}
              <span className="font-bold text-slate-700">
                {(page - 1) * LIMIT + 1}
              </span>{" "}
              -{" "}
              <span className="font-bold text-slate-700">
                {Math.min(page * LIMIT, dosenList?.total || 0)}
              </span>{" "}
              dari <span className="font-bold text-slate-700">{dosenList?.total || 0}</span>{" "}
              dosen
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1 || isLoading}
                className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
              >
                <ChevronLeft size={14} />
                Sebelumnya
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(
                    (p) =>
                      p === 1 ||
                      p === totalPages ||
                      Math.abs(p - page) <= 1,
                  )
                  .map((p, idx, arr) => (
                    <React.Fragment key={p}>
                      {idx > 0 && arr[idx - 1] !== p - 1 && (
                        <span className="px-2 text-slate-400">...</span>
                      )}
                      <Button
                        variant={p === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => setPage(p)}
                        className={cn(
                          "rounded-lg font-bold text-xs min-w-[36px]",
                          p === page
                            ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                            : ""
                        )}
                      >
                        {p}
                      </Button>
                    </React.Fragment>
                  ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages || isLoading}
                className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
              >
                Berikutnya
                <ChevronRight size={14} />
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

