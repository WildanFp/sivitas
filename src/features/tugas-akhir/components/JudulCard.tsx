"use client";

import * as React from "react";
import { TugasAkhirJudul } from "../types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { Edit, Send, Eye, FileDown } from "lucide-react";

const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
    draft: { label: "Draft", variant: "outline" },
    submitted: { label: "Menunggu", variant: "secondary" },
    approved: { label: "Disetujui", variant: "default" },
    rejected: { label: "Ditolak", variant: "destructive" },
};

export function JudulCard({
    item,
    onEdit,
    onSubmit,
    onView,
    onSuratIzinPenilaian,
}: {
    item: TugasAkhirJudul;
    onEdit?: (item: TugasAkhirJudul) => void;
    onSubmit?: (item: TugasAkhirJudul) => void;
    onView?: (item: TugasAkhirJudul) => void;
    onSuratIzinPenilaian?: (item: TugasAkhirJudul) => void;
}) {
    const st = statusMap[item.status] ?? { label: item.status, variant: "outline" as const };
    const canEdit = item.status === "draft" || item.status === "rejected";
    const canSubmit = item.status === "draft" || item.status === "rejected";

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100 line-clamp-2">
                        {item.judul}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                        {item.namaPeriode ?? "Periode"}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                        <Badge variant={st.variant}>{st.label}</Badge>
                        {item.namaPembimbing1 && (
                            <span className="text-xs text-slate-500">
                                {item.namaPembimbing1}
                            </span>
                        )}
                    </div>
                    {item.status === "rejected" && item.alasanDitolak && (
                        <p className="text-xs text-red-600 mt-2">Alasan: {item.alasanDitolak}</p>
                    )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                    {onView && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onView(item)}
                            className="h-8 w-8 p-0"
                        >
                            <Eye className="h-4 w-4" />
                        </Button>
                    )}
                    {canEdit && onEdit && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onEdit(item)}
                            className="h-8 w-8 p-0"
                        >
                            <Edit className="h-4 w-4" />
                        </Button>
                    )}
                    {canSubmit && onSubmit && (
                        <Button
                            variant="default"
                            size="sm"
                            onClick={() => onSubmit(item)}
                            className="h-8 gap-1"
                        >
                            <Send className="h-3.5 w-3.5" />
                            Ajukan
                        </Button>
                    )}
                    {(item.status === "approved" || item.status === "submitted") && onSuratIzinPenilaian && (
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                            item.status === "approved"
                                                ? onSuratIzinPenilaian(item)
                                                : undefined
                                        }
                                        disabled={item.status !== "approved"}
                                        className="h-8 gap-1"
                                        title={
                                            item.status === "approved"
                                                ? "Unduh Surat Izin Penilaian"
                                                : "Tersedia setelah disetujui"
                                        }
                                    >
                                        <FileDown className="h-3.5 w-3.5" />
                                        Surat Izin
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>
                                        {item.status === "approved"
                                            ? "Klik untuk unduh/cetak surat izin penilaian"
                                            : "Surat izin dapat diunduh setelah pengajuan disetujui"}
                                    </p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    )}
                </div>
            </div>
        </div>
    );
}
