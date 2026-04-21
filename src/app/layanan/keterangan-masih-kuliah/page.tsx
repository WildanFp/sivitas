"use client";

import * as React from "react";
import { FileText } from "lucide-react";

import {
    SuketErrorState,
    SuketStats,
    SuketTable,
} from "@/features/keterangan-masih-kuliah/components";
import { useSuketList } from "@/features/keterangan-masih-kuliah/hooks";

export default function SuketPage() {
    const [currentPage, setCurrentPage] = React.useState(1);
    const [tahunAkademik, setTahunAkademik] = React.useState<string>("");
    const [periode, setPeriode] = React.useState<string>("");
    const [status, setStatus] = React.useState<string>("");
    const limit = 10;

    const { data: apiData, isLoading, isError, error } = useSuketList({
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
        return <SuketErrorState error={error} />;
    }

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Keterangan Masih Kuliah
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <FileText size={12} />
                                Portal Layanan
                            </span>
                        </h1>
                        <p className="text-sm font-medium text-slate-400 mt-1">
                            Kelola dan pantau data pengajuan surat keterangan
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    <SuketStats
                        total={total}
                        menunggu={menunggu}
                        disetujui={disetujui}
                        ditolak={ditolak}
                    />
                    <SuketTable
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
