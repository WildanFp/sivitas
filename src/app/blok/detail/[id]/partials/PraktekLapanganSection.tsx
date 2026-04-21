"use client";

import React, { useState } from "react";
import { Plus, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePraktekLapanganList, useDeletePraktekLapangan } from "@/features/blok/hooks/usePraktekLapangan";
import { PraktekLapanganTable } from "@/features/blok/components/praktek-lapangan/PraktekLapanganTable";
import { PraktekLapangan } from "@/features/blok/types/praktekLapangan";
import { toast } from "sonner";
import { PraktekLapanganFormModal } from "@/features/blok/components/praktek-lapangan/PraktekLapanganFormModal";
import { PraktekLapanganPresentasiModal } from "@/features/blok/components/praktek-lapangan/PraktekLapanganPresentasiModal";
import { PraktekLapanganNilaiModal } from "@/features/blok/components/praktek-lapangan/PraktekLapanganNilaiModal";
import { ConfirmDeleteModal } from "@/features/blok/components/peserta/MahasiswaUI";

export const PraktekLapanganSection = ({ idBlok }: { idBlok: number }) => {
    const [page, setPage] = useState(1);
    const [keyword, setKeyword] = useState("");
    const limit = 10;

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isPresentasiOpen, setIsPresentasiOpen] = useState(false);
    const [isNilaiOpen, setIsNilaiOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<PraktekLapangan | null>(null);

    const { data: listData, isLoading } = usePraktekLapanganList({
        idBlok,
        page,
        limit,
        keyword
    });

    const { mutate: deletePl } = useDeletePraktekLapangan();

    const handleEdit = (item: PraktekLapangan) => {
        setSelectedItem(item);
        setIsFormOpen(true);
    };

    const handleAdd = () => {
        setSelectedItem(null);
        setIsFormOpen(true);
    };

    const handleDelete = (item: PraktekLapangan) => {
        setSelectedItem(item);
        setIsDeleteOpen(true);
    };

    const handleConfirmDelete = () => {
        if (!selectedItem) return;
        deletePl(selectedItem.idPrakteklapangan, {
            onSuccess: () => {
                toast.success("Kelompok berhasil dihapus");
                setIsDeleteOpen(false);
            },
            onError: (err: any) => toast.error(err.message || "Gagal menghapus kelompok")
        });
    };

    const handleUpdatePresentasi = (item: PraktekLapangan) => {
        setSelectedItem(item);
        setIsPresentasiOpen(true);
    };

    const handleUpdateNilai = (item: PraktekLapangan) => {
        setSelectedItem(item);
        setIsNilaiOpen(true);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h3 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                        Praktek Lapangan
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full ring-1 ring-emerald-100">
                            Core Feature
                        </span>
                    </h3>
                    <p className="text-sm font-medium text-slate-400 mt-1">
                        Kelola data kelompok, penempatan lokasi, dan penilaian praktek lapangan mahasiswa.
                    </p>
                </div>
                <Button
                    onClick={handleAdd}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl h-12 px-6 shadow-md shadow-indigo-100 transition-all flex items-center gap-2"
                >
                    <Plus size={20} strokeWidth={3} />
                    Buat Kelompok Baru
                </Button>
            </div>

            <PraktekLapanganTable
                data={listData?.data || []}
                isLoading={isLoading}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onUpdatePresentasi={handleUpdatePresentasi}
                onUpdateNilai={handleUpdateNilai}
            />

            {isFormOpen && (
                <PraktekLapanganFormModal
                    isOpen={isFormOpen}
                    onClose={() => setIsFormOpen(false)}
                    idBlok={idBlok}
                    item={selectedItem}
                />
            )}

            {isPresentasiOpen && selectedItem && (
                <PraktekLapanganPresentasiModal
                    isOpen={isPresentasiOpen}
                    onClose={() => setIsPresentasiOpen(false)}
                    idBlok={idBlok}
                    item={selectedItem}
                />
            )}

            {isNilaiOpen && selectedItem && (
                <PraktekLapanganNilaiModal
                    isOpen={isNilaiOpen}
                    onClose={() => setIsNilaiOpen(false)}
                    idBlok={idBlok}
                    item={selectedItem}
                />
            )}

            <ConfirmDeleteModal
                open={isDeleteOpen}
                onClose={() => setIsDeleteOpen(false)}
                onConfirm={handleConfirmDelete}
                loading={false}
            />
        </div>
    );
};
