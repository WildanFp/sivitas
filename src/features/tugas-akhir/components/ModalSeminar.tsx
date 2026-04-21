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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { CreateSeminarBody } from "../types";
import { Loader2 } from "lucide-react";
import type { TugasAkhirJudul } from "../types";

interface ModalSeminarProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (body: CreateSeminarBody, turnitinFile?: File) => Promise<void>;
    isPending: boolean;
    judulList: TugasAkhirJudul[];
    preselectedJudulId?: number | null;
}

const initialForm: CreateSeminarBody = {
    idJudulTugasAkhir: 0,
    jenis: "usulan",
    ruangan: "",
    jadwal: "",
    sumberDana: "",
};

export function ModalSeminar({
    open,
    onOpenChange,
    onSubmit,
    isPending,
    judulList,
    preselectedJudulId,
}: ModalSeminarProps) {
    const [form, setForm] = React.useState<CreateSeminarBody>(initialForm);
    const [turnitinFile, setTurnitinFile] = React.useState<File | null>(null);

    React.useEffect(() => {
        if (open) {
            setForm({
                ...initialForm,
                idJudulTugasAkhir: preselectedJudulId ?? 0,
            });
            setTurnitinFile(null);
        }
    }, [open, preselectedJudulId]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.idJudulTugasAkhir) return;
        await onSubmit(form, turnitinFile ?? undefined);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[480px]">
                <DialogHeader>
                    <DialogTitle className="text-lg font-bold">
                        Pengajuan Seminar
                    </DialogTitle>
                    <p className="text-xs text-slate-500 mt-1">
                        Ajukan seminar usulan atau seminar hasil untuk judul yang telah disetujui.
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
                        <Label>Jenis Seminar *</Label>
                        <Select
                            value={form.jenis}
                            onValueChange={(v) =>
                                setForm((p) => ({ ...p, jenis: v as "usulan" | "hasil" }))
                            }
                        >
                            <SelectTrigger className="mt-1">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="usulan">Seminar Usulan</SelectItem>
                                <SelectItem value="hasil">Seminar Hasil</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label htmlFor="ruangan">Ruangan</Label>
                        <Input
                            id="ruangan"
                            value={form.ruangan ?? ""}
                            onChange={(e) =>
                                setForm((p) => ({ ...p, ruangan: e.target.value }))
                            }
                            placeholder="Contoh: Ruang Seminar A"
                            className="mt-1"
                        />
                    </div>
                    <div>
                        <Label htmlFor="jadwal">Jadwal (opsional)</Label>
                        <Input
                            id="jadwal"
                            type="datetime-local"
                            value={form.jadwal ?? ""}
                            onChange={(e) =>
                                setForm((p) => ({ ...p, jadwal: e.target.value || undefined }))
                            }
                            className="mt-1"
                        />
                    </div>
                    <div>
                        <Label htmlFor="sumberDana">Sumber Dana</Label>
                        <Input
                            id="sumberDana"
                            value={form.sumberDana ?? ""}
                            onChange={(e) =>
                                setForm((p) => ({ ...p, sumberDana: e.target.value }))
                            }
                            placeholder="Contoh: Mandiri, Hibah, dll"
                            className="mt-1"
                        />
                    </div>
                    <div>
                        <Label>File Turnitin (PDF)</Label>
                        <Input
                            type="file"
                            accept=".pdf"
                            onChange={(e) => {
                                const f = e.target.files?.[0];
                                setTurnitinFile(f ?? null);
                            }}
                        />
                    </div>
                    <Button
                        type="submit"
                        className="w-full"
                        disabled={isPending || !form.idJudulTugasAkhir}
                    >
                        {isPending ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Mengajukan...
                            </>
                        ) : (
                            "Ajukan Seminar"
                        )}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
