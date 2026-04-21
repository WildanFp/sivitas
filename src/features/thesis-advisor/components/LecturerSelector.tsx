"use client";

import * as React from "react";
import { Search, Filter, ChevronRight, Users, ChevronLeft } from "lucide-react";
import { cn, getDefaultAvatar, getInitials } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useGlobalDosenList } from "@/hooks/useGlobal";
import { Advisor } from "@/app/thesis-advisor/constants";

interface LecturerSelectorProps {
  onSelect: (advisor: Advisor) => void;
}

export function LecturerSelector({ onSelect }: LecturerSelectorProps) {
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState("");
  const limit = 8;

  const { data: dosenResponse, isLoading } = useGlobalDosenList({
    limit,
    page,
    search: search || undefined,
  });

  const advisorsData: Advisor[] = React.useMemo(() => {
    if (!dosenResponse?.data) return [];
    return dosenResponse.data.map((dosen) => ({
      id: dosen.idDosen.toString(),
      name: dosen.namaDosen,
      department: dosen.namaJeniskepegawaian || "Staf Pengajar",
      activeStudents: parseInt(dosen.totalMahasiswaBimbingan || "0"),
      capacity: 10, // Default capacity
      avatar: dosen.foto ? dosen.foto : getDefaultAvatar(dosen.jenisKelamin, dosen.namaDosen),
    }));
  }, [dosenResponse]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <Users className="text-indigo-600" size={20} />
          Pilih Pembimbing Skripsi
        </h2>
        <div className="flex items-center gap-2">
          <div className="relative w-64">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={14}
            />
            <Input
              placeholder="Cari pembimbing..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1); // Reset to first page on search
              }}
              className="pl-9 h-9 bg-white border-slate-100 rounded-xl text-xs font-medium focus-visible:ring-indigo-600/20"
            />
          </div>
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9 border-slate-100 text-slate-400 rounded-xl"
          >
            <Filter size={16} />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {advisorsData.map((advisor) => (
          <Card
            key={advisor.id}
            className="group rounded-[28px] border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 bg-white cursor-pointer overflow-hidden relative"
            onClick={() => onSelect(advisor)}
          >
            <CardContent className="p-4 flex flex-col h-full">
              {/* Top Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 shadow-sm shrink-0">
                    <Avatar className="w-full h-full rounded-none">
                      <AvatarImage
                        src={advisor.avatar}
                        alt={advisor.name}
                        className="object-cover"
                      />
                      <AvatarFallback className="rounded-none bg-indigo-100 text-indigo-600 font-bold text-xs uppercase">
                        {getInitials(advisor.name)}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div
                    className={cn(
                      "absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm",
                      advisor.activeStudents < advisor.capacity
                        ? "bg-emerald-500"
                        : "bg-rose-500",
                    )}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-black text-xs text-slate-800 tracking-tight leading-none truncate group-hover:text-indigo-600 transition-colors">
                    {advisor.name}
                  </h3>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest truncate">
                      {advisor.department}
                    </span>
                  </div>
                </div>
                <div className="shrink-0">
                  <Badge
                    variant="secondary"
                    className={cn(
                      "text-[9px] font-black uppercase tracking-widest py-0.5 px-2 rounded-lg border-none",
                      advisor.activeStudents < advisor.capacity
                        ? "bg-indigo-50 text-indigo-600"
                        : "bg-rose-50 text-rose-600",
                    )}
                  >
                    {advisor.activeStudents < advisor.capacity
                      ? "Available"
                      : "Full"}
                  </Badge>
                </div>
              </div>

              {/* Data Grid */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="p-2 rounded-xl bg-slate-50 border border-slate-100/50 space-y-0.5">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">
                    Beban Aktif
                  </p>
                  <p className="text-xs font-black text-slate-700">
                    {advisor.activeStudents} Mahasiswa
                  </p>
                </div>
                <div className="p-2 rounded-xl bg-slate-50 border border-slate-100/50 space-y-0.5">
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">
                    Kapasitas
                  </p>
                  <p className="text-xs font-black text-slate-700">
                    {advisor.capacity} Slot
                  </p>
                </div>
              </div>

              {/* Progress */}
              <div className="space-y-1.5 mb-5">
                <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
                  <span className="text-slate-400">Utilitas Penugasan</span>
                  <span
                    className={cn(
                      advisor.activeStudents === advisor.capacity
                        ? "text-rose-600"
                        : "text-indigo-600",
                    )}
                  >
                    {Math.round(
                      (advisor.activeStudents / advisor.capacity) * 100,
                    )}
                    %
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-50 rounded-full overflow-hidden border border-slate-100/50">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-1000",
                      advisor.activeStudents === advisor.capacity
                        ? "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]"
                        : "bg-indigo-600 shadow-[0_0_8px_rgba(79,70,229,0.4)]",
                    )}
                    style={{
                      width: `${(advisor.activeStudents / advisor.capacity) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Action */}
              <div className="mt-auto pt-3 border-t border-slate-50 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-indigo-600 group-hover:text-indigo-700 transition-colors">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
                  <span>Lihat Supervisi</span>
                </div>
                <ChevronRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      {advisorsData.length === 0 && (
        <div className="text-center py-12 text-slate-400 font-medium bg-slate-50/50 rounded-[28px] border border-dashed border-slate-200">
          Tidak ada data pembimbing ditemukan.
        </div>
      )}

      {/* Pagination Controls */}
      {dosenResponse?.data && (
        <div className="flex items-center justify-between p-4 border-t border-slate-100 bg-slate-50/30 rounded-b-[28px]">
          <div className="text-xs text-slate-500 font-medium">
            Menampilkan <span className="font-bold text-slate-700">{(page - 1) * limit + 1}</span> - <span className="font-bold text-slate-700">{Math.min(page * limit, dosenResponse.total)}</span> dari <span className="font-bold text-slate-700">{dosenResponse.total}</span> data
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50 h-8"
            >
              <ChevronLeft size={14} />
              Sebelumnya
            </Button>
            <div className="flex items-center gap-1">
              {(() => {
                const totalPage = dosenResponse.totalPage;
                const currentPage = page;

                // Logic to show limited page numbers
                let pages = [];
                if (totalPage <= 7) {
                  pages = Array.from({ length: totalPage }, (_, i) => i + 1);
                } else {
                  if (currentPage <= 4) {
                    pages = [1, 2, 3, 4, 5, "...", totalPage];
                  } else if (currentPage >= totalPage - 3) {
                    pages = [1, "...", totalPage - 4, totalPage - 3, totalPage - 2, totalPage - 1, totalPage];
                  } else {
                    pages = [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPage];
                  }
                }

                return pages.map((p, idx) => (
                  <React.Fragment key={idx}>
                    {p === "..." ? (
                      <span className="px-2 text-slate-400 text-xs">...</span>
                    ) : (
                      <Button
                        variant={p === currentPage ? "default" : "outline"}
                        size="sm"
                        onClick={() => setPage(Number(p))}
                        className={cn(
                          "rounded-lg font-bold text-xs min-w-[32px] h-8 p-0",
                          p === currentPage
                            ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200"
                            : "text-slate-600 border-slate-200 hover:bg-slate-50"
                        )}
                      >
                        {p}
                      </Button>
                    )}
                  </React.Fragment>
                ));
              })()}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage(Math.min(dosenResponse.totalPage, page + 1))}
              disabled={page >= dosenResponse.totalPage}
              className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50 h-8"
            >
              Berikutnya
              <ChevronRight size={14} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
