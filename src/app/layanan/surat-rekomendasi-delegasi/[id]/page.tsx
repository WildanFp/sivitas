"use client";

import { SuratPengesahanDetailView } from "@/features/surat-rekomendasi-delegasi/components";
import { useSuratPengesahanDetail } from "@/features/surat-rekomendasi-delegasi/hooks";

export default function SuratPengesahanDetailPage({
    params,
}: {
    params: { id: string };
}) {
    const { data: detail, isLoading, isError } = useSuratPengesahanDetail(params.id);

    if (isLoading) {
        return (
            <div className="p-6">
                <div className="max-w-[1200px] mx-auto">
                    <div className="animate-pulse space-y-6">
                        <div className="h-16 bg-slate-100 rounded-2xl" />
                        <div className="h-40 bg-slate-100 rounded-2xl" />
                        <div className="h-40 bg-slate-100 rounded-2xl" />
                        <div className="h-40 bg-slate-100 rounded-2xl" />
                    </div>
                </div>
            </div>
        );
    }

    if (isError || !detail) {
        return (
            <div className="p-6">
                <div className="max-w-[1200px] mx-auto">
                    <div className="p-8 bg-red-50 border border-red-100 rounded-2xl text-center">
                        <p className="text-lg font-bold text-red-700">
                            Gagal memuat data surat
                        </p>
                        <p className="text-sm text-red-600 mt-2">
                            Data tidak ditemukan atau terjadi kesalahan pada server.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return <SuratPengesahanDetailView detail={detail} />;
}
