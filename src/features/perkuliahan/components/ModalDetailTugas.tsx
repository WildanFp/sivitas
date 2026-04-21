"use client";

import * as React from "react";
import {
    Dialog,
    DialogContent,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FileText, Download, Users, Calendar, Clock, MapPin, User, FileUp, CheckCircle2, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { TugasMahasiswaItem } from "../types/tugas";

interface ModalDetailTugasProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    data: TugasMahasiswaItem | null;
    onUpload: () => void;
}

function formatDate(d?: string): string {
    if (!d) return "-";
    try {
        return new Date(d).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    } catch {
        return d;
    }
}

function getDeadlineStatus(target?: string): {
    isOverdue: boolean;
    text: string;
    color: string;
} {
    if (!target) return { isOverdue: false, text: "-", color: "text-slate-400" };

    const now = new Date();
    const deadline = new Date(target);
    const diffDays = Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
        return {
            isOverdue: true,
            text: `Terlewat ${Math.abs(diffDays)} hari`,
            color: "text-red-600",
        };
    }
    if (diffDays === 0) {
        return {
            isOverdue: false,
            text: "Hari ini",
            color: "text-amber-600",
        };
    }
    if (diffDays === 1) {
        return {
            isOverdue: false,
            text: "Besok",
            color: "text-amber-600",
        };
    }
    return {
        isOverdue: false,
        text: formatDate(target),
        color: "text-slate-600",
    };
}

export function ModalDetailTugas({
    open,
    onOpenChange,
    data,
    onUpload,
}: ModalDetailTugasProps) {
    if (!data) return null;

    const hasLaporan = !!data.linkFileLaporan;
    const isKelompok = (data.adakelompok ?? 0) === 1;
    const hasNilai = data.nilai != null;
    const deadlineStatus = getDeadlineStatus(data.targetSelesai);

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0 gap-0" showCloseButton={false}>
                {/* Header with gradient background */}
                <div className="relative bg-gradient-to-br from-indigo-500 to-indigo-600 px-6 py-6">
                    <button
                        onClick={() => onOpenChange(false)}
                        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                    >
                        <X size={18} />
                    </button>

                    <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                            <FileText className="text-white" size={28} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-white/20 border-white/30 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full">
                                    {data.kodeBlok ?? "Blok"}
                                </Badge>
                                {isKelompok && (
                                    <Badge className="bg-white/20 border-white/30 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1">
                                        <Users size={12} />
                                        Kelompok
                                    </Badge>
                                )}
                            </div>
                            <h2 className="text-xl font-black text-white tracking-tight">
                                {data.topikKuliah ?? "Tugas"}
                            </h2>
                            <p className="text-indigo-100 text-sm font-medium mt-1">
                                {data.jenisTugas ?? "Tugas Perkuliahan"}
                            </p>
                        </div>
                        {hasNilai && (
                            <div className="shrink-0 text-center">
                                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-lg">
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-green-600">Nilai</p>
                                        <p className="text-2xl font-black text-green-600 tracking-tighter leading-none">
                                            {data.nilai}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Quick Info Bar */}
                    <div className="flex flex-wrap gap-4">
                        <div className={cn(
                            "flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50",
                            deadlineStatus.isOverdue && "bg-red-50"
                        )}>
                            <Calendar size={18} className={cn(
                                "shrink-0",
                                deadlineStatus.isOverdue ? "text-red-500" : "text-indigo-500"
                            )} />
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Batas Waktu</p>
                                <p className={cn("text-sm font-semibold", deadlineStatus.color)}>
                                    {deadlineStatus.text}
                                    {data.jamTargetSelesai && (
                                        <span className="text-slate-400 text-xs ml-1">
                                            • {data.jamTargetSelesai}
                                        </span>
                                    )}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50">
                            {hasLaporan ? (
                                <>
                                    <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Status</p>
                                        <p className="text-sm font-semibold text-green-600">Sudah Dikumpulkan</p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <Clock size={18} className="text-amber-500 shrink-0" />
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Status</p>
                                        <p className="text-sm font-semibold text-amber-600">Belum Dikumpulkan</p>
                                    </div>
                                </>
                            )}
                        </div>

                        {isKelompok && data.kelompok && (
                            <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50">
                                <Users size={18} className="text-purple-500 shrink-0" />
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Anggota</p>
                                    <p className="text-sm font-semibold text-slate-700">{data.kelompok.length} Orang</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Instructions */}
                    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                        <h3 className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-3">
                            Instruksi Tugas
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-700">
                            {data.deskripsiTugas ?? "Tidak ada instruksi tambahan."}
                        </p>
                        {data.linkFile && (
                            <a
                                href={data.linkFile}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-100"
                            >
                                <Download size={16} />
                                Download Lampiran
                            </a>
                        )}
                    </section>

                    {/* Schedule */}
                    {data.jadwalKegiatan && data.jadwalKegiatan.length > 0 && (
                        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                            <h3 className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-4">
                                Jadwal Kegiatan
                            </h3>
                            <div className="space-y-3">
                                {data.jadwalKegiatan.map((d, i) => (
                                    <div
                                        key={i}
                                        className="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-4"
                                    >
                                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                            <Calendar size={16} className="text-indigo-500 shrink-0" />
                                            {d.tanggalDiskusi} • {d.jamMulai} - {d.jamSelesai}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <MapPin size={16} className="text-slate-400 shrink-0" />
                                            {d.namaLokasi}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <User size={16} className="text-slate-400 shrink-0" />
                                            {d.namaDosentutor}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Group Members */}
                    {isKelompok && data.kelompok && data.kelompok.length > 0 && (
                        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                            <h3 className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-4">
                                Anggota Kelompok
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {data.kelompok.map((d, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3"
                                    >
                                        {d.photo ? (
                                            <img
                                                src={d.photo}
                                                alt=""
                                                className="h-11 w-11 rounded-full object-cover ring-2 ring-white"
                                            />
                                        ) : (
                                            <div className="h-11 w-11 rounded-full bg-slate-200 flex items-center justify-center">
                                                <Users size={18} className="text-slate-400" />
                                            </div>
                                        )}
                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold text-sm text-slate-700 truncate">
                                                {d.namaMahasiswa}
                                            </p>
                                            <p className="text-xs text-slate-500">{d.nim}</p>
                                        </div>
                                        {d.nilai != null && (
                                            <span className="font-black text-green-600 text-sm bg-green-50 px-2.5 py-1 rounded-lg">
                                                {d.nilai}
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Submission Action */}
                    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                        <h3 className="text-[10px] font-black uppercase tracking-wider text-slate-400 mb-4">
                            Laporan {isKelompok ? "Kelompok" : "Individu"}
                        </h3>
                        <div className="flex flex-col sm:flex-row gap-3">
                            {hasLaporan ? (
                                <a
                                    href={data.linkFileLaporan}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700 transition-colors hover:bg-green-100"
                                >
                                    <FileText size={18} />
                                    Download Laporan
                                </a>
                            ) : (
                                <div className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-400">
                                    <FileUp size={18} />
                                    Belum ada file yang diupload
                                </div>
                            )}
                            <Button
                                onClick={onUpload}
                                className="flex-1 sm:flex-none h-11 bg-indigo-600 hover:bg-indigo-700 font-semibold px-6"
                            >
                                <FileUp size={18} className="mr-2" />
                                {hasLaporan ? "Ganti File" : "Upload Laporan"}
                            </Button>
                        </div>
                    </section>
                </div>
            </DialogContent>
        </Dialog>
    );
}
