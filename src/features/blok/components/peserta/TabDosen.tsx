"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Search, UserPlus, Loader2, Pencil, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DosenPblItem, DosenTrainerItem } from "../../types/mahasiswaBlok";
import {
    useDosenPbl,
    useDeleteDosenPbl,
    useDosenTrainer,
    useDeleteDosenTrainer,
} from "../../hooks/useMahasiswaBlok";
import { DosenModal } from "./DosenModal";
import { ConfirmDeleteModal, EmptyState } from "./MahasiswaUI";

export function TabDosen({ idBlok, totalPbl, mode }: { idBlok: number; totalPbl: number; mode: "pbl" | "trainer" }) {
    const [keyword, setKeyword] = useState("");
    const [page, setPage] = useState(1);
    const [modalOpen, setModalOpen] = useState(false);
    const [editData, setEditData] = useState<DosenPblItem | DosenTrainerItem | null>(null);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const limit = 10;

    const pblQuery = useDosenPbl({ idBlok: idBlok, limit, page, keyword: keyword || undefined });
    const trainerQuery = useDosenTrainer({ idBlok: idBlok, limit, page, keyword: keyword || undefined });
    const deletePbl = useDeleteDosenPbl(idBlok);
    const deleteTrainer = useDeleteDosenTrainer(idBlok);

    const query = mode === "pbl" ? pblQuery : trainerQuery;
    const items = (query.data?.data ?? []) as (DosenPblItem | DosenTrainerItem)[];
    const total = query.data?.total ?? 0;
    const totalPage = query.data?.totalPage ?? 1;

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            if (mode === "pbl") await deletePbl.mutateAsync(deleteId);
            else await deleteTrainer.mutateAsync(deleteId);
            toast.success(`Dosen ${mode === "pbl" ? "PBL" : "Trainer"} berhasil dihapus`);
            setDeleteId(null);
        } catch {
            toast.error("Gagal menghapus data");
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                <div className="relative w-full sm:w-72">
                    <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={keyword}
                        onChange={(e) => { setKeyword(e.target.value); setPage(1); }}
                        placeholder={`Cari dosen ${mode === "pbl" ? "PBL" : "trainer"}...`}
                        className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 transition-all"
                    />
                </div>
                <Button
                    size="sm"
                    className="rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white"
                    onClick={() => { setEditData(null); setModalOpen(true); }}
                >
                    <UserPlus size={14} className="mr-1.5" />
                    Tambah Dosen {mode === "pbl" ? "PBL" : "Trainer"}
                </Button>
            </div>

            {query.isLoading ? (
                <div className="flex items-center justify-center py-16">
                    <Loader2 className="animate-spin text-indigo-400" size={28} />
                </div>
            ) : items.length === 0 ? (
                <EmptyState label={`dosen ${mode === "pbl" ? "PBL" : "trainer"}`} />
            ) : (
                <div className="rounded-2xl border border-slate-100 overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-slate-50/80">
                            <tr>
                                <th className="text-left px-5 py-3 text-[10px] font-black text-slate-400 uppercase tracking-wider">No</th>
                                <th className="text-left px-5 py-3 text-[10px] font-black text-slate-400 uppercase tracking-wider">Nama Dosen</th>
                                <th className="text-left px-5 py-3 text-[10px] font-black text-slate-400 uppercase tracking-wider">Kelompok PBL</th>
                                <th className="px-5 py-3"></th>
                            </tr>
                        </thead>
                        <tbody className="bg-white">
                            {items.map((item, idx) => (
                                <tr key={getItemId(item, mode) || idx} className="border-t border-slate-50 hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-5 py-3.5 text-slate-400 font-medium">{(page - 1) * limit + idx + 1}</td>
                                    <td className="px-5 py-3.5 font-bold text-slate-800">
                                        <DosenNameDisplay item={item} />
                                    </td>
                                    <td className="px-5 py-3.5">
                                        <Badge className="bg-indigo-50 text-indigo-600 border-indigo-100 font-bold text-xs">
                                            Kelompok {item.kelompokpbl}
                                        </Badge>
                                    </td>
                                    <td className="px-5 py-3.5">
                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity justify-end">
                                            <button
                                                onClick={() => { setEditData(item); setModalOpen(true); }}
                                                className="w-7 h-7 rounded-lg hover:bg-indigo-50 flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-colors"
                                            >
                                                <Pencil size={13} />
                                            </button>
                                            <button
                                                onClick={() => setDeleteId(getItemId(item, mode))}
                                                className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors"
                                            >
                                                <Trash2 size={13} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {totalPage > 1 && (
                        <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 bg-slate-50/50">
                            <span className="text-xs text-slate-400 font-medium">{total} data</span>
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() => setPage(p => Math.max(1, p - 1))}
                                    disabled={page === 1}
                                    className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-white disabled:opacity-40 transition-all"
                                >
                                    <ChevronLeft size={14} />
                                </button>
                                <span className="text-xs font-bold text-slate-600 px-2">{page} / {totalPage}</span>
                                <button
                                    onClick={() => setPage(p => Math.min(totalPage, p + 1))}
                                    disabled={page === totalPage}
                                    className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-white disabled:opacity-40 transition-all"
                                >
                                    <ChevronRight size={14} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            <DosenModal
                open={modalOpen}
                onClose={() => { setModalOpen(false); setEditData(null); }}
                idBlok={idBlok}
                totalPbl={totalPbl}
                mode={mode}
                editData={editData}
                onSuccess={() => query.refetch()}
            />
            <ConfirmDeleteModal
                open={!!deleteId}
                onClose={() => setDeleteId(null)}
                onConfirm={handleDelete}
                loading={deletePbl.isPending || deleteTrainer.isPending}
            />
        </div>
    );
}

const DosenNameDisplay = ({ item }: { item: DosenPblItem | DosenTrainerItem }) => {
    // Standard PBL lecturer
    if ((item as DosenPblItem).idBlokDosen !== undefined) {
        return <span>{(item as DosenPblItem).namaDosen || "-"}</span>;
    }

    // Trainer lecturers
    const trainer = item as DosenTrainerItem;
    if (trainer.dosen && trainer.dosen.length > 0) {
        if (trainer.dosen.length === 1) {
            return <span>{trainer.dosen[0].namaDosen || "-"}</span>;
        }

        return (
            <ul className="list-disc list-inside space-y-1">
                {trainer.dosen.map((d, i) => (
                    <li key={i} className="text-slate-700">{d.namaDosen || "-"}</li>
                ))}
            </ul>
        );
    }

    // Fallback
    return <span>{(item as any).namaDosen || (item as any).nama_dosen || "-"}</span>;
};

const getItemId = (item: DosenPblItem | DosenTrainerItem, mode: "pbl" | "trainer"): number => {
    if (mode === "pbl") {
        return Number((item as DosenPblItem).idBlokDosen || (item as any).id_blok_dosen || 0);
    }
    const trainer = item as DosenTrainerItem;
    return Number(trainer.idBlokTrainer || trainer.idBlokTraner || (item as any).id_blok_trainer || (item as any).id_blok_traner || 0);
};
