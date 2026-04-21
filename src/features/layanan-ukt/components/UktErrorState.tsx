"use client";

import { FileText, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

interface UktErrorStateProps {
    error: unknown;
}

interface ErrorResponse {
    response?: {
        data?: {
            message?: string;
        };
    };
}

export function UktErrorState({ error }: UktErrorStateProps) {
    const errorMessage =
        typeof error === "object" && error !== null && "response" in (error as object)
            ? ((error as ErrorResponse).response?.data?.message ?? "")
            : error instanceof Error
            ? error.message
            : "Terjadi kesalahan saat memuat data pengajuan UKT.";

    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] p-8 animate-in fade-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center shadow-inner mb-6">
                <FileText size={36} />
            </div>
            <h3 className="text-xl font-black text-slate-800 mb-2 tracking-tight">
                Gagal Memuat Data
            </h3>
            <p className="text-sm font-medium text-slate-500 mb-6 max-w-md text-center">
                {errorMessage}
            </p>
            <Button
                onClick={() => window.location.reload()}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 transition-all gap-2"
            >
                <RefreshCw size={16} />
                Coba Lagi
            </Button>
        </div>
    );
}
