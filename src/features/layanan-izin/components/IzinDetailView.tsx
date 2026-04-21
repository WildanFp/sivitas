"use client";

import * as React from "react";
import {
    ArrowLeft,
    Calendar,
    FileCheck2,
    Paperclip,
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
import type { IzinItem } from "../types";
import {
    formatDateId,
    formatDateTimeId,
    getInitials,
    safeJsonParse,
} from "../utils/format";

type MahasiswaSnapshot = {
    idMahasiswa?: number;
    namaMahasiswa?: string;
    nim?: string;
    jenisKelamin?: string;
    email?: string;
};

type ApprovedBySnapshot = {
    nama?: string;
};

function IzinStatusBadge({
    status,
    className,
}: {
    status: IzinItem["status"];
    className?: string;
}) {
    return (
        <Badge
            variant="outline"
            className={cn(
                "rounded-md px-3 py-1 text-[10px] font-bold shadow-none hover:bg-opacity-100 pointer-events-none",
                status === "Menunggu"
                    ? "bg-blue-50 text-blue-600 border border-blue-100"
                    : status === "Ditolak"
                      ? "bg-red-50 text-red-600 border border-red-100"
                      : "bg-emerald-50 text-emerald-600 border border-emerald-100",
                className
            )}
        >
            {status}
        </Badge>
    );
}

function StatusHint({
    status,
    alasanPenolakan,
}: {
    status: IzinItem["status"];
    alasanPenolakan: string | null;
}) {
    if (status === "Ditolak") {
        return (
            <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-red-600">
                    Alasan Penolakan
                </p>
                <p className="mt-1 text-sm font-semibold text-red-700">
                    {alasanPenolakan || "Tidak ada catatan."}
                </p>
            </div>
        );
    }

    if (status === "Menunggu") {
        return (
            <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-blue-600">
                    Menunggu Verifikasi
                </p>
                <p className="mt-1 text-sm font-semibold text-blue-700">
                    Pengajuan izin masih diproses. Silakan lakukan peninjauan.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600">
                Disetujui
            </p>
            <p className="mt-1 text-sm font-semibold text-emerald-700">
                Pengajuan izin telah diverifikasi dan disetujui.
            </p>
        </div>
    );
}

function KeyValueGrid({
    items,
    columns = 2,
}: {
    items: Array<{ label: string; value: React.ReactNode; span?: 1 | 2 | 3 }>;
    columns?: 1 | 2 | 3;
}) {
    const cols =
        columns === 1
            ? "grid-cols-1"
            : columns === 3
              ? "grid-cols-1 md:grid-cols-3"
              : "grid-cols-1 md:grid-cols-2";

    return (
        <dl className={cn("grid gap-4", cols)}>
            {items.map((item) => (
                <div
                    key={item.label}
                    className={cn(
                        "rounded-xl border border-slate-100 bg-slate-50/40 p-4",
                        columns === 2 &&
                            item.span === 2 &&
                            "md:col-span-2",
                        columns === 3 &&
                            item.span === 2 &&
                            "md:col-span-2",
                        columns === 3 &&
                            item.span === 3 &&
                            "md:col-span-3"
                    )}
                >
                    <dt className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                        {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-700 break-words">
                        {item.value}
                    </dd>
                </div>
            ))}
        </dl>
    );
}

function AdminDecisionPanel({ id }: { id: string }) {
    const [alasan, setAlasan] = React.useState("");
    const [info, setInfo] = React.useState<string | null>(null);

    return (
        <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden">
            <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-amber-50 text-amber-600 shrink-0">
                        <ShieldCheck size={18} />
                    </div>
                    <div className="min-w-0">
                        <p className="text-lg font-semibold text-slate-800 tracking-tight">
                            Keputusan Admin
                        </p>
                        <p className="text-sm font-medium text-slate-400">
                            Setujui atau tolak pengajuan izin.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                    <div className="lg:col-span-8">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                            Alasan penolakan (opsional)
                        </label>
                        <Textarea
                            value={alasan}
                            onChange={(e) => setAlasan(e.target.value)}
                            placeholder="Isi alasan jika pengajuan ditolak..."
                            className="mt-2 min-h-24 rounded-xl border-slate-100 bg-white text-sm"
                        />
                        <p className="mt-2 text-[11px] font-medium text-slate-400">
                            Catatan: aksi approve/reject belum dihubungkan ke endpoint
                            API (UI siap, tinggal wiring).
                        </p>
                    </div>

                    <div className="lg:col-span-4">
                        <div className="rounded-xl border border-slate-100 bg-slate-50/40 p-4 space-y-2">
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Tindakan
                            </p>
                            <div className="flex flex-col gap-2">
                                <Button
                                    type="button"
                                    className="h-10 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                                    onClick={() =>
                                        setInfo(
                                            `Simulasi: setujui izin #${id}. (Belum terhubung API)`
                                        )
                                    }
                                >
                                    Setujui
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="h-10 rounded-xl border-red-100 text-red-600 hover:bg-red-50 font-bold text-xs"
                                    onClick={() =>
                                        setInfo(
                                            `Simulasi: tolak izin #${id} dengan alasan "${alasan || "-"}". (Belum terhubung API)`
                                        )
                                    }
                                >
                                    Tolak
                                </Button>
                            </div>
                            {info ? (
                                <div className="mt-2 rounded-xl border border-slate-100 bg-white p-3">
                                    <p className="text-xs font-semibold text-slate-600">
                                        {info}
                                    </p>
                                </div>
                            ) : null}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export function IzinDetailView({ detail }: { detail: IzinItem }) {
    const router = useRouter();
    const mahasiswa = safeJsonParse<MahasiswaSnapshot>(detail.dataMahasiswa);
    const approvedBy = safeJsonParse<ApprovedBySnapshot>(detail.dataApprovedBy);
    const approvedByName =
        approvedBy?.nama ?? detail.updatedByName ?? detail.createdByName ?? "-";

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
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
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                            <div className="flex items-start gap-4 min-w-0 flex-1">
                                <div className="h-14 w-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100 shrink-0">
                                    <FileCheck2 className="h-7 w-7" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        Detail Izin
                                    </p>
                                    <h1 className="mt-1 text-2xl md:text-3xl font-black text-slate-800 tracking-tight truncate">
                                        {mahasiswa?.namaMahasiswa ?? "-"}
                                    </h1>
                                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-slate-500">
                                        <span className="inline-flex items-center gap-2">
                                            <User size={16} className="shrink-0" />
                                            {mahasiswa?.nim ?? "-"}
                                        </span>
                                        <span className="inline-flex items-center gap-2">
                                            <Calendar size={16} className="shrink-0" />
                                            {formatDateId(detail.createdAt)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-2">
                                <div className="flex flex-wrap items-center gap-2 lg:justify-end shrink-0">
                                    <IzinStatusBadge status={detail.status} />
                                    <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-slate-50 text-slate-600 px-3 py-1 rounded-full ring-1 ring-slate-100">
                                        {detail.jenisIjin}
                                    </span>
                                </div>
                                <StatusHint
                                    status={detail.status}
                                    alasanPenolakan={detail.alasanPenolakan}
                                />
                            </div>
                        </div>

                        <Separator className="my-6" />

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                            <div className="lg:col-span-4 h-full">
                                <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden h-full">
                                    <CardContent className="p-6 flex flex-col gap-4 h-full">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50 text-indigo-600 shrink-0">
                                                <User size={18} />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-lg font-semibold text-slate-800 tracking-tight">
                                                    Mahasiswa
                                                </p>
                                                <p className="text-sm font-medium text-slate-400">
                                                    Snapshot data pengaju.
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/40 p-4">
                                            <Avatar className="h-10 w-10 ring-2 ring-slate-100">
                                                <AvatarFallback className="bg-linear-to-br from-indigo-500 to-pink-500 text-white font-bold text-[10px]">
                                                    {getInitials(
                                                        mahasiswa?.namaMahasiswa
                                                    )}
                                                </AvatarFallback>
                                            </Avatar>
                                            <div className="min-w-0">
                                                <p className="text-sm font-bold text-slate-800 truncate">
                                                    {mahasiswa?.namaMahasiswa ??
                                                        "-"}
                                                </p>
                                                <p className="text-[11px] font-semibold text-slate-400 truncate">
                                                    {mahasiswa?.email ?? "-"}
                                                </p>
                                            </div>
                                        </div>

                                        <KeyValueGrid
                                            columns={1}
                                            items={[
                                                {
                                                    label: "NIM",
                                                    value: mahasiswa?.nim ?? "-",
                                                },
                                                {
                                                    label: "Jenis Kelamin",
                                                    value:
                                                        mahasiswa?.jenisKelamin ??
                                                        "-",
                                                },
                                            ]}
                                        />
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="lg:col-span-4 h-full">
                                <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden h-full">
                                    <CardContent className="p-6 flex flex-col gap-4 h-full">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-teal-50 text-teal-600 shrink-0">
                                                <FileCheck2 size={18} />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-lg font-semibold text-slate-800 tracking-tight">
                                                    Informasi Izin
                                                </p>
                                                <p className="text-sm font-medium text-slate-400">
                                                    Periode dan keterangan pengajuan.
                                                </p>
                                            </div>
                                        </div>

                                        <KeyValueGrid
                                            items={[
                                                {
                                                    label: "Jenis Izin",
                                                    span: 2,
                                                    value: detail.jenisIjin,
                                                },

                                                {
                                                    label: "Keterangan",
                                                    span: 2,
                                                    value: detail.keterangan || "-",
                                                },
                                                {
                                                    label: "Periode",
                                                    span: 2,
                                                    value: `${formatDateId(
                                                        detail.ijinMulai
                                                    )} → ${formatDateId(
                                                        detail.ijinBerakhir
                                                    )}`,
                                                },
                                            ]}
                                        />
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="lg:col-span-4 h-full">
                                <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden h-full">
                                    <CardContent className="p-6 flex flex-col gap-4 h-full">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-emerald-50 text-emerald-600 shrink-0">
                                                <ShieldCheck size={18} />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-lg font-semibold text-slate-800 tracking-tight">
                                                    Status & Approval
                                                </p>
                                                <p className="text-sm font-medium text-slate-400">
                                                    Catatan verifikasi dan audit.
                                                </p>
                                            </div>
                                        </div>

                                        <KeyValueGrid
                                            items={[
                                                {
                                                    label: "Status",
                                                    value: (
                                                        <IzinStatusBadge
                                                            status={detail.status}
                                                            className="pointer-events-none"
                                                        />
                                                    ),
                                                },
                                                {
                                                    label: "Approved At",
                                                    value: formatDateTimeId(
                                                        detail.approvedAt
                                                    ),
                                                },
                                                {
                                                    label: "Approved By",
                                                    value: approvedByName,
                                                },
                                                {
                                                    label: "Created At",
                                                    value: formatDateTimeId(
                                                        detail.createdAt
                                                    ),
                                                },
                                                {
                                                    label: "Updated At",
                                                    value: formatDateTimeId(
                                                        detail.updatedAt
                                                    ),
                                                },
                                                {
                                                    label: "Created By",
                                                    value:
                                                        detail.createdByName ||
                                                        detail.createdBy,
                                                },
                                            ]}
                                        />
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="lg:col-span-12">
                                <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden">
                                    <CardContent className="p-6 flex flex-col gap-4">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50 text-indigo-600 shrink-0">
                                                <Paperclip size={18} />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-lg font-semibold text-slate-800 tracking-tight">
                                                    Lampiran
                                                </p>
                                                <p className="text-sm font-medium text-slate-400">
                                                    Dokumen pendukung pengajuan izin.
                                                </p>
                                            </div>
                                        </div>

                                        {detail.lampiranLink ? (
                                            <div className="rounded-xl border border-slate-100 bg-slate-50/40 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                                                <div className="min-w-0">
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                                        Link
                                                    </p>
                                                    <p className="mt-1 text-sm font-semibold text-slate-700 break-all">
                                                        {detail.lampiranLink}
                                                    </p>
                                                </div>
                                                <Button
                                                    asChild
                                                    variant="outline"
                                                    className="rounded-xl border-slate-100 text-slate-700 font-bold text-xs h-10 gap-2 hover:bg-slate-50 w-fit"
                                                >
                                                    <a
                                                        href={detail.lampiranLink}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                    >
                                                        <Paperclip size={16} />
                                                        Buka Lampiran
                                                    </a>
                                                </Button>
                                            </div>
                                        ) : (
                                            <div className="rounded-xl border border-slate-100 bg-slate-50/40 p-6 text-center">
                                                <p className="text-sm font-semibold text-slate-500">
                                                    Tidak ada lampiran.
                                                </p>
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </div>

                            {detail.status === "Menunggu" ? (
                                <div className="lg:col-span-12">
                                    <AdminDecisionPanel id={detail.id} />
                                </div>
                            ) : null}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

