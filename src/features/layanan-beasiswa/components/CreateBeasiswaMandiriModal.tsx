"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { useForm } from "react-hook-form";
import * as v from "valibot";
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
import { toast } from "sonner";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const formSchema = v.object({
    tahun: v.pipe(v.number(), v.minValue(1900, "Tahun tidak valid")),
    periode: v.pipe(v.string(), v.nonEmpty("Periode wajib diisi")),
    nama_beasiswa: v.pipe(v.string(), v.nonEmpty("Nama Beasiswa wajib diisi")),
    nama_penyelenggara: v.pipe(v.string(), v.nonEmpty("Nama Penyelenggara wajib diisi")),
    masa: v.pipe(v.string(), v.nonEmpty("Masa wajib diisi")),
    mahasiswa: v.pipe(v.string(), v.nonEmpty("Mahasiswa wajib diisi")),
    dimulai_semester: v.pipe(v.number(), v.minValue(1, "Semester minimal 1")),
    sampai_semester: v.pipe(v.number(), v.minValue(1, "Semester minimal 1")),
    file_pendukung: v.optional(v.any()),
    keterangan: v.optional(v.string()),
    status: v.string(),
});

type CreateBeasiswaMandiriFormValues = v.InferOutput<typeof formSchema>;

export function CreateBeasiswaMandiriModal() {
    const form = useForm<CreateBeasiswaMandiriFormValues>({
        resolver: valibotResolver(formSchema),
        defaultValues: {
            tahun: 2025,
            periode: "2025",
            nama_beasiswa: "",
            nama_penyelenggara: "",
            masa: "1 Tahun",
            mahasiswa: "",
            dimulai_semester: 1,
            sampai_semester: 1,
            file_pendukung: undefined,
            keterangan: "",
            status: "Menunggu",
        },
    });

    function onSubmit(values: CreateBeasiswaMandiriFormValues) {
        toast.success("Pengajuan beasiswa mandiri berhasil dibuat!");
        console.log(values);
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs h-10 px-6 rounded-xl shadow-md shadow-indigo-100 transition-all">
                    Pengajuan Beasiswa Mandiri
                </Button>
            </DialogTrigger>
            <DialogContent className="rounded-2xl border-slate-100 shadow-2xl sm:max-w-2xl p-0 overflow-hidden">
                <DialogHeader className="p-6 pb-0">
                    <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">
                        Pengajuan Beasiswa Mandiri
                    </DialogTitle>
                    <DialogDescription className="text-sm font-medium text-slate-400">
                        Lengkapi data beasiswa mandiri untuk proses seleksi yang transparan.
                    </DialogDescription>
                </DialogHeader>
                <div className="p-6 pt-4 max-h-[70vh] overflow-y-auto">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                                <FormField
                                    control={form.control}
                                    name="tahun"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                Tahun
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium"
                                                    {...field}
                                                    onChange={(e) =>
                                                        field.onChange(
                                                            Number(e.target.value) || 0
                                                        )
                                                    }
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="periode"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                Periode
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="2025"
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
                                    name="nama_beasiswa"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                Nama Beasiswa
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Nama program beasiswa"
                                                    className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                                <FormField
                                    control={form.control}
                                    name="nama_penyelenggara"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                Penyelenggara
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Nama institusi/lembaga"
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
                                <FormField
                                    control={form.control}
                                    name="mahasiswa"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                Mahasiswa
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Nama mahasiswa"
                                                    className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                                <FormField
                                    control={form.control}
                                    name="dimulai_semester"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                Mulai Semester
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium"
                                                    {...field}
                                                    onChange={(e) =>
                                                        field.onChange(
                                                            Number(e.target.value) || 0
                                                        )
                                                    }
                                                />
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
                                                <Input
                                                    type="number"
                                                    className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium"
                                                    {...field}
                                                    onChange={(e) =>
                                                        field.onChange(
                                                            Number(e.target.value) || 0
                                                        )
                                                    }
                                                />
                                            </FormControl>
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
                                                Status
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
                                                    <SelectItem value="Menunggu">
                                                        Menunggu
                                                    </SelectItem>
                                                    <SelectItem value="Disetujui">
                                                        Disetujui
                                                    </SelectItem>
                                                    <SelectItem value="Ditolak">
                                                        Ditolak
                                                    </SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name="file_pendukung"
                                render={({ field: { value, onChange, ...fieldProps } }) => (
                                    <FormItem>
                                        <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                            File Pendukung
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                {...fieldProps}
                                                type="file"
                                                onChange={(e) =>
                                                    onChange(
                                                        e.target.files?.[0] ?? undefined
                                                    )
                                                }
                                                className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium file:mr-4 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 file:transition-colors"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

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
                                                placeholder="Tambahkan keterangan (opsional)..."
                                                className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 min-h-[88px] font-medium resize-none"
                                                {...field}
                                            />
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
