"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
    Upload,
    RotateCcw,
    CheckCircle2,
    Clock,
    FileText,
    ExternalLink,
} from "lucide-react";
import type { YudisiumSyaratItem } from "../types";

// ── Status config ────────────────────────────────────────────────────────────

interface StatusConfig {
    label: string;
    badge: string;
    icon: React.ElementType;
}

const STATUS_CONFIG: Record<number, StatusConfig> = {
    0: {
        label: "Belum Upload",
        badge: "bg-slate-100 text-slate-500 border-none",
        icon: FileText,
    },
    1: {
        label: "Diterima",
        badge: "bg-green-50 text-green-700 border-none",
        icon: CheckCircle2,
    },
    2: {
        label: "Re-Upload",
        badge: "bg-amber-50 text-amber-700 border-none",
        icon: RotateCcw,
    },
    3: {
        label: "Review",
        badge: "bg-sky-50 text-sky-700 border-none",
        icon: Clock,
    },
};

// ──────────────────────────────────────────────────────────────────────────────

interface TableRequirementProps {
    data: YudisiumSyaratItem[];
    onUploadClick: (id: number) => void;
}

export function TableRequirement({ data, onUploadClick }: TableRequirementProps) {
    return (
        <div className="w-full overflow-x-auto rounded-xl border border-slate-100">
            <table className="w-full text-sm">
                {/* ── Head */}
                <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                        <th className="p-4 text-left w-12">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">No</span>
                        </th>
                        <th className="p-4 text-left">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Syarat</span>
                        </th>
                        <th className="p-4 text-center w-32">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tipe</span>
                        </th>
                        <th className="p-4 text-center w-36">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Aksi</span>
                        </th>
                        <th className="p-4 text-center w-36">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Status</span>
                        </th>
                    </tr>
                </thead>

                {/* ── Body */}
                <tbody>
                    {data.map((d, i) => {
                        const statusCfg = STATUS_CONFIG[d.statusUpload] ?? STATUS_CONFIG[0];
                        const StatusIcon = statusCfg.icon;

                        return (
                            <tr
                                key={d.idYudisiumSyarat}
                                className={cn(
                                    "border-b border-slate-50 transition-colors hover:bg-slate-50/60",
                                    i % 2 === 1 && "bg-slate-50/30"
                                )}
                            >
                                {/* No */}
                                <td className="p-4">
                                    <span className="text-xs font-black text-slate-300 tabular-nums">
                                        {String(d.nomor).padStart(2, "0")}
                                    </span>
                                </td>

                                {/* Syarat name */}
                                <td className="p-4">
                                    <p className="font-semibold text-slate-800 text-sm leading-snug">
                                        {d.namaSyarat}
                                    </p>
                                </td>

                                {/* Tipe (jenis) */}
                                <td className="p-4">
                                    <div className="flex justify-center">
                                        {d.jenis === 0 ? (
                                            <Badge className="bg-slate-100 text-slate-600 border-none font-semibold text-[10px] px-2.5">
                                                Manual
                                            </Badge>
                                        ) : (
                                            <Badge className="bg-indigo-50 text-indigo-700 border-none font-semibold text-[10px] px-2.5">
                                                Upload
                                            </Badge>
                                        )}
                                    </div>
                                </td>

                                {/* Aksi */}
                                <td className="p-4">
                                    <div className="flex items-center justify-center">
                                        {d.jenis === 0 ? (
                                            <span className="text-xs text-slate-300 font-semibold">—</span>
                                        ) : d.statusUpload === 1 && d.linkFile ? (
                                            <a
                                                href={d.linkFile}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                                            >
                                                <ExternalLink className="h-3.5 w-3.5" />
                                                Lihat File
                                            </a>
                                        ) : d.statusUpload === 3 ? (
                                            <span className="text-xs text-slate-300 font-semibold">Menunggu</span>
                                        ) : d.statusUpload === 2 ? (
                                            <Button
                                                size="sm"
                                                onClick={() => onUploadClick(d.idYudisiumSyarat)}
                                                className={cn(
                                                    "h-8 text-xs rounded-lg font-semibold gap-1.5",
                                                    "bg-amber-500 hover:bg-amber-600 text-white"
                                                )}
                                            >
                                                <RotateCcw className="h-3.5 w-3.5" />
                                                Re-Upload
                                            </Button>
                                        ) : (
                                            <Button
                                                size="sm"
                                                onClick={() => onUploadClick(d.idYudisiumSyarat)}
                                                className={cn(
                                                    "h-8 text-xs rounded-lg font-semibold gap-1.5",
                                                    "bg-indigo-600 hover:bg-indigo-700 text-white"
                                                )}
                                            >
                                                <Upload className="h-3.5 w-3.5" />
                                                Upload
                                            </Button>
                                        )}
                                    </div>
                                </td>

                                {/* Status */}
                                <td className="p-4">
                                    <div className="flex justify-center">
                                        <Badge className={cn("font-semibold text-[10px] px-2.5 flex items-center gap-1", statusCfg.badge)}>
                                            <StatusIcon className="h-3 w-3" />
                                            {statusCfg.label}
                                        </Badge>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
