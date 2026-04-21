"use client";

import * as React from "react";
import { Download, FileText, Link2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { BeasiswaRegulerRegistrationDocument } from "../../types";
import { formatDateId } from "../../utils/format";

interface RegistrationDocumentListProps {
    documents: BeasiswaRegulerRegistrationDocument[];
    className?: string;
    primaryAttachmentUrl?: string | null;
}

function getFileNameFromUrl(url: string): string {
    try {
        const u = new URL(url);
        const parts = u.pathname.split("/").filter(Boolean);
        return parts.at(-1) ?? "lampiran";
    } catch {
        const parts = url.split("/").filter(Boolean);
        return parts.at(-1) ?? "lampiran";
    }
}

export function RegistrationDocumentList({
    documents,
    className,
    primaryAttachmentUrl,
}: RegistrationDocumentListProps) {
    return (
        <div className={cn("space-y-3", className)}>
            {primaryAttachmentUrl ? (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800/60 dark:bg-slate-950/30">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50 text-indigo-600 shrink-0 dark:bg-indigo-500/10 dark:text-indigo-300">
                            <Link2 size={18} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-800 tracking-tight truncate dark:text-slate-100">
                                Lampiran Utama
                            </p>
                            <p className="text-[11px] font-medium text-slate-400 truncate dark:text-slate-500">
                                {getFileNameFromUrl(primaryAttachmentUrl)}
                            </p>
                        </div>
                    </div>
                    <Button
                        asChild
                        variant="outline"
                        className="rounded-xl border-slate-100 text-slate-700 font-bold text-xs h-9 gap-2 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                        <a href={primaryAttachmentUrl} target="_blank" rel="noreferrer">
                            <Download size={14} />
                            Download
                        </a>
                    </Button>
                </div>
            ) : null}

            {documents.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-800/70 dark:bg-slate-900/30">
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                        Belum ada dokumen yang diunggah.
                    </p>
                    <p className="text-[11px] font-medium text-slate-400 mt-1 dark:text-slate-500">
                        Dokumen persyaratan akan muncul di sini setelah diunggah.
                    </p>
                </div>
            ) : (
                <div className="space-y-2">
                    {documents.map((doc) => (
                        <div
                            key={doc.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-white p-4 hover:shadow-sm transition-all dark:border-slate-800/60 dark:bg-slate-950/30"
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-slate-50 text-slate-600 shrink-0 dark:bg-slate-900 dark:text-slate-300">
                                    <FileText size={18} />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-slate-800 tracking-tight truncate dark:text-slate-100">
                                        {doc.namaDokumen}
                                    </p>
                                    <p className="text-[11px] font-medium text-slate-400 truncate dark:text-slate-500">
                                        Diunggah {formatDateId(doc.createdAt)}
                                    </p>
                                </div>
                            </div>
                            <Button
                                asChild
                                variant="outline"
                                className="rounded-xl border-slate-100 text-slate-700 font-bold text-xs h-9 gap-2 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
                            >
                                <a href={doc.linkLampiran} target="_blank" rel="noreferrer">
                                    <Download size={14} />
                                    Download
                                </a>
                            </Button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

