"use client";

import React, { useMemo } from "react";
import {
    Download,
    FileText,
    Calendar,
    ClipboardList,
    Users,
    User,
    MapPin,
    Clock,
    Search,
    Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBlockFiles } from "@/features/blok/hooks/useBlok";
import { BlockFileMeta, BlockFiles } from "@/features/blok/types";
import { Loader2 } from "lucide-react";

interface BerkasSectionProps {
    idBlok: number;
}

interface SectionMeta {
    label: string;
    value: string;
}

interface SectionItem {
    key: string;
    filename: string;
    url?: string;
    updatedAt?: string;
    meta: SectionMeta[];
}

interface Section {
    key: string;
    title: string;
    description: string;
    icon: React.ElementType;
    items: SectionItem[];
}

const buildMeta = (item: BlockFileMeta): SectionMeta[] => {
    const meta: SectionMeta[] = [];
    if (item.topikKuliah) meta.push({ label: 'Topik', value: item.topikKuliah });
    if (item.deskripsiTugas) meta.push({ label: 'Deskripsi', value: item.deskripsiTugas });
    if (item.namaKelompok) meta.push({ label: 'Kelompok', value: item.namaKelompok });
    if (item.namaMahasiswa) {
        const identity = item.nimMahasiswa ? `${item.namaMahasiswa} (${item.nimMahasiswa})` : item.namaMahasiswa;
        meta.push({ label: 'Mahasiswa', value: identity });
    }
    if (item.tanggal) {
        meta.push({
            label: 'Tanggal',
            value: new Date(item.tanggal).toLocaleDateString('id-ID', {
                weekday: 'short',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            })
        });
    }
    if (typeof item.noUrut === 'number') meta.push({ label: 'No. Urut', value: String(item.noUrut) });
    return meta;
};

const mapItems = (key: string, title: string, description: string, icon: React.ElementType, source?: BlockFileMeta[] | null): Section | null => {
    if (!source || source.length === 0) return null;

    return {
        key,
        title,
        description,
        icon,
        items: source.map((item, index) => {
            const baseKey =
                item.id ??
                item.idBloktugasindividu ??
                item.idBloktugas ??
                item.idKelompok ??
                item.idPrakteklapangan ??
                item.path ??
                `${key}-${index}`;

            return {
                key: `${key}-${baseKey}`,
                filename: item.filename || 'Berkas',
                url: item.url,
                updatedAt: item.updatedAt,
                meta: buildMeta(item),
            };
        }),
    };
};

export function BerkasSection({ idBlok }: BerkasSectionProps) {
    const { data: response, isLoading, isError } = useBlockFiles(idBlok);
    const blockFiles = response?.data;

    const sections = useMemo(() => {
        if (!blockFiles) return [];

        const mapped: Section[] = [];
        const addSection = (section: Section | null) => {
            if (!section || section.items.length === 0) return;
            mapped.push(section);
        };

        addSection(mapItems('materi', 'Materi Blok', 'Berkas materi utama untuk blok ini', FileText, blockFiles.materi));
        addSection(mapItems('jadwalMateri', 'Materi Jadwal', 'Berkas materi yang diunggah pada jadwal kuliah', Calendar, blockFiles.jadwalMateri));
        addSection(mapItems('jadwalSuratKesediaan', 'Surat Kesediaan', 'Surat kesediaan dosen untuk jadwal terkait', FileText, blockFiles.jadwalSuratKesediaan));
        addSection(mapItems('tugas', 'Instruksi Tugas', 'Berkas instruksi tugas project', ClipboardList, blockFiles.tugas));
        addSection(mapItems('tugasKelompok', 'Hasil Tugas Kelompok', 'Berkas tugas yang diunggah oleh kelompok', Users, blockFiles.tugasKelompok));
        addSection(mapItems('tugasIndividu', 'Hasil Tugas Individu', 'Berkas tugas yang diunggah oleh mahasiswa', User, blockFiles.tugasIndividu));

        if (blockFiles.praktekLapangan) {
            addSection(
                mapItems(
                    'praktekLapanganPengantar',
                    'PL - File Pengantar',
                    'Berkas pengantar praktek lapangan',
                    MapPin,
                    blockFiles.praktekLapangan.filePengantar,
                ),
            );
            addSection(
                mapItems(
                    'praktekLapanganLaporan',
                    'PL - Laporan',
                    'Berkas laporan praktek lapangan',
                    FileText,
                    blockFiles.praktekLapangan.fileLaporan,
                ),
            );
        }

        return mapped;
    }, [blockFiles]);

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 rounded-3xl border border-slate-100 border-dashed">
                <Loader2 className="h-10 w-10 text-indigo-500 animate-spin mb-4" />
                <p className="text-sm font-bold text-slate-500">Memuat berkas...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex flex-col items-center justify-center py-20 bg-rose-50/50 rounded-3xl border border-rose-100 border-dashed text-center">
                <div className="w-16 h-16 rounded-full bg-white shadow-sm border border-rose-100 flex items-center justify-center mb-6">
                    <FileText className="h-8 w-8 text-rose-300" />
                </div>
                <h3 className="text-xl font-bold text-rose-700 mb-2">Gagal Memuat Berkas</h3>
                <p className="text-sm font-medium text-rose-400 max-w-md mx-auto leading-relaxed">
                    Terjadi kesalahan saat mengambil daftar berkas dari server.
                </p>
            </div>
        );
    }

    if (sections.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 rounded-3xl border border-slate-100 border-dashed text-center">
                <div className="w-16 h-16 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-6">
                    <Search className="h-8 w-8 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">Tidak Ada Berkas</h3>
                <p className="text-sm font-medium text-slate-400 max-w-md mx-auto leading-relaxed">
                    Belum ada berkas yang diunggah untuk blok akademik ini.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header with quick filters/search could go here */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h3 className="text-lg font-bold text-slate-900">Arsip Berkas Blok</h3>
                    <p className="text-sm text-slate-500">
                        Kumpulan berkas materi, tugas, dan dokumen administrasi blok
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {sections.map((section) => (
                    <div
                        key={section.key}
                        className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col h-full"
                    >
                        <div className="p-6 border-b border-slate-50 bg-slate-50/30">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-indigo-500 group-hover:scale-110 transition-transform duration-300">
                                    <section.icon size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 tracking-tight">{section.title}</h4>
                                    <p className="text-xs font-medium text-slate-400">{section.description}</p>
                                </div>
                                <div className="ml-auto">
                                    <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-slate-100 text-slate-500 px-3 py-1 rounded-full">
                                        {section.items.length} Berkas
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1">
                            <div className="divide-y divide-slate-50">
                                {section.items.map((item) => (
                                    <div
                                        key={item.key}
                                        className="p-5 hover:bg-slate-50/50 transition-colors flex flex-col sm:flex-row gap-4 sm:items-center justify-between group/item"
                                    >
                                        <div className="space-y-1.5 max-w-[70%]">
                                            <h5 className="text-sm font-bold text-slate-700 line-clamp-1 group-hover/item:text-indigo-600 transition-colors">
                                                {item.filename}
                                            </h5>

                                            {item.meta.length > 0 && (
                                                <div className="flex flex-wrap gap-2 pt-1">
                                                    {item.meta.slice(0, 2).map((meta, idx) => (
                                                        <span key={idx} className="inline-flex items-center text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                                                            <span className="text-slate-300 mr-1">{meta.label}:</span>
                                                            {meta.value}
                                                        </span>
                                                    ))}
                                                    {item.meta.length > 2 && (
                                                        <span className="text-[10px] font-bold text-slate-300">
                                                            +{item.meta.length - 2} lainnya
                                                        </span>
                                                    )}
                                                </div>
                                            )}

                                            {item.updatedAt && (
                                                <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                                                    <Clock size={12} className="text-slate-300" />
                                                    {new Date(item.updatedAt).toLocaleDateString('id-ID', {
                                                        weekday: 'long',
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </div>
                                            )}
                                        </div>

                                        {item.url ? (
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                asChild
                                                className="h-9 rounded-xl border-slate-200 text-slate-600 font-bold px-4 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all shadow-sm"
                                            >
                                                <a href={item.url} target="_blank" rel="noopener noreferrer">
                                                    <Download size={14} className="mr-2" />
                                                    Unduh
                                                </a>
                                            </Button>
                                        ) : (
                                            <span className="text-[10px] font-bold text-slate-300 italic">
                                                Tidak tersedia
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
