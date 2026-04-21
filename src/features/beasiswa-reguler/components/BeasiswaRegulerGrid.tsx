import * as React from "react";
import { FileEdit } from "lucide-react";

import type { BeasiswaReguler } from "@/features/beasiswa-reguler/types";
import { BeasiswaCard } from "@/features/beasiswa-reguler/components/BeasiswaRegulerCard";

type BeasiswaRegulerGridProps = {
    isLoading: boolean;
    rows: BeasiswaReguler[];
    skeletonCount?: number;
};

export function BeasiswaRegulerGrid({
    isLoading,
    rows,
    skeletonCount = 6,
}: BeasiswaRegulerGridProps) {
    return (
        <div className="space-y-6">
            {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(skeletonCount)].map((_, i) => (
                        <div
                            key={i}
                            className="h-[300px] w-full bg-slate-100 animate-pulse rounded-2xl"
                        />
                    ))}
                </div>
            ) : rows.length === 0 ? (
                <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl border border-slate-100 text-center">
                    <FileEdit className="h-12 w-12 text-slate-300 mb-4" />
                    <h3 className="text-lg font-bold text-slate-600 mb-2">
                        Belum Ada Data Beasiswa
                    </h3>
                    <p className="text-sm text-slate-400 max-w-sm mx-auto">
                        Belum ada data beasiswa reguler yang ditemukan. Silakan
                        tambahkan beasiswa baru.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {rows.map((beasiswa) => (
                        <BeasiswaCard key={beasiswa.id} {...beasiswa} />
                    ))}
                </div>
            )}
        </div>
    );
}

