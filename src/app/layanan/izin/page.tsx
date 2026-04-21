"use client";

import * as React from "react";
import { FileCheck2 } from "lucide-react";

import {
    CreateIzinModal,
    IzinErrorState,
    IzinMonthlyChart,
    IzinStats,
    IzinTable,
} from "@/features/layanan-izin/components";
import { DUMMY_IZIN_MONTHLY_CHART } from "@/features/layanan-izin/dummy";
import { useIzinList } from "@/features/layanan-izin/hooks/useIzinList";

export default function IzinPage() {
    const [currentPage, setCurrentPage] = React.useState(1);
    const limit = 10;

    const { data, isLoading, isError, error } = useIzinList({
        page: currentPage,
        limit,
    });

    const items = data?.data ?? [];
    const total = data?.total ?? 0;
    const totalPage = data?.totalPage ?? 1;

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
        return <IzinErrorState error={error} />;
    }

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Izin
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <FileCheck2 size={12} />
                                Portal Layanan
                            </span>
                        </h1>
                        <p className="text-sm font-medium text-slate-400 mt-1">
                            Pantau grafik, ringkasan, dan daftar pengajuan izin
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <CreateIzinModal />
                    </div>
                </div>

                <div className="space-y-4">
                    <IzinMonthlyChart data={DUMMY_IZIN_MONTHLY_CHART} />
                    <IzinStats
                        total={total}
                        menunggu={menunggu}
                        disetujui={disetujui}
                        ditolak={ditolak}
                    />
                    <IzinTable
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
