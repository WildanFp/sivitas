"use client";

import * as React from "react";
import { FileText } from "lucide-react";

import {
    UktErrorState,
    UktStats,
    UktTable,
} from "@/features/layanan-ukt/components";
import { useUktList } from "@/features/layanan-ukt/hooks/useUktList";

export default function UktPage() {
    const [currentPage, setCurrentPage] = React.useState(1);
    const [tahunAkademik, setTahunAkademik] = React.useState<string>("");
    const [periode, setPeriode] = React.useState<string>("");
    const [kelompokUkt, setKelompokUkt] = React.useState<string>("");
    const [status, setStatus] = React.useState<string>("");
    const limit = 10;

    const { data: apiData, isLoading, isError, error } = useUktList({
        page: currentPage,
        limit,
        tahunAkademik,
        periode,
        status,
    });

    // Gunakan data dari API, atau fallback ke array kosong jika kosong
    const items = apiData || [];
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
        return <UktErrorState error={error} />;
    }

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Pengajuan UKT
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <FileText size={12} />
                                Portal Layanan
                            </span>
                        </h1>
                        <p className="text-sm font-medium text-slate-400 mt-1">
                            Kelola dan pantau data pengajuan Uang Kuliah Tunggal
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    <UktStats
                        total={total}
                        menunggu={menunggu}
                        disetujui={disetujui}
                        ditolak={ditolak}
                    />
                    <UktTable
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
