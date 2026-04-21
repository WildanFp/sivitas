"use client";

import * as React from "react";
import {
    ArrowLeft,
    Calendar,
    FileCheck2,
    ShieldCheck,
    User,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { UktItem } from "../types";
import {
    formatDateId,
    formatDateTimeId,
    getInitials,
    safeJsonParse,
} from "../utils/format";

export function UktDetailView({ detail }: { detail: UktItem }) {
    const router = useRouter();
    const mahasiswa = safeJsonParse<{namaMahasiswa?: string; nim?: string; email?: string }>(detail.dataMahasiswa);
    const approvedBy = detail.dataApprovedBy
        ? safeJsonParse<{nama?: string }>(detail.dataApprovedBy)
        : null;
    const approvedByName =
        approvedBy?.nama ?? detail.updatedByName ?? detail.createdByName ?? "-";

    return (
        <div className="p-6">
            <div className="flex items-center justify-between gap-3">
                <Button
                    variant="ghost"
                    onClick={() => router.back()}
                    className="text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 -ml-2 w-fit"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Kembali
                </Button>
            </div>

            <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden">
                <CardContent className="p-6">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50 text-indigo-600 shrink-0">
                            <User size={18} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-lg font-semibold text-slate-800 tracking-tight">
                                Mahasiswa
                            </p>
                            <p className="text-sm font-medium text-slate-400">
                                {mahasiswa?.namaMahasiswa ?? "-"}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
