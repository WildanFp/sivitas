"use client";

import { AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface KreditPoinMahasiswaErrorStateProps {
    error: unknown;
}

export function KreditPoinMahasiswaErrorState({
    error,
}: KreditPoinMahasiswaErrorStateProps) {
    const router = useRouter();
    const errorMessage =
        error instanceof Error ? error.message : "Terjadi kesalahan yang tidak diketahui";

    return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center max-w-md">
                <div className="mx-auto w-16 h-16 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center shadow-inner mb-6">
                    <AlertTriangle size={32} />
                </div>
                <h2 className="text-2xl font-black text-slate-800 tracking-tight mb-3">
                    Gagal Memuat Data
                </h2>
                <p className="text-sm text-slate-500 font-medium mb-8">
                    {errorMessage}
                </p>
                <Button
                    onClick={() => router.refresh()}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs h-10 px-6 rounded-xl shadow-md shadow-indigo-100 transition-all"
                >
                    Coba Lagi
                </Button>
            </div>
        </div>
    );
}
