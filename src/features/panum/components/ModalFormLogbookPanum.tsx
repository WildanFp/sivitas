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
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import * as v from "valibot";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Loader2, FileText, ClipboardList } from "lucide-react";
import type { JadwalRotasiPanumItem } from "../types";
import type { PostLogbookPanumBody } from "../types";
import { cn } from "@/lib/utils";

interface ModalFormLogbookPanumProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSubmit: (form: PostLogbookPanumBody) => Promise<void>;
    isPending: boolean;
    selectedJadwal: JadwalRotasiPanumItem | null;
    staseOptions: { name: string; id: number }[];
    kegiatanOptions: { idKegiatancoass: number; nama: string }[];
    onNotif?: (message: string) => void;
}

const formSchema = v.object({
    id_jadwalrotasi_panum: v.pipe(v.number(), v.minValue(1, "Jadwal tidak valid")),
    id_stase: v.optional(v.number()),
    id_kegiatan_coass: v.optional(v.number()),
    tanggal: v.pipe(v.string(), v.nonEmpty("Tanggal belum dipilih")),
    kasus: v.pipe(v.string(), v.nonEmpty("Kasus belum diisi")),
    file: v.instance(File, "File lampiran belum diisi"),
});

type LogbookPanumFormValues = v.InferOutput<typeof formSchema>;

export function ModalFormLogbookPanum({
    open,
    onOpenChange,
    onSubmit,
    isPending,
    selectedJadwal,
    staseOptions,
    kegiatanOptions,
    onNotif,
}: ModalFormLogbookPanumProps) {
    const form = useForm<LogbookPanumFormValues>({
        resolver: valibotResolver(formSchema),
        defaultValues: {
            id_jadwalrotasi_panum: selectedJadwal?.idJadwalrotasiPanum ?? undefined,
            tanggal: "",
            kasus: "",
        },
    });

    React.useEffect(() => {
        if (open && selectedJadwal) {
            form.reset({
                id_jadwalrotasi_panum: selectedJadwal.idJadwalrotasiPanum,
                tanggal: "",
                kasus: "",
                id_stase: undefined,
                id_kegiatan_coass: undefined,
                file: undefined,
            });
        }
    }, [open, selectedJadwal, form]);

    const onFormSubmit = async (values: LogbookPanumFormValues) => {
        if (!values.id_kegiatan_coass && kegiatanOptions.length > 0) {
            onNotif?.("Jenis kegiatan belum dipilih");
            return;
        }
        await onSubmit({
            ...values,
            id_jadwalrotasi_panum: values.id_jadwalrotasi_panum,
            file: values.file,
        });
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px] rounded-2xl p-6 gap-6">
                <DialogHeader className="p-0 pb-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50">
                            <ClipboardList className="h-5 w-5 text-indigo-600" />
                        </div>
                        <div>
                            <DialogTitle className="text-lg font-semibold text-slate-800 tracking-tight">
                                Tambah Logbook
                            </DialogTitle>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-0.5">
                                Kegiatan Panum
                            </p>
                        </div>
                    </div>
                </DialogHeader>
                <div className="text-sm text-slate-500">
                    Tambahkan kegiatan logbook panum agar informasi kegiatan
                    dapat terdokumentasi dengan baik.
                </div>
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onFormSubmit)}
                        className="flex flex-col gap-4"
                    >
                        {staseOptions.length > 0 && (
                            <FormField
                                control={form.control}
                                name="id_stase"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-semibold text-slate-700">
                                            Stase
                                        </FormLabel>
                                        <Select
                                            value={field.value != null ? String(field.value) : ""}
                                            onValueChange={(v: string) => field.onChange(v ? Number(v) : undefined)}
                                        >
                                            <FormControl>
                                                <SelectTrigger className="h-11 rounded-xl border-slate-200 focus-visible:ring-indigo-600/20">
                                                    <SelectValue placeholder="Pilih stase" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {staseOptions.map((s) => (
                                                    <SelectItem
                                                        key={s.id}
                                                        value={String(s.id)}
                                                    >
                                                        {s.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        )}
                        {kegiatanOptions.length > 0 && (
                            <FormField
                                control={form.control}
                                name="id_kegiatan_coass"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-semibold text-slate-700">
                                            Jenis Kegiatan
                                        </FormLabel>
                                        <Select
                                            value={field.value != null ? String(field.value) : ""}
                                            onValueChange={(v: string) => field.onChange(v ? Number(v) : undefined)}
                                        >
                                            <FormControl>
                                                <SelectTrigger className="h-11 rounded-xl border-slate-200 focus-visible:ring-indigo-600/20">
                                                    <SelectValue placeholder="Pilih jenis kegiatan" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {kegiatanOptions.map((k) => (
                                                    <SelectItem
                                                        key={k.idKegiatancoass}
                                                        value={String(k.idKegiatancoass)}
                                                    >
                                                        {k.nama}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        )}
                        <FormField
                            control={form.control}
                            name="tanggal"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-xs font-semibold text-slate-700">
                                        Tanggal <span className="text-red-500">*</span>
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            type="date"
                                            className="h-11 rounded-xl border-slate-200 focus-visible:ring-indigo-600/20"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="kasus"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-xs font-semibold text-slate-700">
                                        Kasus <span className="text-red-500">*</span>
                                    </FormLabel>
                                    <FormControl>
                                        <Textarea
                                            className="min-h-[100px] rounded-xl border-slate-200 focus-visible:ring-indigo-600/20 resize-none"
                                            placeholder="Deskripsi kasus..."
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="file"
                            render={({ field: { value, onChange, ...fieldProps } }) => (
                                <FormItem>
                                    <FormLabel className="text-xs font-semibold text-slate-700">
                                        File Lampiran (PDF) <span className="text-red-500">*</span>
                                    </FormLabel>
                                    <FormControl>
                                        <div className="relative">
                                            <Input
                                                type="file"
                                                accept=".pdf"
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.files?.[0] ?? undefined)}
                                                className="h-11 rounded-xl border-slate-200 focus-visible:ring-indigo-600/20 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                                                {...fieldProps}
                                            />
                                            <FileText className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
                                        </div>
                                    </FormControl>
                                    <p className="text-[10px] font-semibold text-slate-400">
                                        Ukuran maksimal 5MB
                                    </p>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex gap-3 pt-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => onOpenChange(false)}
                                disabled={isPending}
                                className="flex-1 h-11 rounded-xl border-slate-200 hover:bg-slate-50"
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={isPending}
                                className="flex-1 h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl"
                            >
                                {isPending ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                    "Simpan Data"
                                )}
                            </Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
