"use client";

import * as React from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { CreateBimbinganBody } from "../types";
import { Loader2 } from "lucide-react";
import type { TugasAkhirJudul } from "../types";
import type { DosenOption } from "../services/tugasAkhirService";

interface ModalBimbinganProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (body: CreateBimbinganBody) => Promise<void>;
    isPending: boolean;
    judulList: TugasAkhirJudul[];
    dosenList: DosenOption[];
    editData?: Partial<CreateBimbinganBody> & { idTugasAkhirBimbingan?: number } | null;
}

const initialForm: CreateBimbinganBody = {
    idJudulTugasAkhir: 0,
    idDosen: 0,
    tanggal: "",
    materi: "",
    saran: "",
};

export function ModalBimbingan({
    open,
    onOpenChange,
    onSubmit,
    isPending,
    judulList,
    dosenList,
    editData,
}: ModalBimbinganProps) {
    const [form, setForm] = React.useState<CreateBimbinganBody>(initialForm);

    React.useEffect(() => {
        if (open) {
            setForm(editData ? { ...initialForm, ...editData } : initialForm);
        }
    }, [open, editData]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.idJudulTugasAkhir || !form.idDosen || !form.tanggal || !form.materi || !form.saran) return;
        await onSubmit(form);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[480px]">
                <DialogHeader>
                    <DialogTitle className="text-lg font-bold">
                        {editData?.idTugasAkhirBimbingan ? "Edit" : "Tambah"} Kartu Konsultasi
                    </DialogTitle>
                    <p className="text-xs text-slate-500 mt-1">
                        Catat materi dan saran dari bimbingan tugas akhir.
                    </p>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
                    <div>
                        <Label>Judul Tugas Akhir *</Label>
                        <Select
                            value={form.idJudulTugasAkhir ? String(form.idJudulTugasAkhir) : ""}
                            onValueChange={(v) =>
                                setForm((p) => ({ ...p, idJudulTugasAkhir: Number(v) }))
                            }
                            required
                        >
                            <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Pilih judul" />
                            </SelectTrigger>
                            <SelectContent>
                                {judulList.map((j) => (
                                    <SelectItem key={j.idTugasAkhirJudul} value={String(j.idTugasAkhirJudul)}>
                                        <span className="line-clamp-2">{j.judul}</span>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label>Dosen Pembimbing *</Label>
                        <Select
                            value={form.idDosen ? String(form.idDosen) : ""}
                            onValueChange={(v) =>
                                setForm((p) => ({ ...p, idDosen: Number(v) }))
                            }
                            required
                        >
                            <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Pilih dosen" />
                            </SelectTrigger>
                            <SelectContent>
                                {dosenList.map((d) => (
                                    <SelectItem key={d.idDosen} value={String(d.idDosen)}>
                                        {d.namaDosen}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label htmlFor="tanggal">Tanggal *</Label>
                        <Input
                            id="tanggal"
                            type="date"
                            value={form.tanggal}
                            onChange={(e) =>
                                setForm((p) => ({ ...p, tanggal: e.target.value }))
                            }
                            className="mt-1"
                            required
                        />
                    </div>
                    <div>
                        <Label htmlFor="materi">Materi Bimbingan *</Label>
                        <Textarea
                            id="materi"
                            value={form.materi}
                            onChange={(e) =>
                                setForm((p) => ({ ...p, materi: e.target.value }))
                            }
                            placeholder="Materi yang dibahas"
                            className="mt-1 min-h-[80px]"
                            required
                        />
                    </div>
                    <div>
                        <Label htmlFor="saran">Saran / Tindak Lanjut *</Label>
                        <Textarea
                            id="saran"
                            value={form.saran}
                            onChange={(e) =>
                                setForm((p) => ({ ...p, saran: e.target.value }))
                            }
                            placeholder="Saran atau tindak lanjut dari dosen"
                            className="mt-1 min-h-[80px]"
                            required
                        />
                    </div>
                    <Button
                        type="submit"
                        className="w-full"
                        disabled={
                            isPending ||
                            !form.idJudulTugasAkhir ||
                            !form.idDosen ||
                            !form.tanggal ||
                            !form.materi ||
                            !form.saran
                        }
                    >
                        {isPending ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Menyimpan...
                            </>
                        ) : (
                            editData?.idTugasAkhirBimbingan ? "Simpan Perubahan" : "Simpan"
                        )}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
