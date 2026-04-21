"use client";

import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { BeasiswaRegistrationStatus } from "../../types";

interface RegistrationStatusBadgeProps {
    status: BeasiswaRegistrationStatus;
    className?: string;
}

function mapStatusLabel(status: BeasiswaRegistrationStatus): string {
    if (status === "Approved") return "Disetujui";
    if (status === "Pending") return "Menunggu";
    if (status === "Rejected") return "Ditolak";
    return status;
}

function mapStatusClass(status: BeasiswaRegistrationStatus): string {
    if (status === "Approved") return "bg-emerald-50 text-emerald-600 border-emerald-100";
    if (status === "Pending") return "bg-blue-50 text-blue-600 border-blue-100";
    if (status === "Rejected") return "bg-red-50 text-red-600 border-red-100";
    return "bg-slate-50 text-slate-600 border-slate-100";
}

export function RegistrationStatusBadge({ status, className }: RegistrationStatusBadgeProps) {
    return (
        <Badge
            className={cn(
                "rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest border pointer-events-none",
                mapStatusClass(status),
                className
            )}
            variant="outline"
        >
            {mapStatusLabel(status)}
        </Badge>
    );
}

