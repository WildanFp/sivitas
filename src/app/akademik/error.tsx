"use client";

import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AkademikError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto">
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 mb-4">
                        <AlertCircle className="h-8 w-8 text-red-600" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800 mb-2">
                        Terjadi Kesalahan
                    </h2>
                    <p className="text-sm text-slate-500 mb-6 max-w-md">
                        {error.message || "Gagal memuat halaman akademik"}
                    </p>
                    <Button
                        onClick={reset}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6"
                    >
                        Coba Lagi
                    </Button>
                </div>
            </div>
        </div>
    );
}
