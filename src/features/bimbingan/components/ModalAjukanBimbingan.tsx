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
import { CreateJadwalBimbinganBody } from "../types";
import { Loader2 } from "lucide-react";

interface ModalAjukanBimbinganProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (body: CreateJadwalBimbinganBody) => Promise<void>;
    isPending: boolean;
}

const initialForm: CreateJadwalBimbinganBody = {
    tanggalBimbingan: "",
    jamMulai: "",
    jamSelesai: "",
    deskripsi: "",
    masalah: "",
};

export function ModalAjukanBimbingan({
    open,
    onOpenChange,
    onSubmit,
    isPending,
}: ModalAjukanBimbinganProps) {
    const [form, setForm] = React.useState<CreateJadwalBimbinganBody>(initialForm);

    React.useEffect(() => {
        if (open) {
            setForm(initialForm);
        }
    }, [open]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.tanggalBimbingan || !form.jamMulai || !form.jamSelesai) {
            return;
        }
        await onSubmit(form);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-lg font-bold">
                        Pengajuan Bimbingan
                    </DialogTitle>
                    <p className="text-xs text-slate-500 mt-1">
                        Ajukan permohonan bimbingan kepada dosen untuk mendiskusikan
                        perkembangan studi, penelitian, atau tugas akademik.
                    </p>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
                    <div>
                        <Label htmlFor="tanggalBimbingan">Tanggal Bimbingan *</Label>
                        <Input
                            id="tanggalBimbingan"
                            type="date"
                            value={form.tanggalBimbingan}
                            onChange={(e) =>
                                setForm((p) => ({
                                    ...p,
                                    tanggalBimbingan: e.target.value,
                                }))
                            }
                            className="mt-1"
                            required
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="jamMulai">Jam Mulai *</Label>
                            <Input
                                id="jamMulai"
                                type="time"
                                value={form.jamMulai}
                                onChange={(e) =>
                                    setForm((p) => ({ ...p, jamMulai: e.target.value }))
                                }
                                className="mt-1"
                                required
                            />
                        </div>
                        <div>
                            <Label htmlFor="jamSelesai">Jam Selesai *</Label>
                            <Input
                                id="jamSelesai"
                                type="time"
                                value={form.jamSelesai}
                                onChange={(e) =>
                                    setForm((p) => ({
                                        ...p,
                                        jamSelesai: e.target.value,
                                    }))
                                }
                                className="mt-1"
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <Label htmlFor="masalah">Kesulitan / Topik</Label>
                        <Textarea
                            id="masalah"
                            value={form.masalah ?? ""}
                            onChange={(e) =>
                                setForm((p) => ({ ...p, masalah: e.target.value }))
                            }
                            placeholder="Jelaskan kesulitan atau topik yang ingin didiskusikan"
                            className="mt-1 min-h-[80px]"
                        />
                    </div>
                    <div>
                        <Label htmlFor="deskripsi">Keterangan Bimbingan</Label>
                        <Textarea
                            id="deskripsi"
                            value={form.deskripsi ?? ""}
                            onChange={(e) =>
                                setForm((p) => ({ ...p, deskripsi: e.target.value }))
                            }
                            placeholder="Keterangan tambahan"
                            className="mt-1 min-h-[80px]"
                        />
                    </div>
                    <Button
                        type="submit"
                        className="w-full"
                        disabled={isPending || !form.tanggalBimbingan || !form.jamMulai || !form.jamSelesai}
                    >
                        {isPending ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Mengajukan...
                            </>
                        ) : (
                            "Ajukan Bimbingan"
                        )}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
