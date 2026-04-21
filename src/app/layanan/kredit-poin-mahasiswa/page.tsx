"use client";

import * as React from "react";
import { useKreditPoinMahasiswaList } from "@/features/kredit-poin-mahasiswa";
import {
    KreditPoinMahasiswaErrorState,
    KreditPoinMahasiswaFilters,
    KreditPoinMahasiswaGrid,
    KreditPoinMahasiswaPagination,
    KreditPoinMahasiswaStats,
} from "@/features/kredit-poin-mahasiswa/components";
import { Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function KreditPoinMahasiswaPage() {
    const [currentPage, setCurrentPage] = React.useState(1);
    const [isFilterOpen, setIsFilterOpen] = React.useState(false);
    const limit = 6;

    const { data, isLoading, isError, error } = useKreditPoinMahasiswaList({
        page: currentPage,
        limit,
    });

    const kreditPoinData = data?.data || [];
    const total = data?.total || 0;
    const totalPage = data?.totalPage || 1;

    if (isError) {
        return <KreditPoinMahasiswaErrorState error={error} />;
    }

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Kredit Poin Mahasiswa
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <Award size={12} />
                                Portal Layanan
                            </span>
                        </h1>
                        <p className="text-sm font-medium text-slate-400 mt-1">
                            Kelola data pengajuan kredit poin mahasiswa
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <Button
                            asChild
                            variant="outline"
                            className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
                        >
                            <Link href="/layanan">Kembali</Link>
                        </Button>
                    </div>
                </div>

                <div className="space-y-4 mt-0">
                    <KreditPoinMahasiswaStats />

                    <KreditPoinMahasiswaFilters
                        isFilterOpen={isFilterOpen}
                        onFilterOpenChange={setIsFilterOpen}
                    />

                    <KreditPoinMahasiswaGrid
                        isLoading={isLoading}
                        rows={kreditPoinData}
                    />

                    <KreditPoinMahasiswaPagination
                        currentPage={currentPage}
                        limit={limit}
                        total={total}
                        totalPage={totalPage}
                        onPageChange={setCurrentPage}
                    />
                </div>
            </div>
        </div>
    );
}
