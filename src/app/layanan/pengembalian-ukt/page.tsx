"use client";

import * as React from "react";
import { ArrowDownLeft } from "lucide-react";

import {
    PengembalianUktErrorState,
    PengembalianUktStats,
    PengembalianUktTable,
} from "@/features/pengembalian-ukt/components";
import { usePengembalianUktList } from "@/features/pengembalian-ukt/hooks";

export default function PengembalianUktPage() {
    const [currentPage, setCurrentPage] = React.useState(1);
    const limit = 10;

    const { data, isLoading, isError, error } = usePengembalianUktList({
        page: currentPage,
        limit,
    });

    const items = data ?? [];
    const total = items.length;
    const totalPage = Math.max(1, Math.ceil(total / limit));

    const menunggu = React.useMemo(
        () => items.filter((x) => x.status === "Menunggu").length,
        [items]
    );
    const disetujui = React.useMemo(
        () => items.filter((x) => x.status === "Disetujui").length,
        [items]
    );
    const ditolak = React.useMemo(
        () => items.filter((x) => x.status === "Ditolak").length,
        [items]
    );

    if (isError) {
        return <PengembalianUktErrorState error={error} />;
    }

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Pengembalian UKT
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <ArrowDownLeft size={12} />
                                Portal Layanan
                            </span>
                        </h1>
                        <p className="text-sm font-medium text-slate-400 mt-1">
                            Kelola dan pantau data pengembalian Uang Kuliah Tunggal
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    <PengembalianUktStats
                        total={total}
                        menunggu={menunggu}
                        disetujui={disetujui}
                        ditolak={ditolak}
                    />
                    <PengembalianUktTable
                        items={items}
                        limit={limit}
                        total={total}
                        totalPage={totalPage}
                        currentPage={currentPage}
                        onPageChange={setCurrentPage}
                        isLoading={isLoading}
                    />
                </div>
            </div>
        </div>
    );
}
