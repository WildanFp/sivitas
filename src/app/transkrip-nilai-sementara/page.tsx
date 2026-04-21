"use client";

import * as React from "react";
import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { TranskripTable, TranskripStats, TranskripErrorState } from "@/features/transkrip-nilai";
import { useTranskripListWithMeta } from "@/features/transkrip-nilai/hooks/useTranskripList";
import type { ListTranskripParams } from "@/features/transkrip-nilai/types";

export default function TranskripNilaiSementaraPage() {
    const [page, setPage] = useState(1);
    const limit = 10;
    const [filters, setFilters] = useState<Partial<ListTranskripParams>>({});

    const { data: response, isLoading, isError, error, refetch } = useTranskripListWithMeta({
        page,
        limit,
        ...filters,
    });

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleFilterChange = (newFilters: Partial<ListTranskripParams>) => {
        setFilters(newFilters);
        setPage(1);
    };

    const calculateStats = () => {
        if (!response?.data) return { total: 0, approved: 0, pending: 0, rejected: 0 };

        const total = response.total || 0;
        const approved = response.data.filter(
            (item) => item.status === "Disetujui" || item.status === "Dokumen Disetujui"
        ).length;
        const pending = response.data.filter((item) => item.status === "Menunggu").length;
        const rejected = response.data.filter((item) => item.status === "Ditolak").length;

        return { total, approved, pending, rejected };
    };

    if (isError) {
        return (
            <div className="p-6">
                <div className="max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                    <TranskripErrorState error={error} onRetry={() => refetch()} />
                </div>
            </div>
        );
    }

    const stats = calculateStats();

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                {/* Header */}
                <div>
                    <h1 className="text-2xl font-black text-slate-800 tracking-tight">
                        Transkrip Nilai Sementara
                    </h1>
                    <p className="text-sm font-medium text-slate-400 mt-1">
                        Kelola pengajuan transkrip nilai sementara mahasiswa
                    </p>
                </div>

                {/* Stats */}
                <TranskripStats
                    total={stats.total}
                    approved={stats.approved}
                    pending={stats.pending}
                    rejected={stats.rejected}
                    isLoading={isLoading}
                />

                {/* Table */}
                <TranskripTable
                    items={response?.data || []}
                    limit={limit}
                    total={response?.total || 0}
                    totalPage={response?.totalPage || 0}
                    currentPage={page}
                    onPageChange={handlePageChange}
                    isLoading={isLoading}
                    onFilterChange={handleFilterChange}
                />
            </div>
        </div>
    );
}
