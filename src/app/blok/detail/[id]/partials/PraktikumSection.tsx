"use client";

import React, { useState } from "react";
import { usePraktikumBlokList } from "@/features/blok/hooks/usePraktikumBlok";
import { PraktikumColumns } from "@/features/blok/components/praktikum/PraktikumColumns";
import { PraktikumScoreModal } from "@/features/blok/components/praktikum/PraktikumScoreModal";
import { PraktikumPrePostModal } from "@/features/blok/components/praktikum/PraktikumPrePostModal";
import { PraktikumLaporanModal } from "@/features/blok/components/praktikum/PraktikumLaporanModal";

export const PraktikumSection = ({ idBlok }: { idBlok: number }) => {
    const [page, setPage] = useState(1);
    const [keyword, setKeyword] = useState("");
    const limit = 10;

    // Modals states
    const [isScoreModalOpen, setIsScoreModalOpen] = useState(false);
    const [isPrePostModalOpen, setIsPrePostModalOpen] = useState(false);
    const [isLaporanModalOpen, setIsLaporanModalOpen] = useState(false);

    // We will pass down row payload to modal
    const [selectedJadwal, setSelectedJadwal] = useState<any>(null);

    const { data: listData, isLoading } = usePraktikumBlokList({
        idBlok,
        page,
        limit,
        keyword
    });

    const handleSearch = (val: string) => {
        setKeyword(val);
        setPage(1); // Reset page on query
    };

    /** Opens Nilai Akhir Component */
    const onOpenScore = (row: any) => {
        setSelectedJadwal(row);
        setIsScoreModalOpen(true);
    };

    /** Opens Pre/Post assignment and marking component */
    const onOpenPrePost = (row: any) => {
        setSelectedJadwal(row);
        setIsPrePostModalOpen(true);
    };

    /** Opens Laporan marking component */
    const onOpenLaporan = (row: any) => {
        setSelectedJadwal(row);
        setIsLaporanModalOpen(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Daftar Praktikum</h3>
                    <p className="text-sm text-slate-500">Kelola jadwal dan nilai praktikum blok</p>
                </div>
            </div>

            <PraktikumColumns
                data={listData?.data || []}
                isLoading={isLoading}
                onOpenPrePost={onOpenPrePost}
                onOpenLaporan={onOpenLaporan}
                onOpenScore={onOpenScore}
            />

            {/* Modal Holders (will be implemented next) */}
            {isScoreModalOpen && (
                <PraktikumScoreModal
                    isOpen={isScoreModalOpen}
                    onClose={() => setIsScoreModalOpen(false)}
                    idBlok={idBlok}
                />
            )}

            {isPrePostModalOpen && (
                <PraktikumPrePostModal
                    isOpen={isPrePostModalOpen}
                    onClose={() => setIsPrePostModalOpen(false)}
                    idBlok={idBlok}
                    jadwal={selectedJadwal}
                />
            )}

            {isLaporanModalOpen && (
                <PraktikumLaporanModal
                    isOpen={isLaporanModalOpen}
                    onClose={() => setIsLaporanModalOpen(false)}
                    idBlok={idBlok}
                    jadwal={selectedJadwal}
                />
            )}
        </div>
    );
};
