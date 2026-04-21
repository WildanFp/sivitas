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
import { CreateJudulBody } from "../types";
import { Loader2 } from "lucide-react";
import type { PeriodeTugasAkhir, TugasAkhirJudul } from "../types";
import type { DosenOption } from "../services/tugasAkhirService";

interface ModalJudulProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (body: CreateJudulBody, files?: {
        proposal_file?: File;
        khs_file?: File;
        application_form_file?: File;
    }) => Promise<void>;
    isPending: boolean;
    periodeList: PeriodeTugasAkhir[];
    dosenList: DosenOption[];
    editData?: Partial<CreateJudulBody> | null;
    viewMode?: boolean;
    viewItem?: TugasAkhirJudul | null;
}

const initialForm: CreateJudulBody = {
    idPeriodeTugasAkhir: 0,
    judul: "",
    jenisSeminar: "usulan",
    konsentrasi: "",
    jenisPenelitian: "",
    ipk: undefined,
    sks: undefined,
    idPembimbing1: 0,
    idPembimbing2: undefined,
    idPenelaah: undefined,
    idWakilKomisi: undefined,
    idPembimbingAkademik: undefined,
};

export function ModalJudul({
    open,
    onOpenChange,
    onSubmit,
    isPending,
    periodeList,
    dosenList,
    editData,
    viewMode = false,
    viewItem,
}: ModalJudulProps) {
    const [form, setForm] = React.useState<CreateJudulBody>(initialForm);
    const [files, setFiles] = React.useState<{
        proposal_file?: File;
        khs_file?: File;
        application_form_file?: File;
    }>({});

    React.useEffect(() => {
        if (open) {
            setForm(editData ? { ...initialForm, ...editData } : initialForm);
            setFiles({});
        }
    }, [open, editData]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.judul || !form.idPembimbing1 || !form.idPeriodeTugasAkhir) return;
        await onSubmit(form, Object.keys(files).length ? files : undefined);
        onOpenChange(false);
    };

    const statusLabel =
        viewItem?.status === "approved"
            ? "Disetujui"
            : viewItem?.status === "submitted"
              ? "Menunggu"
              : viewItem?.status === "rejected"
                ? "Ditolak"
                : viewItem?.status === "draft"
                  ? "Draft"
                  : "";

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[560px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-lg font-bold">
                        {viewMode ? "Detail" : editData ? "Edit" : "Pengajuan"} Judul Tugas Akhir
                    </DialogTitle>
                    <p className="text-xs text-slate-500 mt-1">
                        {viewMode
                            ? "Lihat detail pengajuan judul tugas akhir."
                            : "Lengkapi formulir pengajuan judul tugas akhir dengan data yang akurat."}
                    </p>
                </DialogHeader>
                {viewMode && viewItem ? (
                    <div className="flex flex-col gap-4 mt-4">
                        <div className="rounded-lg border border-slate-200 dark:border-slate-700 p-4 space-y-3 text-sm">
                            <DetailRow label="Status" value={statusLabel} />
                            <DetailRow label="Periode" value={viewItem.namaPeriode ?? "-"} />
                            <DetailRow label="Judul" value={viewItem.judul} />
                            <DetailRow
                                label="Jenis Seminar"
                                value={
                                    viewItem.jenisSeminar === "usulan"
                                        ? "Seminar Usulan"
                                        : viewItem.jenisSeminar === "hasil"
                                          ? "Seminar Hasil"
                                          : "-"
                                }
                            />
                            <DetailRow label="Konsentrasi" value={viewItem.konsentrasi ?? "-"} />
                            <DetailRow label="Jenis Penelitian" value={viewItem.jenisPenelitian ?? "-"} />
                            <DetailRow label="IPK" value={viewItem.ipk != null ? String(viewItem.ipk) : "-"} />
                            <DetailRow label="SKS" value={viewItem.sks != null ? String(viewItem.sks) : "-"} />
                            <DetailRow label="Pembimbing 1" value={viewItem.namaPembimbing1 ?? "-"} />
                            <DetailRow label="Pembimbing 2" value={viewItem.namaPembimbing2 ?? "-"} />
                            {viewItem.alasanDitolak && (
                                <DetailRow label="Alasan Ditolak" value={viewItem.alasanDitolak} />
                            )}
                        </div>
                        <Button variant="outline" onClick={() => onOpenChange(false)}>
                            Tutup
                        </Button>
                    </div>
                ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
                    <div>
                        <Label>Periode *</Label>
                        <Select
                            value={form.idPeriodeTugasAkhir ? String(form.idPeriodeTugasAkhir) : ""}
                            onValueChange={(v) =>
                                setForm((p) => ({ ...p, idPeriodeTugasAkhir: Number(v) }))
                            }
                            required
                        >
                            <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Pilih periode" />
                            </SelectTrigger>
                            <SelectContent>
                                {periodeList.map((p) => (
                                    <SelectItem key={p.idPeriodeTugasAkhir} value={String(p.idPeriodeTugasAkhir)}>
                                        {p.nama}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div>
                        <Label htmlFor="judul">Judul *</Label>
                        <Input
                            id="judul"
                            value={form.judul}
                            onChange={(e) => setForm((p) => ({ ...p, judul: e.target.value }))}
                            placeholder="Judul tugas akhir"
                            className="mt-1"
                            required
                        />
                    </div>
                    <div>
                        <Label>Jenis Seminar</Label>
                        <Select
                            value={form.jenisSeminar ?? "usulan"}
                            onValueChange={(v) =>
                                setForm((p) => ({ ...p, jenisSeminar: v as "usulan" | "hasil" }))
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
                        <Label>Pembimbing 1 *</Label>
                        <Select
                            value={form.idPembimbing1 ? String(form.idPembimbing1) : ""}
                            onValueChange={(v) =>
                                setForm((p) => ({ ...p, idPembimbing1: Number(v) }))
                            }
                            required
                        >
                            <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Pilih pembimbing" />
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
                        <Label>Pembimbing 2</Label>
                        <Select
                            value={form.idPembimbing2 ? String(form.idPembimbing2) : "none"}
                            onValueChange={(v) =>
                                setForm((p) => ({
                                    ...p,
                                    idPembimbing2: v === "none" ? undefined : Number(v),
                                }))
                            }
                        >
                            <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Opsional" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="none">—</SelectItem>
                                {dosenList.map((d) => (
                                    <SelectItem key={d.idDosen} value={String(d.idDosen)}>
                                        {d.namaDosen}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="konsentrasi">Konsentrasi</Label>
                            <Input
                                id="konsentrasi"
                                value={form.konsentrasi ?? ""}
                                onChange={(e) =>
                                    setForm((p) => ({ ...p, konsentrasi: e.target.value }))
                                }
                                className="mt-1"
                            />
                        </div>
                        <div>
                            <Label htmlFor="jenisPenelitian">Jenis Penelitian</Label>
                            <Input
                                id="jenisPenelitian"
                                value={form.jenisPenelitian ?? ""}
                                onChange={(e) =>
                                    setForm((p) => ({ ...p, jenisPenelitian: e.target.value }))
                                }
                                className="mt-1"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="ipk">IPK</Label>
                            <Input
                                id="ipk"
                                type="number"
                                step="0.01"
                                value={form.ipk ?? ""}
                                onChange={(e) =>
                                    setForm((p) => ({
                                        ...p,
                                        ipk: e.target.value ? Number(e.target.value) : undefined,
                                    }))
                                }
                                className="mt-1"
                            />
                        </div>
                        <div>
                            <Label htmlFor="sks">SKS</Label>
                            <Input
                                id="sks"
                                type="number"
                                value={form.sks ?? ""}
                                onChange={(e) =>
                                    setForm((p) => ({
                                        ...p,
                                        sks: e.target.value ? Number(e.target.value) : undefined,
                                    }))
                                }
                                className="mt-1"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>File Proposal (PDF)</Label>
                        <Input
                            type="file"
                            accept=".pdf"
                            onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) setFiles((p) => ({ ...p, proposal_file: f }));
                            }}
                        />
                        <Label>File KHS (PDF)</Label>
                        <Input
                            type="file"
                            accept=".pdf"
                            onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) setFiles((p) => ({ ...p, khs_file: f }));
                            }}
                        />
                        <Label>File Formulir Pendaftaran (PDF)</Label>
                        <Input
                            type="file"
                            accept=".pdf"
                            onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) setFiles((p) => ({ ...p, application_form_file: f }));
                            }}
                        />
                    </div>
                    <Button
                        type="submit"
                        className="w-full"
                        disabled={
                            isPending ||
                            !form.judul ||
                            !form.idPembimbing1 ||
                            !form.idPeriodeTugasAkhir
                        }
                    >
                        {isPending ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Menyimpan...
                            </>
                        ) : (
                            editData ? "Simpan Perubahan" : "Simpan Draft"
                        )}
                    </Button>
                </form>
                )}
            </DialogContent>
        </Dialog>
    );
}

function DetailRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex gap-2">
            <span className="font-medium text-slate-500 min-w-[140px]">{label}:</span>
            <span className="text-slate-800 dark:text-slate-200 break-words">{value}</span>
        </div>
    );
}
