"use client";

import { useState, useMemo, useEffect } from "react";
import { toast } from "sonner";
import { Search, X, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { DosenPblItem, DosenTrainerItem } from "../../types/mahasiswaBlok";
import {
    useDosenPbl,
    useCreateDosenPbl,
    useUpdateDosenPbl,
    useDosenTrainer,
    useCreateDosenTrainer,
    useUpdateDosenTrainer,
} from "../../hooks/useMahasiswaBlok";
import { useGlobalDosenList } from "@/hooks/useGlobal";

export function DosenModal({ open, onClose, idBlok, totalPbl, mode, editData, onSuccess }: {
    open: boolean;
    onClose: () => void;
    idBlok: number;
    totalPbl: number;
    mode: "pbl" | "trainer";
    editData?: DosenPblItem | DosenTrainerItem | null;
    onSuccess: () => void;
}) {
    const [dosenSearch, setDosenSearch] = useState("");

    const getEditDosenInfo = () => {
        if (!editData) return null;
        if ((editData as DosenPblItem).idBlokDosen !== undefined) {
            const pbl = editData as DosenPblItem;
            return { id: Number(pbl.idDosen), nama: pbl.namaDosen || "-", nip: pbl.nip || pbl.nidn || "" };
        }
        const trainer = editData as DosenTrainerItem;
        if (trainer.dosen && trainer.dosen.length > 0) {
            const d = trainer.dosen[0];
            return { id: d.idDosen, nama: d.namaDosen || "-", nip: d.nip || d.nidn || "" };
        }
        return {
            id: Number((editData as any).idDosen || 0),
            nama: (editData as any).namaDosen || "-",
            nip: (editData as any).nip || (editData as any).nidn || ""
        };
    };

    const [selectedDosen, setSelectedDosen] = useState<{ id: number; nama: string; nip: string } | null>(null);
    const [kelompokpbl, setKelompokpbl] = useState<number>(1);
    const [submitting, setSubmitting] = useState(false);
    const [showResults, setShowResults] = useState(false);

    const { data: dosenData, isLoading: loadingDosen } = useGlobalDosenList({ limit: 1000 });
    const createPbl = useCreateDosenPbl(idBlok);
    const updatePbl = useUpdateDosenPbl(idBlok);
    const createTrainer = useCreateDosenTrainer(idBlok);
    const updateTrainer = useUpdateDosenTrainer(idBlok);

    const isEdit = !!editData;

    const { data: existingPbl } = useDosenPbl({ idBlok: idBlok, limit: 1000 });
    const { data: existingTrainer } = useDosenTrainer({ idBlok: idBlok, limit: 1000 });

    const registeredIds = useMemo(() => {
        const list = mode === "pbl" ? (existingPbl?.data || []) : (existingTrainer?.data || []);
        return new Set(list.map(d => d.idDosen));
    }, [existingPbl, existingTrainer, mode]);

    const filteredDosen = useMemo(() => {
        if (!dosenSearch) return [];
        return (dosenData?.data || []).filter(d =>
            d.namaDosen?.toLowerCase().includes(dosenSearch.toLowerCase()) ||
            d.nip?.includes(dosenSearch)
        ).slice(0, 10);
    }, [dosenData, dosenSearch]);

    useEffect(() => {
        if (open) {
            if (editData) {
                const initialKelompok = editData.kelompokpbl ?? (editData as any)?.kelompokPbl ?? (editData as any)?.kelompok_pbl;
                setSelectedDosen(getEditDosenInfo());
                setKelompokpbl(initialKelompok ? Number(initialKelompok) : 1);
            } else {
                setSelectedDosen(null);
                setKelompokpbl(1);
            }
            setDosenSearch("");
            setShowResults(false);
        }
    }, [open, editData]);

    const handleSubmit = async () => {
        if (!selectedDosen) { toast.error("Pilih dosen terlebih dahulu"); return; }
        setSubmitting(true);
        try {
            if (mode === "pbl") {
                if (isEdit) {
                    const id = Number((editData as DosenPblItem).idBlokDosen || (editData as any).id_blok_dosen);
                    await updatePbl.mutateAsync({ id, payload: { idDosen: selectedDosen.id, kelompokpbl: String(kelompokpbl) } });
                } else {
                    await createPbl.mutateAsync({ idBlok: idBlok, idDosen: selectedDosen.id, kelompokpbl: String(kelompokpbl) });
                }
            } else {
                if (isEdit) {
                    const trainer = editData as DosenTrainerItem;
                    const id = trainer.idBlokTrainer || trainer.idBlokTraner || (editData as any).id_blok_trainer || (editData as any).id_blok_traner;
                    await updateTrainer.mutateAsync({ id: Number(id), payload: { idDosen: selectedDosen.id, kelompokpbl: String(kelompokpbl) } });
                } else {
                    await createTrainer.mutateAsync({ idBlok: idBlok, idDosen: selectedDosen.id, kelompokpbl: String(kelompokpbl) });
                }
            }
            toast.success(`Dosen ${mode === "pbl" ? "PBL" : "Trainer"} berhasil ${isEdit ? "diperbarui" : "ditambahkan"}`);
            onSuccess();
            onClose();
        } catch (error: any) {
            const detail = error.response?.data?.detail || "Gagal menyimpan data";
            toast.error(detail);
        } finally { setSubmitting(false); }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 animate-in zoom-in-95 duration-200 overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                    <h3 className="font-black text-slate-800">
                        {isEdit ? "Edit" : "Tambah"} Dosen {mode === "pbl" ? "PBL" : "Trainer"}
                    </h3>
                    <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors">
                        <X size={16} className="text-slate-400" />
                    </button>
                </div>
                <div className="p-6 space-y-4">
                    <div className="space-y-2">
                        <label className="text-xs font-black text-slate-500 uppercase tracking-wider">Cari Dosen</label>
                        {!selectedDosen ? (
                            <div className="relative">
                                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={dosenSearch}
                                    onChange={(e) => { setDosenSearch(e.target.value); setShowResults(true); }}
                                    placeholder="Ketik nama atau NIP..."
                                    className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 transition-all"
                                />
                                {showResults && dosenSearch.length >= 2 && (
                                    <div className="absolute z-10 w-full mt-2 bg-white border border-slate-100 rounded-xl shadow-xl overflow-hidden max-h-48 overflow-y-auto">
                                        {loadingDosen ? (
                                            <p className="text-xs text-slate-400 text-center py-4">Memuat...</p>
                                        ) : filteredDosen.length > 0 ? (
                                            filteredDosen.map((d) => {
                                                const isRegistered = registeredIds.has(d.idDosen);
                                                return (
                                                    <button
                                                        key={d.idDosen}
                                                        disabled={isRegistered}
                                                        onClick={() => {
                                                            setSelectedDosen({ id: d.idDosen, nama: d.namaDosen || "", nip: d.nip || "" });
                                                            setShowResults(false);
                                                            setDosenSearch("");
                                                        }}
                                                        className={cn(
                                                            "w-full text-left px-4 py-3 hover:bg-indigo-50 transition-colors border-b border-slate-50 last:border-0 flex items-center justify-between",
                                                            isRegistered && "opacity-50 cursor-not-allowed bg-slate-50"
                                                        )}
                                                    >
                                                        <div>
                                                            <div className="font-bold text-sm text-slate-800">{d.namaDosen}</div>
                                                            <div className="text-xs text-slate-400">{d.nip}</div>
                                                        </div>
                                                        {isRegistered && (
                                                            <Badge variant="outline" className="text-[10px] font-black border-slate-200 text-slate-400 bg-white">
                                                                SUDAH ADA
                                                            </Badge>
                                                        )}
                                                    </button>
                                                );
                                            })
                                        ) : (
                                            <p className="text-xs text-slate-400 text-center py-4">Dosen tidak ditemukan</p>
                                        )}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center justify-between bg-indigo-50 rounded-xl px-4 py-3">
                                <div>
                                    <div className="font-bold text-sm text-indigo-800">{selectedDosen.nama}</div>
                                    <div className="text-xs text-indigo-400">{selectedDosen.nip}</div>
                                </div>
                                <button onClick={() => setSelectedDosen(null)} className="text-indigo-400 hover:text-indigo-600">
                                    <X size={15} />
                                </button>
                            </div>
                        )}
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-xs font-black text-slate-500 uppercase tracking-wider">Kelompok PBL</label>
                        <select
                            value={kelompokpbl}
                            onChange={(e) => setKelompokpbl(Number(e.target.value))}
                            className="w-full py-2.5 px-3 text-sm border border-slate-200 rounded-xl outline-none focus:border-indigo-400 bg-white"
                        >
                            {Array.from({ length: totalPbl || 15 }, (_, i) => i + 1).map((n) => (
                                <option key={n} value={n}>Kelompok {n}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div className="flex gap-3 px-6 pb-6">
                    <Button variant="outline" className="flex-1 rounded-xl font-bold" onClick={onClose} disabled={submitting}>Batal</Button>
                    <Button className="flex-1 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white" onClick={handleSubmit} disabled={submitting}>
                        {submitting ? <Loader2 size={15} className="animate-spin mr-1" /> : <Check size={15} className="mr-1" />}
                        {isEdit ? "Simpan" : "Tambah"}
                    </Button>
                </div>
            </div>
        </div>
    );
}
