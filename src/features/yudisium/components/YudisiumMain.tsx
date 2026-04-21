"use client";

import * as React from "react";
import {
    GraduationCap,
    FileText,
    CheckCircle2,
    Clock,
    User,
    Phone,
    Mail,
    MapPin,
    BookOpen,
    Award,
    Upload,
    ExternalLink,
    AlertCircle,
    RotateCcw,
    Loader2,
    ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { TableRequirement } from "./TableRequirement";
import { ModalFormAjukanYudisium } from "./ModalFormAjukanYudisium";
import { ModalFormUploadSyarat } from "./ModalFormUploadSyarat";
import type { YudisiumSyaratItem } from "../types";

// ========================
// DUMMY DATA
// ========================

const DUMMY_STATUS = {
    status: 1, // 0=belum ajukan, 1=diterima/upload, 2=diproses, 3=selesai
    message: "Pengajuan Anda Diterima! Harap lengkapi dokumen berikut.",
    linkTranskripSementara: "https://example.com/transkrip-sementara.pdf",
    dosenPa: "Dr. Ir. Hendra Kusuma, M.Sc.",
    toeflScore: "550",
    tempatLahir: "Surabaya",
    tanggalLahir: "2001-08-15",
    noHp: "081234567890",
    email: "mahasiswa@student.univ.ac.id",
    alamatKtp: "Jl. Raya Darmo No. 45, Surabaya, Jawa Timur 60265",
    alamatDomisili: "Jl. Keputih Tegal No. 12, Sukolilo, Surabaya 60111",
    target: "sarjana",
};

const DUMMY_SYARAT_LIST: YudisiumSyaratItem[] = [
    {
        idYudisiumSyarat: 1,
        idTahunYudisium: 1,
        nomor: 1,
        namaSyarat: "Transkrip Nilai (Legalisir)",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 1,
        linkFile: "https://example.com/transkrip.pdf",
        idMahasiswaYudisiumSyarat: 101,
    },
    {
        idYudisiumSyarat: 2,
        idTahunYudisium: 1,
        nomor: 2,
        namaSyarat: "Sertifikat TOEFL / EPT",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 1,
        linkFile: "https://example.com/toefl.pdf",
        idMahasiswaYudisiumSyarat: 102,
    },
    {
        idYudisiumSyarat: 3,
        idTahunYudisium: 1,
        nomor: 3,
        namaSyarat: "Kartu Tanda Mahasiswa (KTM)",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 2,
        linkFile: "https://example.com/ktm.pdf",
        idMahasiswaYudisiumSyarat: 103,
    },
    {
        idYudisiumSyarat: 4,
        idTahunYudisium: 1,
        nomor: 4,
        namaSyarat: "Surat Bebas Perpustakaan",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 3,
        idMahasiswaYudisiumSyarat: 104,
    },
    {
        idYudisiumSyarat: 5,
        idTahunYudisium: 1,
        nomor: 5,
        namaSyarat: "Surat Bebas Laboratorium",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 0,
    },
    {
        idYudisiumSyarat: 6,
        idTahunYudisium: 1,
        nomor: 6,
        namaSyarat: "Fotokopi Ijazah SMA / Sederajat",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 0,
    },
    {
        idYudisiumSyarat: 7,
        idTahunYudisium: 1,
        nomor: 7,
        namaSyarat: "Pas Foto 3x4 Background Merah",
        jenis: 0,
        tahunAkademik: 20241,
        statusUpload: 0,
    },
    {
        idYudisiumSyarat: 8,
        idTahunYudisium: 1,
        nomor: 8,
        namaSyarat: "Surat Keterangan Lulus (SKL)",
        jenis: 0,
        tahunAkademik: 20241,
        statusUpload: 0,
    },
    {
        idYudisiumSyarat: 9,
        idTahunYudisium: 1,
        nomor: 9,
        namaSyarat: "Bukti Pembayaran UKT Terakhir",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 1,
        linkFile: "https://example.com/ukt.pdf",
        idMahasiswaYudisiumSyarat: 105,
    },
    {
        idYudisiumSyarat: 10,
        idTahunYudisium: 1,
        nomor: 10,
        namaSyarat: "Sertifikat Kredit Point Kemahasiswaan",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 0,
    },
    {
        idYudisiumSyarat: 11,
        idTahunYudisium: 1,
        nomor: 11,
        namaSyarat: "Lembar Persetujuan Dosen Pembimbing",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 3,
        idMahasiswaYudisiumSyarat: 106,
    },
    {
        idYudisiumSyarat: 12,
        idTahunYudisium: 1,
        nomor: 12,
        namaSyarat: "Biodata Mahasiswa yang Telah Ditandatangani",
        jenis: 0,
        tahunAkademik: 20241,
        statusUpload: 0,
    },
    {
        idYudisiumSyarat: 13,
        idTahunYudisium: 1,
        nomor: 13,
        namaSyarat: "Sertifikat Seminar Internasional / Publikasi",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 1,
        linkFile: "https://example.com/seminar.pdf",
        idMahasiswaYudisiumSyarat: 107,
    },
    {
        idYudisiumSyarat: 14,
        idTahunYudisium: 1,
        nomor: 14,
        namaSyarat: "Surat Bebas Keuangan",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 0,
    },
    {
        idYudisiumSyarat: 15,
        idTahunYudisium: 1,
        nomor: 15,
        namaSyarat: "Naskah Skripsi / Tugas Akhir (Final)",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 2,
        linkFile: "https://example.com/skripsi.pdf",
        idMahasiswaYudisiumSyarat: 108,
    },
    {
        idYudisiumSyarat: 16,
        idTahunYudisium: 1,
        nomor: 16,
        namaSyarat: "Surat Pernyataan Keaslian Karya",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 0,
    },
    {
        idYudisiumSyarat: 17,
        idTahunYudisium: 1,
        nomor: 17,
        namaSyarat: "Lembar Pengesahan Dosen Penguji",
        jenis: 0,
        tahunAkademik: 20241,
        statusUpload: 0,
    },
    {
        idYudisiumSyarat: 18,
        idTahunYudisium: 1,
        nomor: 18,
        namaSyarat: "Sertifikat Magang / KKN",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 1,
        linkFile: "https://example.com/magang.pdf",
        idMahasiswaYudisiumSyarat: 109,
    },
    {
        idYudisiumSyarat: 19,
        idTahunYudisium: 1,
        nomor: 19,
        namaSyarat: "Fotokopi Akta Kelahiran",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 1,
        linkFile: "https://example.com/akta.pdf",
        idMahasiswaYudisiumSyarat: 110,
    },
    {
        idYudisiumSyarat: 20,
        idTahunYudisium: 1,
        nomor: 20,
        namaSyarat: "Surat Rekomendasi Dosen PA",
        jenis: 1,
        tahunAkademik: 20241,
        statusUpload: 0,
    },
];

// ========================
// HELPERS
// ========================

type YudisiumStatus = {
    status: number;
    message: string;
    linkTranskripSementara?: string;
    dosenPa?: string;
    toeflScore?: string;
    tempatLahir?: string;
    tanggalLahir?: string;
    noHp?: string;
    email?: string;
    alamatKtp?: string;
    alamatDomisili?: string;
    target?: string;
};

function getProgressStats(list: YudisiumSyaratItem[]) {
    const total = list.length;
    const diterima = list.filter((d) => d.statusUpload === 1).length;
    const review = list.filter((d) => d.statusUpload === 3).length;
    const reupload = list.filter((d) => d.statusUpload === 2).length;
    const belum = list.filter((d) => d.statusUpload === 0 && d.jenis !== 0).length;
    const manual = list.filter((d) => d.jenis === 0).length;
    return { total, diterima, review, reupload, belum, manual };
}

// ========================
// SUB-COMPONENTS
// ========================

interface InfoRowProps {
    icon: React.ElementType;
    label: string;
    value?: string;
    iconBg: string;
    iconColor: string;
}

function InfoRow({ icon: Icon, label, value, iconBg, iconColor }: InfoRowProps) {
    return (
        <div className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-all">
            <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0", iconBg)}>
                <Icon className={cn("h-4 w-4", iconColor)} />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</p>
                <p className="text-sm font-semibold text-slate-800 mt-0.5 leading-snug">
                    {value ?? <span className="text-slate-300">—</span>}
                </p>
            </div>
        </div>
    );
}

interface ProgressStatProps {
    label: string;
    value: number;
    total: number;
    color: string;
    bg: string;
}

function ProgressStat({ label, value, total, color, bg }: ProgressStatProps) {
    const pct = total > 0 ? Math.round((value / total) * 100) : 0;
    return (
        <div className="space-y-1.5">
            <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</span>
                <span className="text-sm font-black text-slate-800 tabular-nums">{value}</span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                    className={cn("h-full rounded-full transition-all duration-700", color)}
                    style={{ width: `${pct}%` }}
                />
            </div>
        </div>
    );
}

// ========================
// STATUS VIEWS
// ========================

function BelumAjukanView({
    status,
    onOpenModal,
    isLoading,
}: {
    status: YudisiumStatus;
    onOpenModal: () => void;
    isLoading: boolean;
}) {
    return (
        <div className="flex h-[calc(100vh-240px)] w-full items-center justify-center">
            <div className="flex flex-col items-center gap-8 max-w-sm text-center">
                <div className="relative">
                    <div className="w-32 h-32 rounded-full bg-indigo-50 flex items-center justify-center shadow-inner">
                        <GraduationCap className="h-16 w-16 text-indigo-200" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center">
                        <AlertCircle className="h-5 w-5 text-amber-500" />
                    </div>
                </div>
                <div>
                    <h2 className="text-lg font-black text-slate-800 tracking-tight mb-2">
                        Belum Mengajukan Yudisium
                    </h2>
                    <p className="text-sm font-medium text-slate-400 leading-relaxed">
                        {status.message || "Anda belum mengajukan yudisium. Pastikan semua persyaratan akademik telah terpenuhi sebelum mengajukan."}
                    </p>
                </div>
                <Button
                    onClick={onOpenModal}
                    disabled={isLoading}
                    className="bg-indigo-600 hover:bg-indigo-700 h-11 px-8 rounded-xl font-semibold"
                >
                    {isLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                        <>
                            <GraduationCap className="h-4 w-4 mr-2" />
                            Ajukan Yudisium
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
}

function DiprosesView({ status }: { status: YudisiumStatus }) {
    return (
        <div className="flex h-[calc(100vh-240px)] w-full items-center justify-center">
            <div className="flex flex-col items-center gap-8 max-w-sm text-center">
                <div className="relative">
                    <div className="w-32 h-32 rounded-full bg-amber-50 flex items-center justify-center shadow-inner">
                        <Clock className="h-16 w-16 text-amber-200" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center">
                        <Loader2 className="h-5 w-5 text-amber-500 animate-spin" />
                    </div>
                </div>
                <div>
                    <h2 className="text-lg font-black text-slate-800 tracking-tight mb-2">
                        Pengajuan Sedang Diproses
                    </h2>
                    <p className="text-sm font-medium text-slate-400 leading-relaxed">
                        {status.message || "Pengajuan yudisium Anda sedang ditinjau oleh bagian akademik. Harap tunggu konfirmasi selanjutnya."}
                    </p>
                </div>
                <div className="w-full max-w-xs">
                    <div className="rounded-xl border border-amber-100 bg-amber-50 p-4 text-sm text-amber-700 font-medium flex items-center gap-3">
                        <Clock className="h-4 w-4 shrink-0 text-amber-500" />
                        Estimasi 1–3 hari kerja
                    </div>
                </div>
            </div>
        </div>
    );
}

function SelesaiView({ status }: { status: YudisiumStatus }) {
    return (
        <div className="flex h-[calc(100vh-240px)] w-full items-center justify-center">
            <div className="flex flex-col items-center gap-8 max-w-sm text-center">
                <div className="relative">
                    <div className="w-32 h-32 rounded-full bg-green-50 flex items-center justify-center shadow-inner">
                        <CheckCircle2 className="h-16 w-16 text-green-300" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center">
                        <Award className="h-5 w-5 text-green-500" />
                    </div>
                </div>
                <div>
                    <h2 className="text-lg font-black text-slate-800 tracking-tight mb-2">
                        Yudisium Berhasil!
                    </h2>
                    <p className="text-sm font-medium text-slate-400 leading-relaxed">
                        {status.message || "Selamat! Proses yudisium Anda telah selesai dan disetujui oleh pihak akademik."}
                    </p>
                </div>
                {status.linkTranskripSementara && (
                    <a
                        href={status.linkTranskripSementara}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-6 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors"
                    >
                        <ExternalLink className="h-4 w-4" />
                        Unduh Transkrip Sementara
                    </a>
                )}
            </div>
        </div>
    );
}

// ========================
// MAIN COMPONENT
// ========================

export function YudisiumMain() {
    const [status] = React.useState<YudisiumStatus>(DUMMY_STATUS);
    const [syaratList] = React.useState<YudisiumSyaratItem[]>(DUMMY_SYARAT_LIST);

    const [modalAjukanOpen, setModalAjukanOpen] = React.useState(false);
    const [modalUploadOpen, setModalUploadOpen] = React.useState(false);
    const [selectedSyarat, setSelectedSyarat] = React.useState<{
        id: number;
        tahunAkademik: number;
        title: string;
        statusUpload: number;
        idMahasiswaYudisiumSyarat?: number;
    } | null>(null);
    const [uploadFile, setUploadFile] = React.useState<File | null>(null);
    const [loadingSubmission] = React.useState(false);
    const [loadingUpload] = React.useState(false);

    const handleUploadClick = (id: number) => {
        const item = syaratList.find((d) => d.idYudisiumSyarat === id);
        if (item) {
            setSelectedSyarat({
                id: item.idYudisiumSyarat,
                tahunAkademik: item.tahunAkademik,
                title: item.namaSyarat,
                statusUpload: item.statusUpload,
                idMahasiswaYudisiumSyarat: item.idMahasiswaYudisiumSyarat,
            });
            setUploadFile(null);
            setModalUploadOpen(true);
        }
    };

    const handleUploadSubmit = async () => {
        // Dummy submit — no real API call
        await new Promise((resolve) => setTimeout(resolve, 800));
        setModalUploadOpen(false);
        setSelectedSyarat(null);
        setUploadFile(null);
    };

    const handleRegist = async () => {
        await new Promise((resolve) => setTimeout(resolve, 800));
    };

    const stats = getProgressStats(syaratList);

    // ── Status: 0 (Belum Ajukan)
    if (status.status === 0) {
        return (
            <>
                <BelumAjukanView
                    status={status}
                    onOpenModal={() => setModalAjukanOpen(true)}
                    isLoading={loadingSubmission}
                />
                <ModalFormAjukanYudisium
                    open={modalAjukanOpen}
                    onOpenChange={setModalAjukanOpen}
                    onSubmit={handleRegist}
                    isPending={loadingSubmission}
                    data={{
                        dosenPa: status.dosenPa,
                        toeflScore: status.toeflScore,
                        tempatLahir: status.tempatLahir,
                        tanggalLahir: status.tanggalLahir,
                        noHp: status.noHp,
                        email: status.email,
                        alamatKtp: status.alamatKtp,
                        alamatDomisili: status.alamatDomisili,
                        target: status.target,
                    }}
                />
            </>
        );
    }

    // ── Status: 2 (Sedang Diproses)
    if (status.status === 2) {
        return <DiprosesView status={status} />;
    }

    // ── Status: 3 (Selesai)
    if (status.status === 3) {
        return <SelesaiView status={status} />;
    }

    // ── Status: 1 (Diterima — Upload Dokumen)
    return (
        <div className="space-y-4">
            {/* ── Info Banner */}
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-4 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center bg-indigo-100 shadow-inner shrink-0 mt-0.5">
                    <AlertCircle className="h-4 w-4 text-indigo-600" />
                </div>
                <div className="flex-1">
                    <p className="text-sm font-semibold text-indigo-800">
                        Pengajuan Diterima — Lengkapi Dokumen
                    </p>
                    <p className="text-xs font-medium text-indigo-500 mt-0.5 leading-relaxed">
                        Harap unggah setiap dokumen yang diperlukan. Dokumen bertipe <strong>Manual</strong> dapat dikonfirmasikan langsung ke bagian administrasi.
                    </p>
                </div>
            </div>

            {/* ── Top Grid: Student Info + Progress */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Student Info Card */}
                <div className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-hidden">
                    <div className="p-6 pb-4 flex items-center gap-3 border-b border-slate-50">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50">
                            <User className="h-5 w-5 text-indigo-600" />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-slate-800 tracking-tight">
                                Data Mahasiswa
                            </h2>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Informasi Pribadi
                            </p>
                        </div>
                    </div>
                    <div className="p-6 space-y-3">
                        <InfoRow
                            icon={BookOpen}
                            label="Dosen PA"
                            value={status.dosenPa}
                            iconBg="bg-indigo-50"
                            iconColor="text-indigo-600"
                        />
                        <InfoRow
                            icon={Award}
                            label="Skor TOEFL"
                            value={status.toeflScore}
                            iconBg="bg-teal-50"
                            iconColor="text-teal-600"
                        />
                        <InfoRow
                            icon={MapPin}
                            label="Tempat / Tanggal Lahir"
                            value={
                                status.tempatLahir && status.tanggalLahir
                                    ? `${status.tempatLahir}, ${status.tanggalLahir}`
                                    : status.tempatLahir
                            }
                            iconBg="bg-pink-50"
                            iconColor="text-pink-600"
                        />
                        <InfoRow
                            icon={Phone}
                            label="Nomor HP"
                            value={status.noHp}
                            iconBg="bg-amber-50"
                            iconColor="text-amber-600"
                        />
                        <InfoRow
                            icon={Mail}
                            label="Email"
                            value={status.email}
                            iconBg="bg-sky-50"
                            iconColor="text-sky-600"
                        />
                    </div>
                </div>

                {/* Progress Card */}
                <div className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-hidden">
                    <div className="p-6 pb-4 flex items-center gap-3 border-b border-slate-50">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-green-50">
                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-slate-800 tracking-tight">
                                Progress Dokumen
                            </h2>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Status Kelengkapan
                            </p>
                        </div>
                    </div>
                    <div className="p-6 space-y-4">
                        {/* Big stat */}
                        <div className="flex items-end gap-2">
                            <span className="text-4xl font-black text-slate-800 tracking-tighter tabular-nums">
                                {stats.diterima}
                            </span>
                            <span className="text-lg font-semibold text-slate-300 mb-0.5">
                                / {stats.total}
                            </span>
                            <Badge className="mb-1 ml-1 bg-green-50 text-green-700 border-none font-semibold text-[10px]">
                                Diterima
                            </Badge>
                        </div>
                        <div className="space-y-3">
                            <ProgressStat
                                label="Diterima"
                                value={stats.diterima}
                                total={stats.total}
                                color="bg-green-400"
                                bg="bg-green-50"
                            />
                            <ProgressStat
                                label="Review"
                                value={stats.review}
                                total={stats.total}
                                color="bg-sky-400"
                                bg="bg-sky-50"
                            />
                            <ProgressStat
                                label="Re-Upload"
                                value={stats.reupload}
                                total={stats.total}
                                color="bg-amber-400"
                                bg="bg-amber-50"
                            />
                            <ProgressStat
                                label="Belum Upload"
                                value={stats.belum}
                                total={stats.total}
                                color="bg-slate-300"
                                bg="bg-slate-50"
                            />
                        </div>

                        {/* Legend chips */}
                        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-50">
                            <StatusChip color="bg-green-400" label="Diterima" />
                            <StatusChip color="bg-sky-400" label="Review" />
                            <StatusChip color="bg-amber-400" label="Re-Upload" />
                            <StatusChip color="bg-slate-200" label="Belum Upload" />
                            <StatusChip color="bg-slate-500" label="Manual" />
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Requirements Table */}
            <div className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-hidden">
                <div className="p-6 pb-4 flex items-center justify-between border-b border-slate-50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-amber-50">
                            <FileText className="h-5 w-5 text-amber-600" />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-slate-800 tracking-tight">
                                Daftar Persyaratan
                            </h2>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                Dokumen yang Harus Dilengkapi
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-slate-400">
                            {stats.total} dokumen total
                        </span>
                        <ChevronRight className="h-4 w-4 text-slate-300" />
                    </div>
                </div>
                <div className="p-6">
                    <TableRequirement
                        data={syaratList}
                        onUploadClick={handleUploadClick}
                    />
                </div>
            </div>

            {/* Modals */}
            <ModalFormUploadSyarat
                open={modalUploadOpen}
                onOpenChange={setModalUploadOpen}
                title={selectedSyarat?.title ?? ""}
                file={uploadFile}
                onFileChange={setUploadFile}
                onSubmit={handleUploadSubmit}
                isPending={loadingUpload}
            />
        </div>
    );
}

function StatusChip({ color, label }: { color: string; label: string }) {
    return (
        <div className="flex items-center gap-1.5 rounded-full border border-slate-100 bg-slate-50 px-2.5 py-1">
            <div className={cn("w-2 h-2 rounded-full", color)} />
            <span className="text-[10px] font-semibold text-slate-500">{label}</span>
        </div>
    );
}
