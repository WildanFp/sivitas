"use client";

import * as React from "react";
import Link from "next/link";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export interface DataKonfirmasiYudisium {
    dosenPa?: string;
    toeflScore?: string;
    tempatLahir?: string;
    tanggalLahir?: string;
    noHp?: string;
    email?: string;
    alamatKtp?: string;
    alamatDomisili?: string;
    target?: string;
}

interface ModalFormAjukanYudisiumProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: () => Promise<void>;
    isPending: boolean;
    data: DataKonfirmasiYudisium;
}

export function ModalFormAjukanYudisium({
    open,
    onOpenChange,
    onSubmit,
    isPending,
    data,
}: ModalFormAjukanYudisiumProps) {
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit();
        onOpenChange(false);
    };

    const judulTipe = (data.target ?? "sarjana") === "profesi" ? "Profesi" : "Sarjana";

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[560px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-lg font-bold">
                        Konfirmasi Pengajuan Yudisium {judulTipe}
                    </DialogTitle>
                    <p className="text-sm text-slate-500 mt-1">
                        Pastikan data berikut sesuai untuk proses yudisium{" "}
                        {judulTipe} sebelum pengajuan dikirimkan.
                    </p>
                </DialogHeader>

                <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 mt-4">
                    <p className="font-semibold text-slate-800 text-sm">
                        Periksa kembali data pribadi Anda
                    </p>
                    <p className="text-sm text-slate-600 mt-1">
                        Pastikan seluruh informasi berikut sudah sesuai. Bila
                        ada yang perlu diperbarui, silakan lakukan pembaruan data
                        terlebih dahulu sebelum mengajukan yudisium.
                    </p>
                    <Link href="/profile">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="mt-3 border-blue-300 text-blue-700 hover:bg-blue-100"
                        >
                            Perbarui Data Mahasiswa
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-3 mt-4 text-sm">
                    <div>
                        <p className="text-slate-500 font-medium">Dosen PA</p>
                        <p className="text-slate-800">{data.dosenPa ?? "-"}</p>
                    </div>
                    <div>
                        <p className="text-slate-500 font-medium">TOEFL Score</p>
                        <p className="text-slate-800">{data.toeflScore ?? "-"}</p>
                    </div>
                    <div>
                        <p className="text-slate-500 font-medium">Tempat Lahir</p>
                        <p className="text-slate-800">{data.tempatLahir ?? "-"}</p>
                    </div>
                    <div>
                        <p className="text-slate-500 font-medium">Tanggal Lahir</p>
                        <p className="text-slate-800">{data.tanggalLahir ?? "-"}</p>
                    </div>
                    <div>
                        <p className="text-slate-500 font-medium">No. HP</p>
                        <p className="text-slate-800">{data.noHp ?? "-"}</p>
                    </div>
                    <div>
                        <p className="text-slate-500 font-medium">Email</p>
                        <p className="text-slate-800">{data.email ?? "-"}</p>
                    </div>
                </div>

                <div className="mt-4">
                    <p className="text-slate-700 font-semibold text-sm mb-2">
                        Detail Alamat
                    </p>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                        <div>
                            <p className="text-slate-500 font-medium">Alamat KTP</p>
                            <p className="text-slate-800">
                                {data.alamatKtp ?? "Data tidak tersedia"}
                            </p>
                            <p className="text-slate-500 text-xs mt-0.5">
                                DETAIL: {data.alamatKtp ?? "Data tidak tersedia"}
                            </p>
                        </div>
                        <div>
                            <p className="text-slate-500 font-medium">Alamat Domisili</p>
                            <p className="text-slate-800">
                                {data.alamatDomisili ?? "Data tidak tersedia"}
                            </p>
                            <p className="text-slate-500 text-xs mt-0.5">
                                DETAIL: {data.alamatDomisili ?? "Data tidak tersedia"}
                            </p>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <DialogFooter className="gap-2 sm:gap-0 mt-6">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={isPending}
                        >
                            Batal
                        </Button>
                        <Button
                            type="submit"
                            disabled={isPending}
                            className="bg-indigo-600 hover:bg-indigo-700"
                        >
                            {isPending ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                "Kirim Pengajuan"
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
