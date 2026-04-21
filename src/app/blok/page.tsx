"use client";

import React, { useState } from "react";
import { BlokCard, BlokTable, BlokForm, BlokLoader, BlokDetail } from "@/features/blok/components";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Download, Plus, BookOpen, Layers, ChevronLeft, ChevronRight, LayoutGrid, List } from "lucide-react";
import { useBlokList, useDeleteBlok } from "@/features/blok/hooks/useBlok";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { AkademikBlok } from "@/features/blok/types";
import { toast } from "sonner";

export default function BlokPage() {
    const [page, setPage] = useState(1);
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const limit = viewMode === "grid" ? 12 : 10;

    // Pass params to hook
    const { data: blokData, isLoading } = useBlokList({ page, limit });
    const deleteMutation = useDeleteBlok();

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [deleteId, setDeleteId] = useState<string | number | null>(null);
    const router = useRouter();
    // const [detailBlok, setDetailBlok] = useState<AkademikBlok | null>(null);

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
    };

    const handleViewModeChange = (mode: "grid" | "list") => {
        setViewMode(mode);
        setPage(1);
    };

    const handleDetail = (blok: AkademikBlok) => {
        // Navigate to detail page
        router.push(`/blok/detail/${blok.idBlok}`);
    };

    const handleConfirmDelete = async () => {
        if (!deleteId) return;

        const promise = deleteMutation.mutateAsync(deleteId);
        toast.promise(promise, {
            loading: "Menghapus blok...",
            success: "Blok berhasil dihapus!",
            error: (err: any) => {
                return err?.response?.data?.detail || "Gagal menghapus blok. Pastikan data tidak digunakan di modul lain.";
            },
        });

        try {
            await promise;
            setDeleteId(null);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Blok Akademik
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <BookOpen size={12} />
                                Kurikulum 2024
                            </span>
                        </h1>
                        <p className="text-sm font-medium text-slate-400">
                            Kelola daftar blok akademik dan jadwal
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 bg-white p-1 rounded-xl shadow-sm border border-slate-100 mr-2">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleViewModeChange("grid")}
                                className={cn(
                                    "h-8 w-8 rounded-lg transition-all",
                                    viewMode === "grid"
                                        ? "bg-indigo-50 text-indigo-600"
                                        : "text-slate-400",
                                )}
                            >
                                <LayoutGrid size={16} />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleViewModeChange("list")}
                                className={cn(
                                    "h-8 w-8 rounded-lg transition-all",
                                    viewMode === "list"
                                        ? "bg-indigo-50 text-indigo-600"
                                        : "text-slate-400",
                                )}
                            >
                                <List size={16} />
                            </Button>
                        </div>

                        <Button
                            variant="outline"
                            className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
                        >
                            <Download size={14} />
                            Export
                        </Button>

                        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                            <DialogTrigger asChild>
                                <Button
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2"
                                >
                                    <Plus size={16} />
                                    Tambah Blok
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-3xl rounded-3xl p-0 border-0 overflow-hidden max-h-[90vh] overflow-y-auto">
                                <DialogHeader className="px-6 pt-6 pb-2">
                                    <DialogTitle className="text-xl font-black text-slate-800 flex items-center gap-2">
                                        <Layers className="text-indigo-600" size={24} />
                                        Tambah Blok Baru
                                    </DialogTitle>
                                </DialogHeader>
                                <div className="px-6 pb-6">
                                    <BlokForm
                                        onSuccess={() => {
                                            setIsDialogOpen(false);
                                            // setDetailBlok(null);
                                        }}
                                    />
                                </div>
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>

                {isLoading ? (
                    <div className="flex items-center justify-center min-h-[400px]">
                        <BlokLoader size="lg" />
                    </div>
                ) : (
                    <div className="space-y-6">
                        {viewMode === "grid" ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {blokData?.data?.map((blok) => (
                                    <BlokCard
                                        key={blok.idBlok}
                                        blok={blok}
                                        onDetail={() => handleDetail(blok)}
                                        onDelete={() => setDeleteId(blok.idBlok)}
                                    />
                                ))}
                            </div>
                        ) : (
                            <BlokTable
                                bloks={blokData?.data || []}
                                onDetail={(b) => handleDetail(b)}
                                onDelete={(id) => setDeleteId(id)}
                            />
                        )}

                        {/* Pagination */}
                        {blokData && (
                            <div className="flex items-center justify-between p-4 border border-slate-100 bg-white rounded-xl shadow-sm">
                                <p className="text-sm text-slate-500 font-medium">
                                    Menampilkan{" "}
                                    <span className="font-bold text-slate-700">
                                        {Math.min((page - 1) * limit + 1, blokData.total || 0)}
                                    </span>{" "}
                                    -{" "}
                                    <span className="font-bold text-slate-700">
                                        {Math.min(page * limit, blokData.total || 0)}
                                    </span>{" "}
                                    dari <span className="font-bold text-slate-700">{blokData.total || 0}</span>{" "}
                                    data
                                </p>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handlePageChange(Math.max(1, page - 1))}
                                        disabled={page === 1}
                                        className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
                                    >
                                        <ChevronLeft size={14} />
                                        Sebelumnya
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                            handlePageChange(Math.min(blokData.totalPage, page + 1))
                                        }
                                        disabled={page === blokData.totalPage}
                                        className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
                                    >
                                        Berikutnya
                                        <ChevronRight size={14} />
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
                <AlertDialogContent className="rounded-3xl border-none p-6">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="text-xl font-black text-slate-800">Apakah anda yakin?</AlertDialogTitle>
                        <AlertDialogDescription className="text-sm font-medium text-slate-500">
                            Tindakan ini tidak dapat dibatalkan. Data blok akan dihapus secara permanen.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="gap-2 mt-4">
                        <AlertDialogCancel
                            className="rounded-xl font-bold text-xs border-slate-100 hover:bg-slate-50"
                            disabled={deleteMutation.isPending}
                        >
                            Batal
                        </AlertDialogCancel>
                        <AlertDialogAction
                            className="bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold text-xs border-none shadow-lg shadow-red-100"
                            onClick={(e) => {
                                e.preventDefault();
                                handleConfirmDelete();
                            }}
                            disabled={deleteMutation.isPending}
                        >
                            Hapus Blok
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
