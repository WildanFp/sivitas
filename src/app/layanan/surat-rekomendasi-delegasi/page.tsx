"use client";

import * as React from "react";
import { FileCheck2 } from "lucide-react";

import {
    SuratPengesahanErrorState,
    SuratPengesahanStats,
    SuratPengesahanTable,
} from "@/features/surat-rekomendasi-delegasi/components";
import { useSuratPengesahanList } from "@/features/surat-rekomendasi-delegasi/hooks";

export default function SuratPengesahanPage() {
    const [currentPage, setCurrentPage] = React.useState(1);
    const [tahunAkademik, setTahunAkademik] = React.useState<string>("");
    const [periode, setPeriode] = React.useState<string>("");
    const [status, setStatus] = React.useState<string>("");
    const limit = 10;

    const { data, isLoading, isError, error } = useSuratPengesahanList({
        page: currentPage,
        limit,
        tahun_akademik: tahunAkademik,
        periode,
        status,
    });

    const items = data?.data ?? [];
    const total = data?.total ?? 0;
    const totalPage = data?.totalPage ?? 1;

    const menunggu = React.useMemo(
        () => items.filter((x) => x.status === "1").length,
        [items]
    );
    const disetujui = React.useMemo(
        () => items.filter((x) => x.status === "2").length,
        [items]
    );
    const ditolak = React.useMemo(
        () => items.filter((x) => x.status === "0").length,
        [items]
    );

    if (isError) {
        return <SuratPengesahanErrorState error={error} />;
    }

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Surat Rekomendasi / Delegasi
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <FileCheck2 size={12} />
                                Portal Layanan
                            </span>
                        </h1>
                        <p className="text-sm font-medium text-slate-400 mt-1">
                            Kelola dan pantau data pengajuan surat rekomendasi/delegasi
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    <SuratPengesahanStats
                        total={total}
                        menunggu={menunggu}
                        disetujui={disetujui}
                        ditolak={ditolak}
                    />
                    <SuratPengesahanTable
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
