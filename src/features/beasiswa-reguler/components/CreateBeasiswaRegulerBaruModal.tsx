"use client";

import { useState } from "react";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useForm, useFieldArray } from "react-hook-form";
import * as v from "valibot";
import { format } from "date-fns";
import { CalendarIcon, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { useCreateBeasiswaReguler } from "@/features/beasiswa-reguler/hooks/useBeasiswaReguler";
import { useQueryClient } from "@tanstack/react-query";
import { SubmissionStatusModal } from "./SubmissionStatusModal";

const formSchema = v.object({
    nama_beasiswa: v.pipe(v.string(), v.nonEmpty("Nama Beasiswa wajib diisi")),
    nama_penyelenggara: v.pipe(v.string(), v.nonEmpty("Nama Penyelenggara wajib diisi")),
    mulai_pendaftaran: v.date(),
    selesai_pendaftaran: v.date(),
    tahun: v.pipe(
        v.any(),
        v.transform((val) => Number(val)),
        v.number(),
        v.minValue(1900, "Tahun tidak valid")
    ),
    masa: v.pipe(v.string(), v.nonEmpty("Masa wajib diisi")),
    kuota: v.pipe(
        v.any(),
        v.transform((val) => Number(val)),
        v.number(),
        v.minValue(1, "Kuota minimal 1")
    ),
    minimal_ipk: v.pipe(
        v.any(),
        v.transform((val) => Number(val)),
        v.number(),
        v.minValue(0),
        v.maxValue(4)
    ),
    dimulai_semester: v.pipe(
        v.any(),
        v.transform((val) => Number(val)),
        v.number(),
        v.minValue(1)
    ),
    sampai_semester: v.pipe(
        v.any(),
        v.transform((val) => Number(val)),
        v.number(),
        v.minValue(1)
    ),
    minimal_sks: v.pipe(
        v.any(),
        v.transform((val) => Number(val)),
        v.number(),
        v.minValue(0)
    ),
    syarat_pendaftaran_file: v.optional(v.any()),
    daftar_dokumen: v.array(v.object({ value: v.string() })),
});

type BeasiswaRegulerBaruFormValues = v.InferOutput<typeof formSchema>;

export function CreateBeasiswaRegulerBaruModal() {
    const [open, setOpen] = useState(false);
    const [newDoc, setNewDoc] = useState("");
    const form = useForm<BeasiswaRegulerBaruFormValues>({
        resolver: valibotResolver(formSchema),
        defaultValues: {
            nama_beasiswa: "",
            nama_penyelenggara: "",
            masa: "",
            daftar_dokumen: [],
        }
    });

    const [statusModal, setStatusModal] = useState<{
        open: boolean;
        status: "success" | "error";
        message: string;
    }>({
        open: false,
        status: "success",
        message: "",
    });

    const { mutate, isPending } = useCreateBeasiswaReguler();
    const queryClient = useQueryClient();

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "daftar_dokumen",
    });

    function onSubmit(values: BeasiswaRegulerBaruFormValues) {
        const payload = {
            namaBeasiswa: values.nama_beasiswa,
            penyelenggara: values.nama_penyelenggara,
            tahunAkademik: values.tahun.toString(),
            masaBeasiswa: values.masa,
            kuota: values.kuota.toString(),
            minIpk: values.minimal_ipk.toString(),
            minSks: values.minimal_sks.toString(),
            startSemester: values.dimulai_semester.toString(),
            akhirSemester: values.sampai_semester.toString(),
            mulaiPendaftaran: format(values.mulai_pendaftaran, "yyyy-MM-dd"),
            selesaiPendaftaran: format(values.selesai_pendaftaran, "yyyy-MM-dd"),
            fileDeskripsi: values.syarat_pendaftaran_file || null,
            status: "Aktif",
            daftarDokumen: values.daftar_dokumen.map(d => d.value),
        };

        mutate(payload, {
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['beasiswaReguler'] });
                setOpen(false);
                setStatusModal({
                    open: true,
                    status: "success",
                    message: "Beasiswa reguler berhasil dibuat! Data telah tersimpan dalam sistem.",
                });
                form.reset();
            },
            onError: (error: Error) => {
                setStatusModal({
                    open: true,
                    status: "error",
                    message: `Gagal membuat beasiswa: ${error.message}. Silakan coba lagi.`,
                });
                console.error(error);
            }
        });
    }

    const handleAddDocument = () => {
        if (newDoc.trim()) {
            append({ value: newDoc });
            setNewDoc("");
        }
    };

    return (
        <>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs h-10 px-6 rounded-xl shadow-md shadow-indigo-100 transition-all">
                        Buat Beasiswa Reguler Baru
                    </Button>
                </DialogTrigger>
                <DialogContent className="rounded-2xl border-slate-100 shadow-2xl sm:max-w-2xl p-0 overflow-hidden">
                    <DialogHeader className="p-6 pb-0">
                        <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">
                            Beasiswa Reguler Baru
                        </DialogTitle>
                        <DialogDescription className="text-sm font-medium text-slate-400">
                            Lengkapi data beasiswa untuk proses pendaftaran dan seleksi yang akurat.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="p-6 pt-4 max-h-[70vh] overflow-y-auto">
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <FormField
                                        control={form.control}
                                        name="nama_beasiswa"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                    Nama Beasiswa
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Contoh: Beasiswa Unggulan"
                                                        className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="nama_penyelenggara"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                    Nama Penyelenggara
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Nama institusi"
                                                        className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <FormField
                                        control={form.control}
                                        name="mulai_pendaftaran"
                                        render={({ field }) => (
                                            <FormItem className="flex flex-col">
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                    Mulai Pendaftaran
                                                </FormLabel>
                                                <Popover>
                                                    <PopoverTrigger asChild>
                                                        <FormControl>
                                                            <Button
                                                                variant={"outline"}
                                                                className={cn(
                                                                    "h-11 rounded-xl border-slate-100 font-medium pl-3 text-left focus:ring-indigo-600/20",
                                                                    !field.value && "text-muted-foreground"
                                                                )}
                                                            >
                                                                {field.value ? (
                                                                    format(field.value, "dd/MM/yyyy")
                                                                ) : (
                                                                    <span>Pilih Tanggal</span>
                                                                )}
                                                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                            </Button>
                                                        </FormControl>
                                                    </PopoverTrigger>
                                                    <PopoverContent className="w-auto p-0" align="start">
                                                        <Calendar
                                                            mode="single"
                                                            selected={field.value}
                                                            onSelect={field.onChange}
                                                            disabled={(date) =>
                                                                date < new Date("1900-01-01")
                                                            }
                                                            initialFocus
                                                        />
                                                    </PopoverContent>
                                                </Popover>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="selesai_pendaftaran"
                                        render={({ field }) => (
                                            <FormItem className="flex flex-col">
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                    Selesai Pendaftaran
                                                </FormLabel>
                                                <Popover>
                                                    <PopoverTrigger asChild>
                                                        <FormControl>
                                                            <Button
                                                                variant={"outline"}
                                                                className={cn(
                                                                    "h-11 rounded-xl border-slate-100 font-medium pl-3 text-left focus:ring-indigo-600/20",
                                                                    !field.value && "text-muted-foreground"
                                                                )}
                                                            >
                                                                {field.value ? (
                                                                    format(field.value, "dd/MM/yyyy")
                                                                ) : (
                                                                    <span>Pilih Tanggal</span>
                                                                )}
                                                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                            </Button>
                                                        </FormControl>
                                                    </PopoverTrigger>
                                                    <PopoverContent className="w-auto p-0" align="start">
                                                        <Calendar
                                                            mode="single"
                                                            selected={field.value}
                                                            onSelect={field.onChange}
                                                            disabled={(date) =>
                                                                date < new Date("1900-01-01")
                                                            }
                                                            initialFocus
                                                        />
                                                    </PopoverContent>
                                                </Popover>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <FormField
                                        control={form.control}
                                        name="tahun"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                    Tahun
                                                </FormLabel>
                                                <FormControl>
                                                    <Input type="number" className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="masa"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                    Masa
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="1 Tahun"
                                                        className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <FormField
                                        control={form.control}
                                        name="kuota"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                    Kuota
                                                </FormLabel>
                                                <FormControl>
                                                    <Input type="number" className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="minimal_ipk"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                    Minimal IPK
                                                </FormLabel>
                                                <FormControl>
                                                    <Input type="number" step="0.01" className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <FormField
                                        control={form.control}
                                        name="dimulai_semester"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                    Mulai Semester
                                                </FormLabel>
                                                <FormControl>
                                                    <Input type="number" className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="sampai_semester"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                    Sampai Semester
                                                </FormLabel>
                                                <FormControl>
                                                    <Input type="number" className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <FormField
                                        control={form.control}
                                        name="minimal_sks"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                    Minimal SKS
                                                </FormLabel>
                                                <FormControl>
                                                    <Input type="number" className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="syarat_pendaftaran_file"
                                        render={({ field: { value, onChange, ...fieldProps } }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                    Syarat Pendaftaran
                                                </FormLabel>
                                                <FormControl>
                                                    <Input
                                                        {...fieldProps}
                                                        type="file"
                                                        onChange={(e) =>
                                                            onChange(e.target.files?.[0] ?? undefined)
                                                        }
                                                        className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium file:mr-4 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 file:transition-colors"
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>

                                <div className="space-y-3">
                                    <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                        Daftar Dokumen
                                    </FormLabel>
                                    <div className="flex gap-2">
                                        <Input
                                            value={newDoc}
                                            onChange={(e) => setNewDoc(e.target.value)}
                                            placeholder="Nama dokumen (contoh: Surat Pernyataan)"
                                            className="h-10 text-sm rounded-xl border-slate-100 focus-visible:ring-indigo-600/20"
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter") {
                                                    e.preventDefault();
                                                    handleAddDocument();
                                                }
                                            }}
                                        />
                                        <Button
                                            type="button"
                                            size="icon"
                                            onClick={handleAddDocument}
                                            disabled={!newDoc.trim()}
                                            className="h-10 w-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shrink-0"
                                        >
                                            <Plus size={18} />
                                        </Button>
                                    </div>
                                    <div className="flex flex-wrap gap-2 min-h-[52px] p-3 rounded-xl border border-slate-100 bg-slate-50/50">
                                        {fields.map((field, index) => (
                                            <Badge
                                                key={field.id}
                                                variant="secondary"
                                                className="pl-3 pr-1 py-1.5 h-8 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-indigo-100 gap-1"
                                            >
                                                <span className="text-xs font-semibold">{field.value}</span>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => remove(index)}
                                                    className="h-5 w-5 rounded-full hover:bg-indigo-200/50 hover:text-indigo-800 -mr-0.5"
                                                >
                                                    <X size={12} />
                                                </Button>
                                            </Badge>
                                        ))}
                                        {fields.length === 0 && (
                                            <span className="text-xs text-slate-400 font-medium italic self-center">
                                                Belum ada dokumen
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <DialogFooter className="pt-4 gap-3 border-t border-slate-100">
                                    <DialogClose asChild>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            className="rounded-xl border-slate-200 font-bold text-xs text-slate-600 hover:bg-slate-50 h-10 px-6"
                                        >
                                            Batal
                                        </Button>
                                    </DialogClose>
                                    <Button
                                        type="submit"
                                        disabled={isPending}
                                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-8 shadow-md shadow-indigo-100 transition-all disabled:opacity-70"
                                    >
                                        {isPending ? "Menyimpan..." : "Simpan"}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </Form>
                    </div>
                </DialogContent>
            </Dialog>

            <SubmissionStatusModal
                isOpen={statusModal.open}
                onOpenChange={(open) => setStatusModal((prev) => ({ ...prev, open }))}
                status={statusModal.status}
                message={statusModal.message}
            />
        </>
    );
}
