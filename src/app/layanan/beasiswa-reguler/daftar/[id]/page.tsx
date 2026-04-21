"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import { AlertTriangle, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BeasiswaRegulerRegistrationDetailView } from "@/features/beasiswa-reguler/components/ui/BeasiswaRegulerRegistrationDetailView";
import { useBeasiswaRegulerRegistrationDetail } from "@/features/beasiswa-reguler/hooks/useBeasiswaRegulerRegistration";

export default function BeasiswaRegulerDaftarDetailPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;

    const { data, isLoading, isError, error } = useBeasiswaRegulerRegistrationDetail(id);

    if (isLoading) {
        return (
            <div className="p-6">
                <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                    <div className="h-10 w-40 bg-slate-100 animate-pulse rounded-xl" />
                    <div className="h-[520px] bg-slate-100 animate-pulse rounded-2xl" />
                </div>
            </div>
        );
    }

    if (isError || !data) {
        return (
            <div className="p-6">
                <div className="max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                    <div className="rounded-2xl border border-slate-100 bg-white shadow-sm p-8 text-center">
                        <div className="mx-auto w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shadow-inner">
                            <AlertTriangle size={22} />
                        </div>
                        <h1 className="mt-4 text-2xl font-black text-slate-800 tracking-tight">
                            Detail Pendaftaran Tidak Ditemukan
                        </h1>
                        <p className="mt-2 text-sm font-medium text-slate-400">
                            {error instanceof Error
                                ? error.message
                                : "Maaf, data yang Anda cari tidak tersedia."}
                        </p>

                        <div className="mt-6 flex items-center justify-center gap-2">
                            <Button
                                variant="outline"
                                onClick={() => router.back()}
                                className="rounded-xl border-slate-100 text-slate-700 font-bold text-xs h-10 gap-2 hover:bg-slate-50"
                            >
                                <ArrowLeft size={16} />
                                Kembali
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return <BeasiswaRegulerRegistrationDetailView detail={data} />;
}

