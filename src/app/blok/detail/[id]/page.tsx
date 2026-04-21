"use client";

import React, { Suspense } from "react";
import { useRouter, useParams, useSearchParams, usePathname } from "next/navigation";
import {
    ChevronLeft,
    FileText,
    BookOpen,
    Users,
    Calendar,
    Briefcase,
    GraduationCap,
    FileEdit,
    ClipboardList,
    Award,
    File as FileIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useBlokDetail } from "@/features/blok/hooks/useBlok";
import { BlokDetail } from "@/features/blok/components";
import { MahasiswaSection } from "./partials/MahasiswaSection";
import { JadwalSection } from "./partials/JadwalSection";
import { TugasSection } from "./partials/TugasSection";
import { PraktikumSection } from "./partials/PraktikumSection";
import { PraktekLapanganSection } from "./partials/PraktekLapanganSection";
import { UjianSection } from "./partials/UjianSection";
import { NilaiSection } from "./partials/NilaiSection";
import { BerkasSection } from "./partials/BerkasSection";


function BlokDetailContent() {
    const router = useRouter();
    const params = useParams();
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const id = params.id as string;

    // Get active tab from URL or default to 'informasi'
    const activeTab = searchParams.get("tab") || "informasi";

    const { data: blok, isLoading, isError } = useBlokDetail(id);

    const handleTabChange = (value: string) => {
        const newParams = new URLSearchParams(searchParams.toString());
        newParams.set("tab", value);
        // Use replace to update URL without adding to history stack, scroll: false prevents jumping
        router.replace(`${pathname}?${newParams.toString()}`, { scroll: false });
    };

    if (isLoading) return <div className="p-6">Loading...</div>;
    if (isError || !blok) return <div className="p-6">Error loading blok or not found.</div>;

    const tabs = [
        { value: "informasi", label: "Informasi Blok", icon: BookOpen },
        { value: "mahasiswa", label: "Mahasiswa", icon: Users },
        { value: "jadwal", label: "Jadwal", icon: Calendar },
        { value: "tugas", label: "Tugas", icon: ClipboardList },
        { value: "praktikum", label: "Pratikum", icon: Briefcase },
        { value: "praktek-lapangan", label: "Praktek Lapangan", icon: GraduationCap },
        { value: "ujian", label: "Ujian", icon: FileEdit },
        { value: "nilai", label: "Nilai", icon: Award },
        { value: "berkas", label: "Berkas", icon: FileIcon },
    ];

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => router.back()}
                            className="h-10 w-10 rounded-xl border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-all"
                        >
                            <ChevronLeft size={20} />
                        </Button>
                        <div>
                            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                                Detail Blok
                                <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                    {blok.kodeBlok}
                                </span>
                            </h1>
                            <p className="text-sm font-medium text-slate-400">
                                Kelola informasi detail blok akademik
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
                    <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
                        <div className="bg-slate-50/50 px-6 pt-4 border-b border-slate-200">
                            <TabsList className="h-auto p-0 bg-transparent flex flex-wrap gap-2 w-full justify-start px-2">
                                {tabs.map((tab) => (
                                    <TabsTrigger
                                        key={tab.value}
                                        value={tab.value}
                                        className={cn(
                                            "rounded-t-lg rounded-b-none border border-transparent px-5 py-3 font-bold text-slate-500 transition-all text-xs relative",
                                            "hover:text-slate-700 hover:bg-slate-100/50",
                                            "data-[state=active]:bg-white",
                                            "data-[state=active]:text-indigo-600",
                                            "data-[state=active]:border-slate-200", // Side and top borders
                                            "data-[state=active]:border-b-white", // Seamless look
                                            "data-[state=active]:mb-[-1px]", // Shift down to cover container border
                                            "data-[state=active]:z-10", // Stay on top
                                            "data-[state=active]:shadow-[0_-2px_10px_rgba(0,0,0,0.02)]" // Subtle lift shadow
                                        )}
                                    >
                                        <tab.icon size={16} className="mr-2" />
                                        {tab.label}
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                        </div>

                        {/* Content Area */}
                        <div className="flex-1 bg-white p-6">
                            {tabs.map((tab) => (
                                <TabsContent key={tab.value} value={tab.value} className="m-0 h-full focus-visible:outline-none">
                                    {activeTab === tab.value && (
                                        <>
                                            {tab.value === "informasi" ? (
                                                <BlokDetail blok={blok} />
                                            ) : tab.value === "mahasiswa" ? (
                                                <MahasiswaSection
                                                    idBlok={Number(blok.idBlok)}
                                                    totalPbl={blok.totalPbl ?? 0}
                                                />
                                            ) : tab.value === "jadwal" ? (
                                                <JadwalSection idBlok={Number(blok.idBlok)} />
                                            ) : tab.value === "tugas" ? (
                                                <TugasSection idBlok={Number(blok.idBlok)} />
                                            ) : tab.value === "praktikum" ? (
                                                <PraktikumSection idBlok={Number(blok.idBlok)} />
                                            ) : tab.value === "praktek-lapangan" ? (
                                                <PraktekLapanganSection idBlok={Number(blok.idBlok)} />
                                            ) : tab.value === "ujian" ? (
                                                <UjianSection idBlok={Number(blok.idBlok)} />
                                            ) : tab.value === "nilai" ? (
                                                <NilaiSection idBlok={Number(blok.idBlok)} />
                                            ) : (
                                                <BerkasSection idBlok={Number(blok.idBlok)} />
                                            )}
                                        </>
                                    )}
                                </TabsContent>
                            ))}

                        </div>
                    </Tabs>
                </div>
            </div>
        </div>
    );
}

export default function BlokDetailPage() {
    return (
        <Suspense fallback={<div className="p-6">Loading...</div>}>
            <BlokDetailContent />
        </Suspense>
    );
}
