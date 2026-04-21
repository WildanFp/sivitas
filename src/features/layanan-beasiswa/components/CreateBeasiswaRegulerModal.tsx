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

const formSchema = v.object({
    nama_beasiswa: v.pipe(v.string(), v.nonEmpty("Nama Beasiswa wajib diisi")),
    nama_mahasiswa: v.pipe(v.string(), v.nonEmpty("Nama Mahasiswa wajib diisi")),
    semester: v.pipe(v.number(), v.minValue(1, "Semester minimal 1")),
    ipk: v.pipe(v.number(), v.minValue(0), v.maxValue(4)),
    sks: v.pipe(v.number(), v.minValue(0)),
    status: v.string(),
});

type CreateBeasiswaRegulerFormValues = v.InferOutput<typeof formSchema>;

export function CreateBeasiswaRegulerModal() {
    const form = useForm<CreateBeasiswaRegulerFormValues>({
        resolver: valibotResolver(formSchema),
        defaultValues: {
            nama_beasiswa: "",
            nama_mahasiswa: "",
            semester: 1,
            ipk: 0,
            sks: 0,
            status: "Menunggu",
        },
    });

    function onSubmit(values: CreateBeasiswaRegulerFormValues) {
        toast.success("Pengajuan beasiswa berhasil dibuat!");
        console.log(values);
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs h-10 px-6 rounded-xl shadow-md shadow-indigo-100 transition-all">
                    Pengajuan Beasiswa Reguler
                </Button>
            </DialogTrigger>
            <DialogContent className="rounded-2xl border-slate-100 shadow-2xl sm:max-w-xl p-0 overflow-hidden">
                <DialogHeader className="p-6 pb-0">
                    <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">
                        Pengajuan Beasiswa Reguler
                    </DialogTitle>
                    <DialogDescription className="text-sm font-medium text-slate-400">
                        Isi data pengajuan untuk mendukung proses seleksi beasiswa.
                    </DialogDescription>
                </DialogHeader>
                <div className="p-6 pt-4">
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
                                                    placeholder="Contoh: Beasiswa BI"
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
                                    name="nama_mahasiswa"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                Nama Mahasiswa
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Nama Lengkap"
                                                    className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 font-medium"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                                <FormField
                                    control={form.control}
                                    name="semester"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                Semester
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
                                    name="ipk"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                IPK
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    step="0.01"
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
                                    name="sks"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                                SKS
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
