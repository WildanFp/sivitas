"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Search, X, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { globalService } from "@/services/globalService";
import { PblStudent } from "../../types/mahasiswaBlok";
import { useCreateMahasiswaBlok, useUpdateMahasiswaBlok } from "../../hooks/useMahasiswaBlok";

export function MahasiswaModal({ open, onClose, idBlok, totalPbl, editData, onSuccess }: {
    open: boolean;
    onClose: () => void;
    idBlok: number;
    totalPbl: number;
    editData?: PblStudent | null;
    onSuccess: () => void;
}) {
    const [search, setSearch] = useState("");
    const [selectedMhs, setSelectedMhs] = useState<{ id: number; nama: string; nim: string } | null>(null);
    const [kelompokpbl, setKelompokpbl] = useState<number>(editData?.kelompokpbl ?? 1);
    const [semester, setSemester] = useState<number>(Number(editData?.semester) || 1);
    const [mhsList, setMhsList] = useState<{ idMahasiswa: number; namaMahasiswa: string; noIndukmahasiswa: string }[]>([]);
    const [loadingSearch, setLoadingSearch] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const createMutation = useCreateMahasiswaBlok(idBlok);
    const updateMutation = useUpdateMahasiswaBlok(idBlok);

    const isEdit = !!editData;

    useEffect(() => {
        if (open) {
            setKelompokpbl(editData?.kelompokpbl ?? 1);
            setSemester(Number(editData?.semester) || 1);
            setSelectedMhs(null);
            setSearch("");
            setMhsList([]);
        }
    }, [open, editData]);

    const handleSearch = async (q: string) => {
        setSearch(q);
        if (q.length < 2) { setMhsList([]); return; }
        setLoadingSearch(true);
        try {
            const res = await globalService.getMahasiswa({ search: q, limit: 10 });
            setMhsList(res.data || []);
        } catch { setMhsList([]); }
        finally { setLoadingSearch(false); }
    };

    const handleSubmit = async () => {
        if (!isEdit && !selectedMhs) { toast.error("Pilih mahasiswa terlebih dahulu"); return; }
        setSubmitting(true);
        try {
            if (isEdit) {
                // API uses 'id' as the blok-mahasiswa record ID
                const blokMhsId = editData!.id ?? (editData as any).idBlokMahasiswa;
                await updateMutation.mutateAsync({
                    id: blokMhsId,
                    payload: { kelompokpbl: String(kelompokpbl), semester: semester }
                });
                toast.success("Data mahasiswa berhasil diperbarui");
            } else {
                await createMutation.mutateAsync({
                    idBlok: idBlok,
                    idMahasiswa: selectedMhs!.id,
                    kelompokpbl: String(kelompokpbl),
                    semester: semester
                });
                toast.success("Mahasiswa berhasil ditambahkan");
            }
            onSuccess();
            onClose();
        } catch (error: any) {
            const detail = error.response?.data?.detail || "Gagal menyimpan data";
            toast.error(detail);
        } finally { setSubmitting(false); }
    };

    return (
        <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
            <DialogContent className="max-w-md p-0 overflow-hidden rounded-2xl border-slate-100 shadow-2xl">
                <DialogHeader className="px-6 py-4 border-b border-slate-100 bg-white">
                    <DialogTitle className="font-black text-slate-800 text-lg">
                        {isEdit ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
                    </DialogTitle>
                </DialogHeader>

                <div className="p-6 space-y-4">
                    {!isEdit && (
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-500 uppercase tracking-wider">Cari Mahasiswa</label>
                            <div className="relative">
                                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => handleSearch(e.target.value)}
                                    placeholder="Ketik nama atau NIM..."
                                    className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 transition-all"
                                />
                            </div>
                            {loadingSearch && <p className="text-xs text-slate-400 text-center py-2">Mencari...</p>}
                            {mhsList.length > 0 && !selectedMhs && (
                                <div className="border border-slate-100 rounded-xl overflow-hidden max-h-48 overflow-y-auto">
                                    {mhsList.map((m) => (
                                        <button
                                            key={m.idMahasiswa}
                                            onClick={() => { setSelectedMhs({ id: m.idMahasiswa, nama: m.namaMahasiswa, nim: m.noIndukmahasiswa }); setMhsList([]); setSearch(""); }}
                                            className="w-full text-left px-4 py-3 hover:bg-indigo-50 transition-colors border-b border-slate-50 last:border-0"
                                        >
                                            <div className="font-bold text-sm text-slate-800">{m.namaMahasiswa}</div>
                                            <div className="text-xs text-slate-400">{m.noIndukmahasiswa}</div>
                                        </button>
                                    ))}
                                </div>
                            )}
                            {selectedMhs && (
                                <div className="flex items-center justify-between bg-indigo-50 rounded-xl px-4 py-3">
                                    <div>
                                        <div className="font-bold text-sm text-indigo-800">{selectedMhs.nama}</div>
                                        <div className="text-xs text-indigo-400">{selectedMhs.nim}</div>
                                    </div>
                                    <button onClick={() => setSelectedMhs(null)} className="text-indigo-400 hover:text-indigo-600">
                                        <X size={15} />
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                    {isEdit && (
                        <div className="bg-slate-50 rounded-xl px-4 py-3">
                            <div className="font-bold text-sm text-slate-800">
                                {editData?.nama ?? editData?.namaMahasiswa ?? "-"}
                            </div>
                            <div className="text-xs text-slate-400">
                                {editData?.nim ?? editData?.noIndukmahasiswa ?? "-"}
                            </div>
                        </div>
                    )}
                    <div className="grid grid-cols-2 gap-4">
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
                        <div className="space-y-1.5">
                            <label className="text-xs font-black text-slate-500 uppercase tracking-wider">Semester</label>
                            <select
                                value={semester}
                                onChange={(e) => setSemester(Number(e.target.value))}
                                className="w-full py-2.5 px-3 text-sm border border-slate-200 rounded-xl outline-none focus:border-indigo-400 bg-white"
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                                    <option key={s} value={s}>Semester {s}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
                <div className="flex gap-3 px-6 pb-6 pt-2">
                    <Button variant="outline" className="flex-1 rounded-xl font-bold border-slate-200 text-slate-600" onClick={onClose} disabled={submitting}>Batal</Button>
                    <Button className="flex-1 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-100" onClick={handleSubmit} disabled={submitting}>
                        {submitting ? <Loader2 size={15} className="animate-spin mr-1" /> : <Check size={15} className="mr-1" />}
                        {isEdit ? "Simpan Perubahan" : "Tambah Mahasiswa"}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
