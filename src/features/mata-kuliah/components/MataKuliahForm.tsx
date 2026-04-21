"use client";

import { useState, useEffect } from "react";
import * as v from "valibot";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Card,
    CardContent,
} from "@/components/ui/card";
import { toast } from "sonner";
import { useCreateMataKuliah, useUpdateMataKuliah, useKelompokMatakuliahList, useMetodekuliahList } from "../hooks/useMataKuliah";
import { CreateMataKuliahPayload, MataKuliah } from "../types";
import { BookOpen, CalendarIcon, CheckCircle2, ClipboardList, BookMarked, Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";

// ── Valibot Schema ──────────────────────────────────────────────────────
const mataKuliahFormSchema = v.object({
    // Informasi Umum
    kodeMatakuliah: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    namaMatakuliah: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    idKelompokMatakuliah: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    idMetodekuliah: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),

    // Beban Studi (SKS)
    sks: v.pipe(v.string(), v.minLength(1, "Wajib diisi")), // Input as string from form, convert to number
    sksTatapmuka: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    sksPrakteklapangan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    sksSimulasi: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),

    // Efektifitas
    tanggalMulaiEfektif: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    tanggalAkhirEfektif: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
});

type FormValues = v.InferOutput<typeof mataKuliahFormSchema>;

// ── Steps Configuration ─────────────────────────────────────────────────
const steps = [
    {
        id: 1,
        title: "Informasi Umum",
        icon: BookOpen,
        description: "Kode, Nama, Kelompok & Metode",
        fields: [
            "kodeMatakuliah", "namaMatakuliah", "idKelompokMatakuliah", "idMetodekuliah"
        ]
    },
    {
        id: 2,
        title: "Beban SKS",
        icon: Layers,
        description: "Rincian bobot SKS",
        fields: [
            "sks", "sksTatapmuka", "sksPrakteklapangan", "sksSimulasi"
        ]
    },
    {
        id: 3,
        title: "Periode Efektif",
        icon: CalendarIcon,
        description: "Masa berlaku mata kuliah",
        fields: [
            "tanggalMulaiEfektif", "tanggalAkhirEfektif"
        ]
    }
];

interface MataKuliahFormProps {
    onSuccess?: () => void;
    editData?: MataKuliah;
}

export function MataKuliahForm({ onSuccess, editData }: MataKuliahFormProps) {
    const isEditMode = !!editData;
    const createMutation = useCreateMataKuliah();
    const updateMutation = useUpdateMataKuliah();
    const { data: kelompokData, isLoading: isLoadingKelompok } = useKelompokMatakuliahList();
    const { data: metodeData, isLoading: isLoadingMetode } = useMetodekuliahList();
    const [currentStep, setCurrentStep] = useState(1);

    const form = useForm<FormValues>({
        resolver: valibotResolver(mataKuliahFormSchema),
        defaultValues: editData ? {
            kodeMatakuliah: editData.kodeMatakuliah,
            namaMatakuliah: editData.namaMatakuliah,
            idKelompokMatakuliah: String(editData.idKelompokMatakuliah),
            idMetodekuliah: String(editData.idMetodekuliah),
            sks: String(editData.sks),
            sksTatapmuka: String(editData.sksTatapmuka),
            sksPrakteklapangan: String(editData.sksPrakteklapangan),
            sksSimulasi: String(editData.sksSimulasi),
            tanggalMulaiEfektif: editData.tanggalMulaiEfektif, // Assuming ISO format "2025-10-06T00:00:00.000Z" usually works with date picker if formatted, or just keep string
            tanggalAkhirEfektif: editData.tanggalAkhirEfektif,
        } : {
            kodeMatakuliah: "",
            namaMatakuliah: "",
            idKelompokMatakuliah: "",
            idMetodekuliah: "",
            sks: "0",
            sksTatapmuka: "0",
            sksPrakteklapangan: "0",
            sksSimulasi: "0",
            tanggalMulaiEfektif: "",
            tanggalAkhirEfektif: "",
        },
        mode: "onSubmit"
    });

    const nextStep = async () => {
        const fields = steps[currentStep - 1].fields;
        const isValid = await form.trigger(fields as any);
        if (isValid) {
            setCurrentStep((prev) => Math.min(prev + 1, steps.length));
        }
    };

    const prevStep = () => {
        setCurrentStep((prev) => Math.max(prev - 1, 1));
    };

    function onSubmit(values: FormValues) {
        const payload: CreateMataKuliahPayload = {
            kodeMatakuliah: values.kodeMatakuliah,
            namaMatakuliah: values.namaMatakuliah,
            idKelompokMatakuliah: parseInt(values.idKelompokMatakuliah, 10),
            idMetodekuliah: parseInt(values.idMetodekuliah, 10),
            sks: parseInt(values.sks, 10),
            sksTatapmuka: parseInt(values.sksTatapmuka, 10),
            sksPrakteklapangan: parseInt(values.sksPrakteklapangan, 10),
            sksSimulasi: parseInt(values.sksSimulasi, 10),
            tanggalMulaiEfektif: values.tanggalMulaiEfektif,
            tanggalAkhirEfektif: values.tanggalAkhirEfektif,
        };

        const promise = isEditMode && editData
            ? updateMutation.mutateAsync({ id: editData.idMatakuliah, payload }).then((res) => {
                onSuccess?.();
                return res;
            })
            : createMutation.mutateAsync(payload).then((res) => {
                form.reset();
                onSuccess?.();
                return res;
            });

        toast.promise(promise, {
            loading: isEditMode ? "Memperbarui mata kuliah..." : "Menambahkan mata kuliah...",
            success: (res) => res?.detail || (isEditMode ? "Mata kuliah berhasil diperbarui!" : "Mata kuliah berhasil ditambahkan!"),
            error: (err: any) => err?.response?.data?.detail || (isEditMode ? "Gagal memperbarui mata kuliah." : "Gagal menambahkan mata kuliah."),
        });
    }

    return (
        <Card className="w-full border-none shadow-none bg-transparent">
            {/* Header / Wizard Progress */}
            <div className="bg-slate-50 border-b border-slate-100 p-6 -mx-6 -mt-6 mb-6">
                <div className="flex items-center justify-between relative max-w-2xl mx-auto">
                    {/* Progress Line */}
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0" />
                    <div
                        className="absolute top-1/2 left-0 h-0.5 bg-indigo-600 -translate-y-1/2 z-0 transition-all duration-500"
                        style={{
                            width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
                        }}
                    />

                    {steps.map((step) => {
                        const Icon = step.icon;
                        const isActive = currentStep >= step.id;
                        const isCurrent = currentStep === step.id;

                        return (
                            <div key={step.id} className="relative z-10 flex flex-col items-center gap-2 bg-slate-50 px-2">
                                <div
                                    className={cn(
                                        "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                                        isCurrent
                                            ? "bg-indigo-600 text-white ring-4 ring-indigo-100 shadow-lg scale-110"
                                            : isActive
                                                ? "bg-indigo-600 text-white"
                                                : "bg-white border-2 border-slate-200 text-slate-400"
                                    )}
                                >
                                    {isActive && step.id < currentStep ? (
                                        <CheckCircle2 size={20} />
                                    ) : (
                                        <Icon size={20} />
                                    )}
                                </div>
                                <span
                                    className={cn(
                                        "text-[10px] font-black uppercase tracking-widest hidden md:block",
                                        isCurrent ? "text-indigo-600" : "text-slate-400"
                                    )}
                                >
                                    {step.title}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <CardContent className="p-0">
                <div className="flex flex-col gap-1.5 mb-8">
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-inner">
                            {(() => {
                                const Icon = steps[currentStep - 1].icon;
                                return <Icon size={18} />;
                            })()}
                        </div>
                        {steps[currentStep - 1].title}
                    </h2>
                    <p className="text-sm font-medium text-slate-400 ml-11">
                        {steps[currentStep - 1].description}
                    </p>
                </div>

                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        onKeyDown={(e) => {
                            // Prevent Enter key from submitting the form
                            if (e.key === 'Enter' && e.target instanceof HTMLInputElement) {
                                e.preventDefault();
                            }
                        }}
                        className="space-y-6"
                    >

                        {/* Step 1: Informasi Umum */}
                        {currentStep === 1 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="kodeMatakuliah" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kode Mata Kuliah</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl border-slate-200 focus:ring-indigo-500" placeholder="TIK1234" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="namaMatakuliah" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nama Mata Kuliah</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl border-slate-200 focus:ring-indigo-500" placeholder="Pemrograman Web Lanjut" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="idKelompokMatakuliah" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kelompok Mata Kuliah</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl><SelectTrigger type="button" className="h-11 rounded-xl border-slate-200"><SelectValue placeholder={isLoadingKelompok ? "Memuat..." : "Pilih Kelompok"} /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    {isLoadingKelompok ? (
                                                        <SelectItem value="_loading" disabled>Memuat...</SelectItem>
                                                    ) : (
                                                        kelompokData?.data?.map((item) => (
                                                            <SelectItem key={item.idKelompokMatakuliah} value={String(item.idKelompokMatakuliah)}>
                                                                {item.deskripsi}
                                                            </SelectItem>
                                                        ))
                                                    )}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="idMetodekuliah" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Metode Kuliah</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl><SelectTrigger type="button" className="h-11 rounded-xl border-slate-200"><SelectValue placeholder={isLoadingMetode ? "Memuat..." : "Pilih Metode"} /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    {isLoadingMetode ? (
                                                        <SelectItem value="_loading" disabled>Memuat...</SelectItem>
                                                    ) : (
                                                        metodeData?.data?.map((item) => (
                                                            <SelectItem key={item.idMetodekuliah} value={String(item.idMetodekuliah)}>
                                                                {item.deskripsi}
                                                            </SelectItem>
                                                        ))
                                                    )}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                            </div>
                        )}

                        {/* Step 2: Beban SKS */}
                        {currentStep === 2 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="grid grid-cols-2 gap-6">
                                    <FormField control={form.control} name="sks" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">SKS Total</FormLabel>
                                            <FormControl><Input type="number" className="h-11 rounded-xl border-slate-200" placeholder="3" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="sksTatapmuka" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">SKS Tatap Muka</FormLabel>
                                            <FormControl><Input type="number" className="h-11 rounded-xl border-slate-200" placeholder="2" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="sksPrakteklapangan" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">SKS Praktek</FormLabel>
                                            <FormControl><Input type="number" className="h-11 rounded-xl border-slate-200" placeholder="1" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="sksSimulasi" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">SKS Simulasi</FormLabel>
                                            <FormControl><Input type="number" className="h-11 rounded-xl border-slate-200" placeholder="0" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                            </div>
                        )}

                        {/* Step 3: Efektifitas */}
                        {currentStep === 3 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="tanggalMulaiEfektif" render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mulai Efektif</FormLabel>
                                            <Popover>
                                                <PopoverTrigger asChild>
                                                    <FormControl>
                                                        <Button
                                                            type="button"
                                                            variant={"outline"}
                                                            className={cn(
                                                                "w-full pl-4 text-left font-medium rounded-xl border-slate-200 h-11 transition-all hover:bg-slate-50",
                                                                !field.value && "text-muted-foreground"
                                                            )}
                                                        >
                                                            {field.value ? (
                                                                format(new Date(field.value), "PPP")
                                                            ) : (
                                                                <span>Pilih tanggal</span>
                                                            )}
                                                            <CalendarIcon className="ml-auto h-4 w-4 text-indigo-600 opacity-80" />
                                                        </Button>
                                                    </FormControl>
                                                </PopoverTrigger>
                                                <PopoverContent className="w-auto p-0 rounded-2xl border-slate-100 shadow-xl" align="start">
                                                    <Calendar
                                                        mode="single"
                                                        selected={field.value ? new Date(field.value) : undefined}
                                                        onSelect={(date) => field.onChange(date ? format(date, "yyyy-MM-dd") : "")}
                                                        initialFocus
                                                        className="rounded-2xl"
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                            <FormMessage />
                                        </FormItem>
                                    )} />

                                    <FormField control={form.control} name="tanggalAkhirEfektif" render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Akhir Efektif</FormLabel>
                                            <Popover>
                                                <PopoverTrigger asChild>
                                                    <FormControl>
                                                        <Button
                                                            type="button"
                                                            variant={"outline"}
                                                            className={cn(
                                                                "w-full pl-4 text-left font-medium rounded-xl border-slate-200 h-11 transition-all hover:bg-slate-50",
                                                                !field.value && "text-muted-foreground"
                                                            )}
                                                        >
                                                            {field.value ? (
                                                                format(new Date(field.value), "PPP")
                                                            ) : (
                                                                <span>Pilih tanggal</span>
                                                            )}
                                                            <CalendarIcon className="ml-auto h-4 w-4 text-indigo-600 opacity-80" />
                                                        </Button>
                                                    </FormControl>
                                                </PopoverTrigger>
                                                <PopoverContent className="w-auto p-0 rounded-2xl border-slate-100 shadow-xl" align="start">
                                                    <Calendar
                                                        mode="single"
                                                        selected={field.value ? new Date(field.value) : undefined}
                                                        onSelect={(date) => field.onChange(date ? format(date, "yyyy-MM-dd") : "")}
                                                        initialFocus
                                                        className="rounded-2xl"
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                            </div>
                        )}

                        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={prevStep}
                                disabled={currentStep === 1}
                                className={cn(
                                    "font-bold text-slate-400 hover:text-slate-600 hover:bg-slate-50",
                                    currentStep === 1 && "invisible"
                                )}
                            >
                                Sebelumnya
                            </Button>

                            {currentStep === steps.length ? (
                                <Button
                                    type="button"
                                    onClick={() => form.handleSubmit(onSubmit)()}
                                    disabled={createMutation.isPending || updateMutation.isPending}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 rounded-xl h-11 shadow-lg shadow-indigo-100 min-w-[160px]"
                                >
                                    {createMutation.isPending || updateMutation.isPending ? (
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Menyimpan...
                                        </div>
                                    ) : (
                                        isEditMode ? "Simpan Perubahan" : "Simpan Data"
                                    )}
                                </Button>
                            ) : (
                                <Button
                                    type="button"
                                    onClick={nextStep}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 rounded-xl h-11 shadow-lg shadow-indigo-100"
                                >
                                    Selanjutnya
                                </Button>
                            )}
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
