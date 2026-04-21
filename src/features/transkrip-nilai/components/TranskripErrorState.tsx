"use client";

import * as React from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface TranskripErrorStateProps {
    error?: Error | unknown;
    onRetry?: () => void;
}

export function TranskripErrorState({ error, onRetry }: TranskripErrorStateProps) {
    return (
        <Card className="rounded-2xl border-rose-100 bg-rose-50/50 shadow-sm">
            <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                <div className="w-16 h-16 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shadow-inner mb-4">
                    <AlertTriangle size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">
                    Gagal Memuat Data
                </h3>
                <p className="text-sm text-slate-600 max-w-sm mb-6">
                    {error instanceof Error ? error.message : "Terjadi kesalahan saat memuat data transkrip."}
                </p>
                {onRetry && (
                    <Button
                        onClick={onRetry}
                        variant="outline"
                        className="gap-2 border-rose-200 text-rose-700 hover:bg-rose-100"
                    >
                        <RotateCcw size={16} />
                        Coba Lagi
                    </Button>
                )}
            </CardContent>
        </Card>
    );
}
