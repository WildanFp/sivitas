"use client";

import * as React from "react";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { CalendarIcon, Paperclip } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as v from "valibot";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

const JENIS_IZIN_OPTIONS = [
    "Sakit",
    "Kedukaan",
    "Kegiatan Lomba",
    "Lainnya",
] as const;

const STATUS_IZIN_OPTIONS = ["Menunggu", "Disetujui", "Ditolak"] as const;

const formSchema = v.pipe(
    v.object({
        nama_mahasiswa: v.pipe(v.string(), v.nonEmpty("Nama Mahasiswa wajib diisi")),
        periode: v.object({
            from: v.optional(v.date()),
            to: v.optional(v.date()),
        }),
        jenis_izin: v.picklist([...JENIS_IZIN_OPTIONS], "Jenis Izin wajib dipilih"),
        keterangan: v.pipe(v.string(), v.nonEmpty("Keterangan wajib diisi")),
        berkas_pendukung: v.optional(v.instance(File)),
        status: v.picklist([...STATUS_IZIN_OPTIONS], "Status Izin wajib dipilih"),
    }),
    v.forward(
        v.check(
            ({ periode }) => !!periode.from && !!periode.to,
            "Tanggal awal dan akhir wajib diisi"
        ),
        ["periode"]
    )
);

type CreateIzinFormValues = v.InferOutput<typeof formSchema>;

const defaultValues: CreateIzinFormValues = {
    nama_mahasiswa: "",
    periode: { from: undefined, to: undefined },
    jenis_izin: "Sakit",
    keterangan: "",
    berkas_pendukung: undefined,
    status: "Menunggu",
};

export function CreateIzinModal() {
    const [open, setOpen] = React.useState(false);
    const fileInputRef = React.useRef<HTMLDivElement>(null);

    const form = useForm<CreateIzinFormValues>({
        resolver: valibotResolver(formSchema),
        defaultValues,
    });

    function onSubmit(values: CreateIzinFormValues) {
        const payload = {
            ...values,
            periode: {
                from: values.periode.from?.toISOString() ?? null,
                to: values.periode.to?.toISOString() ?? null,
            },
            berkas_pendukung: values.berkas_pendukung ?? null,
        };

        toast.success("Pengajuan izin berhasil dibuat!");
        setOpen(false);
        form.reset(defaultValues);
        const fileEl = fileInputRef.current?.querySelector<HTMLInputElement>(
            'input[type="file"]'
        );
        if (fileEl) fileEl.value = "";
        // TODO: integrate to API/service once endpoint exists
        void payload;
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs h-10 px-6 rounded-xl shadow-md shadow-indigo-100 transition-all">
                    Buat Izin
                </Button>
            </DialogTrigger>

            <DialogContent className="rounded-2xl border-slate-100 shadow-2xl sm:max-w-2xl p-0 overflow-hidden">
                <DialogHeader className="p-6 pb-0">
                    <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">
                        Buat Pengajuan Izin
                    </DialogTitle>
                    <DialogDescription className="text-sm font-medium text-slate-400">
                        Isi data pengajuan untuk membantu proses verifikasi dan persetujuan.
                    </DialogDescription>
                </DialogHeader>

                <div className="p-6 pt-4">
                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="space-y-5"
                        >
                            <FormField
                                control={form.control}
                                name="nama_mahasiswa"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                            Nama Mahasiswa
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Nama lengkap"
                                                className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <FormField
                                    control={form.control}
                                    name="periode"
                                    render={({ field }) => {
                                        const from = field.value?.from;
                                        const to = field.value?.to;

                                        return (
                                            <FormItem className="sm:col-span-2">
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                    Tanggal Awal - Tanggal Akhir
                                                </FormLabel>
                                                <Popover>
                                                    <PopoverTrigger asChild>
                                                        <FormControl>
                                                            <Button
                                                                type="button"
                                                                variant="outline"
                                                                className={cn(
                                                                    "w-full justify-start text-left font-normal rounded-xl border-slate-100 h-10 bg-white",
                                                                    !from && "text-slate-400"
                                                                )}
                                                            >
                                                                <CalendarIcon className="mr-2 h-4 w-4 text-slate-400" />
                                                                {from ? (
                                                                    to ? (
                                                                        <>
                                                                            {format(from, "dd MMM yyyy", {
                                                                                locale: id,
                                                                            })}{" "}
                                                                            <span className="text-slate-300">
                                                                                →
                                                                            </span>{" "}
                                                                            {format(to, "dd MMM yyyy", {
                                                                                locale: id,
                                                                            })}
                                                                        </>
                                                                    ) : (
                                                                        format(from, "dd MMM yyyy", {
                                                                            locale: id,
                                                                        })
                                                                    )
                                                                ) : (
                                                                    <span>Pilih rentang tanggal</span>
                                                                )}
                                                            </Button>
                                                        </FormControl>
                                                    </PopoverTrigger>
                                                    <PopoverContent
                                                        className="w-auto p-0 rounded-2xl border-slate-100 shadow-xl"
                                                        align="start"
                                                    >
                                                        <Calendar
                                                            mode="range"
                                                            selected={field.value as any}
                                                            onSelect={(range) =>
                                                                field.onChange(
                                                                    range ?? {
                                                                        from: undefined,
                                                                        to: undefined,
                                                                    }
                                                                )
                                                            }
                                                            numberOfMonths={2}
                                                            initialFocus
                                                            className="rounded-2xl"
                                                        />
                                                    </PopoverContent>
                                                </Popover>
                                                <FormMessage />
                                            </FormItem>
                                        );
                                    }}
                                />

                                <FormField
                                    control={form.control}
                                    name="jenis_izin"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                Jenis Izin
                                            </FormLabel>
                                            <Select
                                                onValueChange={field.onChange}
                                                value={field.value}
                                            >
                                                <FormControl>
                                                    <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white font-medium">
                                                        <SelectValue placeholder="Pilih Jenis Izin" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {JENIS_IZIN_OPTIONS.map((option) => (
                                                        <SelectItem key={option} value={option}>
                                                            {option}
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
                                    name="status"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                Status Izin
                                            </FormLabel>
                                            <Select
                                                onValueChange={field.onChange}
                                                value={field.value}
                                            >
                                                <FormControl>
                                                    <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white font-medium">
                                                        <SelectValue placeholder="Pilih Status" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {STATUS_IZIN_OPTIONS.map((option) => (
                                                        <SelectItem key={option} value={option}>
                                                            {option}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name="keterangan"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                            Keterangan
                                        </FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Tulis keterangan singkat..."
                                                className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium min-h-28"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="berkas_pendukung"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                            Berkas Pendukung
                                        </FormLabel>
                                        <FormControl>
                                            <div ref={fileInputRef} className="space-y-2">
                                                <Input
                                                    type="file"
                                                    accept=".pdf,.doc,.docx,image/*"
                                                    className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium file:mr-4 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-indigo-600 hover:file:bg-indigo-100"
                                                    onChange={(e) =>
                                                        field.onChange(
                                                            e.target.files?.[0] ?? undefined
                                                        )
                                                    }
                                                    onBlur={field.onBlur}
                                                />
                                                {field.value && (
                                                    <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                                                        <Paperclip size={12} />
                                                        {field.value.name}
                                                    </p>
                                                )}
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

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
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-8 shadow-md shadow-indigo-100 transition-all"
                                >
                                    Simpan
                                </Button>
                            </DialogFooter>
                        </form>
                    </Form>
                </div>
            </DialogContent>
        </Dialog>
    );
}

