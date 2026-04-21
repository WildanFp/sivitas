import * as React from "react";
import { Award } from "lucide-react";

import type { KreditPoinMahasiswa } from "@/features/kredit-poin-mahasiswa/types";
import { KreditPoinMahasiswaCard } from "./KreditPoinMahasiswaCard";

type KreditPoinMahasiswaGridProps = {
    isLoading: boolean;
    rows: KreditPoinMahasiswa[];
    skeletonCount?: number;
};

export function KreditPoinMahasiswaGrid({
    isLoading,
    rows,
    skeletonCount = 6,
}: KreditPoinMahasiswaGridProps) {
    return (
        <div className="space-y-6">
            {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(skeletonCount)].map((_, i) => (
                        <div
                            key={i}
                            className="h-[320px] w-full bg-slate-100 animate-pulse rounded-2xl"
                        />
                    ))}
                </div>
            ) : rows.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-slate-100 text-center">
                    <Award className="h-12 w-12 text-slate-300 mb-4" />
                    <h3 className="text-lg font-bold text-slate-600 mb-2">
                        Belum Ada Data Kredit Poin
                    </h3>
                    <p className="text-sm text-slate-400 max-w-sm mx-auto">
                        Belum ada data kredit poin mahasiswa yang ditemukan. Silakan
                        tunggu pengajuan baru.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {rows.map((item) => (
                        <KreditPoinMahasiswaCard key={item.id} {...item} />
                    ))}
                </div>
            )}
        </div>
    );
}
