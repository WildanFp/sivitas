"use client";

import * as React from "react";
import { Mail, MapPin, Phone, User } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { MahasiswaSnapshot } from "../../types";
import { formatDateId, formatPhone, getInitials } from "../../utils/format";

interface StudentProfileCardProps {
    mahasiswa: MahasiswaSnapshot | null;
    className?: string;
    ipk?: string | null;
    jumlahSks?: string | null;
}

function StatPill({
    label,
    value,
    tone,
}: {
    label: string;
    value: string;
    tone: "indigo" | "teal" | "amber";
}) {
    const styles =
        tone === "teal"
            ? "bg-teal-50 text-teal-700 ring-teal-100 dark:bg-teal-500/10 dark:text-teal-200 dark:ring-teal-500/20"
            : tone === "amber"
              ? "bg-amber-50 text-amber-700 ring-amber-100 dark:bg-amber-500/10 dark:text-amber-200 dark:ring-amber-500/20"
              : "bg-indigo-50 text-indigo-700 ring-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-200 dark:ring-indigo-500/20";

    return (
        <div className={cn("rounded-xl p-4 ring-1", styles)}>
            <p className="text-[10px] font-black uppercase tracking-widest opacity-70">
                {label}
            </p>
            <p className="mt-1 text-xl font-black tracking-tighter tabular-nums">
                {value}
            </p>
        </div>
    );
}

export function StudentProfileCard({
    mahasiswa,
    className,
    ipk,
    jumlahSks,
}: StudentProfileCardProps) {
    const name = mahasiswa?.namaMahasiswa ?? "Mahasiswa";
    const nim = mahasiswa?.nim ?? "-";

    return (
        <Card
            className={cn(
                "rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden dark:border-slate-800/60 dark:bg-slate-950/30",
                className
            )}
        >
            <CardContent className="p-6 space-y-6">
                <div className="flex items-start gap-4">
                    <Avatar className="h-14 w-14 ring-2 ring-slate-100 dark:ring-slate-800">
                        <AvatarFallback className="bg-linear-to-br from-indigo-500 to-pink-500 text-white font-black text-xs">
                            {getInitials(name)}
                        </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                            Profil Mahasiswa
                        </p>
                        <h2 className="mt-1 text-xl font-black text-slate-800 tracking-tight truncate dark:text-slate-100">
                            {name}
                        </h2>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-2 text-[11px] font-bold text-slate-600 bg-slate-50 px-3 py-1 rounded-full ring-1 ring-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800">
                                <User size={12} />
                                {nim}
                            </span>
                            {mahasiswa?.semester ? (
                                <span className="inline-flex items-center gap-2 text-[11px] font-bold text-slate-600 bg-slate-50 px-3 py-1 rounded-full ring-1 ring-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800">
                                    Semester {mahasiswa.semester}
                                </span>
                            ) : null}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                    <StatPill label="IPK" value={ipk ?? mahasiswa?.ipk?.toString() ?? "-"} tone="indigo" />
                    <StatPill label="SKS" value={jumlahSks ?? mahasiswa?.sks?.toString() ?? "-"} tone="teal" />
                    <StatPill label="Gender" value={mahasiswa?.jenisKelamin ?? "-"} tone="amber" />
                </div>

                <div className="space-y-3">
                    <div className="flex items-start gap-3 text-sm">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50 text-indigo-600 shrink-0 dark:bg-indigo-500/10 dark:text-indigo-300">
                            <Mail size={16} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                Email
                            </p>
                            <p className="text-sm font-semibold text-slate-700 break-words dark:text-slate-200">
                                {mahasiswa?.email ?? "-"}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 text-sm">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner bg-teal-50 text-teal-600 shrink-0 dark:bg-teal-500/10 dark:text-teal-300">
                            <Phone size={16} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                Telepon
                            </p>
                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                                {formatPhone(mahasiswa?.noTlp1)}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 text-sm">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-inner bg-amber-50 text-amber-600 shrink-0 dark:bg-amber-500/10 dark:text-amber-300">
                            <MapPin size={16} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                TTL
                            </p>
                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                                {mahasiswa?.tempatLahir ?? "-"},{" "}
                                {formatDateId(mahasiswa?.tanggalLahir)}
                            </p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

