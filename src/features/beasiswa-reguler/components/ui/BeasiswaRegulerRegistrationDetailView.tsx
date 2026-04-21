"use client";

import {
    ArrowLeft,
    Building2,
    Calendar,
    FileText,
    GraduationCap,
    MapPin,
    Printer,
    ShieldCheck,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type {
    ApprovedBySnapshot,
    BeasiswaRegulerRegistrationDetail,
    MahasiswaSnapshot,
} from "../../types";
import { cn } from "@/lib/utils";
import { formatDateId, formatDateTimeId, safeJsonParse } from "../../utils/format";
import { DUMMY_SCHEDULE_ITEMS } from "../../data/dummyScheduleItems";
import { KeyValueGrid } from "./KeyValueGrid";
import { RegistrationDocumentList } from "./RegistrationDocumentList";
import { RegistrationStatusBadge } from "./RegistrationStatusBadge";
import { StudentProfileCard } from "./StudentProfileCard";

interface BeasiswaRegulerRegistrationDetailViewProps {
    detail: BeasiswaRegulerRegistrationDetail;
}

function StatusHint({
    status,
    alasanPenolakan,
}: {
    status: BeasiswaRegulerRegistrationDetail["status"];
    alasanPenolakan: string | null;
}) {
    if (status === "Rejected") {
        return (
            <div className="rounded-xl border border-red-100 bg-red-50 p-4 dark:border-red-500/20 dark:bg-red-500/10">
                <p className="text-[10px] font-black uppercase tracking-widest text-red-600 dark:text-red-300">
                    Alasan Penolakan
                </p>
                <p className="mt-1 text-sm font-semibold text-red-700 dark:text-red-200">
                    {alasanPenolakan || "Tidak ada catatan."}
                </p>
            </div>
        );
    }

    if (status === "Pending") {
        return (
            <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-blue-500/20 dark:bg-blue-500/10">
                <p className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-300">
                    Menunggu Verifikasi
                </p>
                <p className="mt-1 text-sm font-semibold text-blue-700 dark:text-blue-200">
                    Pengajuan masih diproses. Pastikan dokumen sudah lengkap.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/10">
            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-300">
                Terverifikasi
            </p>
            <p className="mt-1 text-sm font-semibold text-emerald-700 dark:text-emerald-200">
                Pengajuan disetujui dan tercatat sebagai penerima beasiswa.
            </p>
        </div>
    );
}

export function BeasiswaRegulerRegistrationDetailView({
    detail,
}: BeasiswaRegulerRegistrationDetailViewProps) {
    const mahasiswa = safeJsonParse<MahasiswaSnapshot>(detail.dataMahasiswa);
    const scheduleItems = DUMMY_SCHEDULE_ITEMS;
    const displayItems = scheduleItems.slice(0, 3);
    const approvedBy = safeJsonParse<ApprovedBySnapshot>(detail.dataApprovedBy);
    const router = useRouter();
    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                <div className="flex items-center justify-between gap-3">
                    <Button
                        asChild
                        variant="ghost"
                        className="text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 -ml-2 w-fit dark:text-slate-300 dark:hover:text-indigo-300 dark:hover:bg-indigo-500/10"
                    >
                        <Button                                 
                            variant="ghost"
                            onClick={() => router.back()}
                            className="text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 -ml-2 w-fit">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Kembali
                        </Button>
                    </Button>

                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => window.print()}
                            className="border-slate-100 text-slate-700 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
                        >
                            <Printer size={16} />
                            Print
                        </Button>
                    </div>
                </div>

                <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden dark:border-slate-800/60 dark:bg-slate-950/30">
                    <CardContent className="p-6">
                        {/* Header: title block + badges */}
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                            <div className="flex items-start gap-4 min-w-0 flex-1">
                                <div className="h-14 w-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100 shrink-0 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/20">
                                    <GraduationCap className="h-7 w-7" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                        Detail Pendaftaran
                                    </p>
                                    <h1 className="mt-1 text-2xl md:text-3xl font-black text-slate-800 tracking-tight dark:text-slate-100">
                                        {mahasiswa?.namaMahasiswa ?? "-"}
                                    </h1>
                                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-slate-500 dark:text-slate-300">
                                        <span className="inline-flex items-center gap-2">
                                            <Building2 size={16} className="shrink-0" />
                                            {detail.namaBeasiswa}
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
                                    <RegistrationStatusBadge status={detail.status} />
                                    <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-slate-50 text-slate-600 px-3 py-1 rounded-full ring-1 ring-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800">
                                        {detail.tipeBeasiswa}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-200 dark:ring-indigo-500/20">
                                        Periode {detail.periode}
                                    </span>
                                </div>
                                <StatusHint
                                    status={detail.status}
                                    alasanPenolakan={detail.alasanPenolakan}
                                />
                            </div>

                        </div>

                        <Separator className="my-6" />

                        {/* Bento grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                            {/* Row 1: 3 cards, same height */}
                            <div className="lg:col-span-4 h-full">
                                <StudentProfileCard
                                    className="h-full"
                                    mahasiswa={mahasiswa}
                                    ipk={detail.ipk}
                                    jumlahSks={detail.jumlahSks}
                                />
                            </div>

                            <div className="lg:col-span-4 h-full">
                                <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden h-full dark:border-slate-800/60 dark:bg-slate-950/30">
                                    <CardContent className="p-6 flex flex-col gap-4 h-full">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50 text-indigo-600 shrink-0 dark:bg-indigo-500/10 dark:text-indigo-300">
                                                <Building2 size={18} />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-lg font-semibold text-slate-800 tracking-tight dark:text-slate-100">
                                                    Informasi Beasiswa
                                                </p>
                                                <p className="text-sm font-medium text-slate-400 dark:text-slate-500">
                                                    Ringkasan program & periode.
                                                </p>
                                            </div>
                                        </div>

                                        <KeyValueGrid
                                            items={[
                                                { label: "Nama Beasiswa", value: detail.namaBeasiswa },
                                                { label: "Penyelenggara", value: detail.penyelenggara },
                                                { label: "Tahun Akademik", value: detail.tahunAkademik },
                                                { label: "Masa Beasiswa", value: detail.masaBeasiswa },
                                                {
                                                    label: "Rentang Semester",
                                                    value: `Semester ${detail.mulaiSemester} - ${detail.selesaiSemester}`,
                                                },
                                                { label: "Tahun", value: detail.tahun },
                                            ]}
                                        />
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="lg:col-span-4 h-full">
                                <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden h-full dark:border-slate-800/60 dark:bg-slate-950/30">
                                    <CardContent className="p-6 flex flex-col gap-4 h-full">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-emerald-50 text-emerald-600 shrink-0 dark:bg-emerald-500/10 dark:text-emerald-300">
                                                <ShieldCheck size={18} />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-lg font-semibold text-slate-800 tracking-tight dark:text-slate-100">
                                                    Status & Approval
                                                </p>
                                                <p className="text-sm font-medium text-slate-400 dark:text-slate-500">
                                                    Catatan verifikasi dan audit.
                                                </p>
                                            </div>
                                        </div>

                                        <KeyValueGrid
                                            items={[
                                                {
                                                    label: "Status",
                                                    value: (
                                                        <RegistrationStatusBadge
                                                            status={detail.status}
                                                            className="pointer-events-none"
                                                        />
                                                    ),
                                                },
                                                {
                                                    label: "Approved At",
                                                    value: formatDateTimeId(detail.approvedAt),
                                                },
                                                {
                                                    label: "Approved By",
                                                    value:
                                                        approvedBy?.nama ??
                                                        detail.approvedBy ??
                                                        "-",
                                                },
                                                {
                                                    label: "Created At",
                                                    value: formatDateTimeId(detail.createdAt),
                                                },
                                                {
                                                    label: "Updated At",
                                                    value: formatDateTimeId(detail.updatedAt),
                                                },
                                                {
                                                    label: "Created By",
                                                    value: detail.createdByName || detail.createdBy,
                                                },
                                            ]}
                                        />
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="lg:col-span-6 h-full">
                                <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden h-full dark:border-slate-800/60 dark:bg-slate-950/30">
                                    <CardContent className="p-6 flex flex-col gap-4 h-full">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50 text-indigo-600 shrink-0 dark:bg-indigo-500/10 dark:text-indigo-300">
                                                <FileText size={18} />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-lg font-semibold text-slate-800 tracking-tight dark:text-slate-100">
                                                    Dokumen
                                                </p>
                                                <p className="text-sm font-medium text-slate-400 dark:text-slate-500">
                                                    Lampiran dan berkas persyaratan.
                                                </p>
                                            </div>
                                        </div>

                                        <RegistrationDocumentList
                                            documents={detail.documents}
                                            primaryAttachmentUrl={detail.linkLampiran}
                                        />
                                    </CardContent>
                                </Card>
                            </div>

                            {/* Timeline Section */}
                            <div className="lg:col-span-6 h-full">
                                <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden h-full dark:border-slate-800/60 dark:bg-slate-950/30">
                                    <CardContent className="p-6 flex flex-col gap-4 h-full">
                                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">
                                    Garis Waktu Jadwal
                                    </h3>
                                    <div className="space-y-6">
                                    {displayItems.map((item, index) => (
                                        <div key={index} className="flex gap-4 group">
                                        {/* Left Indicator - Aligned with Title */}
                                        <div className="flex flex-col items-center pt-1.5">
                                            <div
                                            className={cn(
                                                "w-2 h-2 rounded-full ring-4 ring-white shadow-sm z-10",
                                                item.color,
                                                item.status === "Sedang Berlangsung" && "animate-pulse",
                                            )}
                                            />
                                            {index !== displayItems.length - 1 && (
                                            <div className="w-0.5 h-full bg-slate-100 mt-1" />
                                            )}
                                        </div>

                                        {/* Content Box */}
                                        <div className="flex-1 min-w-0 pb-6">
                                            <div className="flex items-start justify-between gap-4">
                                            {/* Title and Icon */}
                                            <div className="flex items-start gap-2 flex-1 min-w-0">
                                                <div className="space-y-1">
                                                <h4
                                                    className={cn(
                                                    "text-sm font-semibold tracking-tight transition-colors truncate",
                                                    item.status === "Sedang Berlangsung"
                                                        ? "text-indigo-600"
                                                        : "text-slate-800",
                                                    )}
                                                >
                                                    {item.title}
                                                </h4>
                                                <div className="flex flex-col gap-0.5 min-w-0">
                                                    <div className="flex items-center gap-1 text-[11px] font-medium text-slate-400">
                                                    <MapPin
                                                        size={10}
                                                        className="text-slate-300 shrink-0"
                                                    />
                                                    <span className="truncate">{item.location}</span>
                                                    </div>
                                                    <div className="text-[10px] font-semibold text-slate-300 px-[14px] truncate">
                                                    {item.teacher}
                                                    </div>
                                                </div>
                                                </div>
                                            </div>
                                            <div
                                                className={cn(
                                                "relative p-2 rounded-xl transition-all shrink-0 flex items-center justify-center",
                                                item.lightColor,
                                                item.iconColor,
                                                )}
                                            >
                                                <item.icon size={20} />
                                            </div>

                                            {/* Time and Duration (Right) */}
                                            <div className="text-right shrink-0">
                                                <p className="text-[11px] font-black text-slate-800 tabular-nums">
                                                {item.time}
                                                </p>
                                                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                                                {item.duration}
                                                </p>
                                                {item.status === "Sedang Berlangsung" && (
                                                <span className="inline-block mt-1 text-[8px] font-black uppercase tracking-widest text-teal-600 bg-teal-50 px-1.5 py-0.5 rounded-full">
                                                    Sekarang
                                                </span>
                                                )}
                                            </div>
                                            </div>
                                        </div>
                                        </div>
                                    ))}
                                    </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

