"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import * as v from "valibot";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useGlobalDosenList } from "@/hooks/useGlobal";
import { useRsRekananList } from "@/hooks/useKatalog";
import { usePblGroupSummary } from "@/features/blok/hooks/useBlok";
import { useCreatePraktekLapangan, useUpdatePraktekLapangan } from "@/features/blok/hooks/usePraktekLapangan";
import { PraktekLapangan } from "@/features/blok/types/praktekLapangan";
import { toast } from "sonner";
import { Loader2, Save, X } from "lucide-react";

const formSchema = v.object({
    namaKelompok: v.pipe(v.string(), v.nonEmpty("Nama kelompok wajib diisi")),
    idLokasipenempatan: v.pipe(v.string(), v.nonEmpty("Lokasi penempatan wajib dipilih")),
    idDosenpembimbing: v.pipe(v.string(), v.nonEmpty("Dosen pembimbing wajib dipilih")),
    kelompokpbl: v.pipe(v.string(), v.nonEmpty("Kelompok PBL wajib dipilih")),
    tipePresentasi: v.picklist(["individu", "kelompok"]),
});

type PraktekLapanganFormValues = v.InferOutput<typeof formSchema>;

interface PraktekLapanganFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    idBlok: number;
    item: PraktekLapangan | null;
}

export const PraktekLapanganFormModal: React.FC<PraktekLapanganFormModalProps> = ({
    isOpen,
    onClose,
    idBlok,
    item
}) => {
    const isEdit = !!item;

    const form = useForm<PraktekLapanganFormValues>({
        resolver: valibotResolver(formSchema),
        defaultValues: {
            namaKelompok: "",
            idLokasipenempatan: "",
            idDosenpembimbing: "",
            kelompokpbl: "",
            tipePresentasi: "kelompok",
        },
    });

    useEffect(() => {
        if (item) {
            form.reset({
                namaKelompok: item.namaKelompok,
                idLokasipenempatan: item.idLokasipenempatan ? String(item.idLokasipenempatan) : "",
                idDosenpembimbing: item.idDosenpembimbing ? String(item.idDosenpembimbing) : "",
                kelompokpbl: item.kelompokpbl ? String(item.kelompokpbl) : "",
                tipePresentasi: item.tipePresentasi,
            });
        } else {
            form.reset({
                namaKelompok: "",
                idLokasipenempatan: "",
                idDosenpembimbing: "",
                kelompokpbl: "",
                tipePresentasi: "kelompok",
            });
        }
    }, [item, form]);

    const { data: dosenList } = useGlobalDosenList({ limit: 1000 });
    const { data: rsList } = useRsRekananList();
    const { data: pblSummary } = usePblGroupSummary(idBlok);

    const { mutate: createPl, isPending: isCreating } = useCreatePraktekLapangan();
    const { mutate: updatePl, isPending: isUpdating } = useUpdatePraktekLapangan();

    const onSubmit = (values: PraktekLapanganFormValues) => {
        const payload = {
            idBlok,
            namaKelompok: values.namaKelompok,
            idLokasipenempatan: Number(values.idLokasipenempatan),
            idDosenpembimbing: Number(values.idDosenpembimbing),
            kelompokpbl: Number(values.kelompokpbl),
            tipePresentasi: values.tipePresentasi,
        };

        if (isEdit && item) {
            updatePl({ id: item.idPrakteklapangan, payload }, {
                onSuccess: () => {
                    toast.success("Kelompok berhasil diperbarui");
                    onClose();
                },
                onError: (err: any) => toast.error(err.message || "Gagal memperbarui kelompok")
            });
        } else {
            createPl(payload, {
                onSuccess: () => {
                    toast.success("Kelompok berhasil dibuat");
                    onClose();
                },
                onError: (err: any) => toast.error(err.message || "Gagal membuat kelompok")
            });
        }
    };

    const isSubmitting = isCreating || isUpdating;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-xl rounded-3xl p-0 overflow-hidden border-none shadow-2xl">
                <DialogHeader className="bg-slate-50/80 px-8 py-6 border-b border-slate-100">
                    <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">
                        {isEdit ? "Edit Kelompok" : "Buat Kelompok Baru"}
                    </DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="p-8 space-y-6">
                        <FormField
                            control={form.control}
                            name="namaKelompok"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-xs font-black uppercase tracking-widest text-slate-400">Nama Kelompok</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Contoh: Kelompok PKL RS Margono"
                                            {...field}
                                            className="h-12 rounded-xl border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10 font-medium"
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="kelompokpbl"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-black uppercase tracking-widest text-slate-400">Basis Kelompok PBL</FormLabel>
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <FormControl>
                                                <SelectTrigger className="h-12 rounded-xl border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10 font-medium">
                                                    <SelectValue placeholder="Pilih PBL" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent className="rounded-xl border-slate-200 shadow-xl">
                                                {pblSummary?.data.groups.map((g: any) => (
                                                    <SelectItem key={g.kelompokpbl} value={String(g.kelompokpbl)} className="rounded-lg">
                                                        Kelompok PBL {g.kelompokpbl} ({g.studentCount} Mhs)
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="tipePresentasi"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-black uppercase tracking-widest text-slate-400">Model Presentasi</FormLabel>
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <FormControl>
                                                <SelectTrigger className="h-12 rounded-xl border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10 font-medium">
                                                    <SelectValue placeholder="Pilih Tipe" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent className="rounded-xl border-slate-200 shadow-xl">
                                                <SelectItem value="kelompok" className="rounded-lg">Per Kelompok</SelectItem>
                                                <SelectItem value="individu" className="rounded-lg">Per Individu (Satu-satu)</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="idDosenpembimbing"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-xs font-black uppercase tracking-widest text-slate-400">Dosen Pembimbing</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger className="h-12 rounded-xl border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10 font-medium">
                                                <SelectValue placeholder="Pilih Dosen Pembimbing" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent className="rounded-xl border-slate-200 shadow-xl max-h-[300px]">
                                            {dosenList?.data.map((d: any) => (
                                                <SelectItem key={d.idDosen} value={String(d.idDosen)} className="rounded-lg">
                                                    {d.namaDosen}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="idLokasipenempatan"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-xs font-black uppercase tracking-widest text-slate-400">Lokasi Penempatan</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger className="h-12 rounded-xl border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10 font-medium">
                                                <SelectValue placeholder="Pilih Lokasi RS / Rekanan" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent className="rounded-xl border-slate-200 shadow-xl">
                                            {rsList?.data.map((r: any) => (
                                                <SelectItem key={r.idRsrekanan} value={String(r.idRsrekanan)} className="rounded-lg">
                                                    {r.namaRs}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <DialogFooter className="pt-4 flex items-center justify-end gap-3 border-t border-slate-50 mt-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={onClose}
                                className="h-12 px-6 rounded-xl border-slate-200 text-slate-500 font-bold hover:bg-slate-50 transition-all flex items-center gap-2"
                            >
                                <X size={18} />
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="h-12 px-8 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md shadow-indigo-100 transition-all flex items-center gap-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 size={18} className="animate-spin" />
                                        Menyimpan...
                                    </>
                                ) : (
                                    <>
                                        <Save size={18} />
                                        {isEdit ? "Simpan Perubahan" : "Buat Kelompok"}
                                    </>
                                )}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
};
