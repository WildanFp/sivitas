"use client";

import * as React from "react";
import { useParams } from "next/navigation";

import { SuketDetailView, SuketErrorState } from "@/features/keterangan-masih-kuliah/components";
import { useSuketDetail } from "@/features/keterangan-masih-kuliah/hooks";

export default function SuketDetailPage() {
    const params = useParams();
    const id = params.id as string;

    const { data: detail, isLoading, isError, error } = useSuketDetail(id);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
            </div>
        );
    }

    if (isError) {
        return <SuketErrorState error={error} />;
    }

    if (!detail) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center space-y-4">
                    <p className="text-lg font-semibold text-slate-600">
                        Data tidak ditemukan
                    </p>
                </div>
            </div>
        );
    }

    return <SuketDetailView detail={detail} />;
}
