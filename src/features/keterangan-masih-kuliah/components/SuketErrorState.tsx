"use client";

import * as React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SuketErrorStateProps {
    error: Error | unknown;
}

export function SuketErrorState({ error }: SuketErrorStateProps) {
    const errorMessage = error instanceof Error
        ? error.message
        : "Terjadi kesalahan saat memuat data. Silakan coba lagi.";

    return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center space-y-6 max-w-md">
                <div className="w-20 h-20 rounded-2xl bg-red-50 flex items-center justify-center mx-auto shadow-inner">
                    <AlertCircle className="h-10 w-10 text-red-500" />
                </div>
                <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-800">
                        Gagal Memuat Data
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        {errorMessage}
                    </p>
                </div>
                <Button
                    onClick={() => window.location.reload()}
                    className="h-11 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-100 transition-all gap-2"
                >
                    <RefreshCw size={16} />
                    Coba Lagi
                </Button>
            </div>
        </div>
    );
}
