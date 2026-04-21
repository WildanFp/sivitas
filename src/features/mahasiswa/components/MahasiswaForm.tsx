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
import { useCreateMahasiswa, useUpdateMahasiswa, useJalurPenerimaanList, useAgamaList, useKotaList, useProvinsiList } from "../hooks/useMahasiswa";
import { CreateMahasiswaPayload, Mahasiswa } from "../types";
import { Checkbox } from "@/components/ui/checkbox";
import { User, BookOpen, Home, CheckCircle2, ChevronRight, ChevronLeft, Loader2, CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";

// ── Valibot Schema ──────────────────────────────────────────────────────
const mahasiswaFormSchema = v.object({
    // Data Pribadi
    namaMahasiswa: v.pipe(v.string(), v.minLength(2, "Minimal 2 karakter")),
    noIndukmahasiswa: v.pipe(v.string(), v.minLength(5, "Minimal 5 karakter")),
    noInduksiswanasional: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    jenisKelamin: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    kewarganegaraan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    tempatLahir: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    tanggalLahir: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    nik: v.pipe(v.string(), v.minLength(16, "NIK harus 16 digit"), v.maxLength(16, "NIK harus 16 digit")),
    idAgama: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),

    // Data Penerimaan
    periodePenerimaan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    idJalurpenerimaan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    noRegistrasipenerimaan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    status: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),

    // Kontak
    email: v.pipe(v.string(), v.email("Email tidak valid")),
    noTelepon1: v.pipe(v.string(), v.minLength(10, "Minimal 10 digit")),

    // KPS
    penerimaKps: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    kebutuhanKhusus: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),

    // Alamat KTP
    ktpJalan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    ktpRt: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    ktpRw: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    ktpDusun: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    ktpKelurahan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    ktpKodepos: v.pipe(v.string(), v.minLength(5, "Minimal 5 digit")),
    ktpKota: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    ktpProvinsi: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),

    // Alamat Domisili
    domisiliJalan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    domisiliRt: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    domisiliRw: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    domisiliDusun: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    domisiliKelurahan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    domisiliKecamatan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    domisiliKodepos: v.pipe(v.string(), v.minLength(5, "Minimal 5 digit")),
    domisiliKota: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    domisiliProvinsi: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    keteranganDomisili: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
});

type FormValues = v.InferOutput<typeof mahasiswaFormSchema>;

// ── Steps Configuration ─────────────────────────────────────────────────
const steps = [
    {
        id: 1,
        title: "Data Pribadi",
        icon: User,
        description: "Identitas dasar mahasiswa",
        fields: [
            "namaMahasiswa", "noIndukmahasiswa", "noInduksiswanasional", "nik",
            "jenisKelamin", "tempatLahir", "tanggalLahir", "kewarganegaraan", "idAgama"
        ]
    },
    {
        id: 2,
        title: "Akademik & Kontak",
        icon: BookOpen,
        description: "Status penerimaan dan kontak",
        fields: [
            "periodePenerimaan", "idJalurpenerimaan", "noRegistrasipenerimaan", "status",
            "email", "noTelepon1", "penerimaKps", "kebutuhanKhusus"
        ]
    },
    {
        id: 3,
        title: "Alamat Lengkap",
        icon: Home,
        description: "Alamat KTP dan Domisili",
        fields: [
            "ktpJalan", "ktpRt", "ktpRw", "ktpDusun", "ktpKelurahan", "ktpKodepos", "ktpKota", "ktpProvinsi",
            "domisiliJalan", "domisiliRt", "domisiliRw", "domisiliDusun", "domisiliKelurahan", "domisiliKecamatan", "domisiliKodepos", "domisiliKota", "domisiliProvinsi", "keteranganDomisili"
        ]
    }
];

interface MahasiswaFormProps {
    onSuccess?: () => void;
    editData?: Mahasiswa;
}

export function MahasiswaForm({ onSuccess, editData }: MahasiswaFormProps) {
    const isEditMode = !!editData;
    const createMutation = useCreateMahasiswa();
    const updateMutation = useUpdateMahasiswa();
    const mutation = isEditMode ? updateMutation : createMutation;
    const { data: jalurPenerimaanData, isLoading: isLoadingJalur } = useJalurPenerimaanList();
    const { data: agamaData, isLoading: isLoadingAgama } = useAgamaList();
    const { data: kotaData, isLoading: isLoadingKota } = useKotaList();
    const { data: provinsiData, isLoading: isLoadingProvinsi } = useProvinsiList();
    const [currentStep, setCurrentStep] = useState(1);

    const form = useForm<FormValues>({
        resolver: valibotResolver(mahasiswaFormSchema),
        defaultValues: editData ? {
            namaMahasiswa: editData.namaMahasiswa,
            noIndukmahasiswa: editData.noIndukmahasiswa,
            noInduksiswanasional: editData.noInduksiswanasional,
            jenisKelamin: editData.jenisKelamin,
            kewarganegaraan: editData.kewarganegaraan,
            tempatLahir: editData.tempatLahir,
            tanggalLahir: editData.tanggalLahir,
            nik: editData.nik,
            idAgama: String(editData.idAgama),
            periodePenerimaan: String(editData.periodePenerimaan),
            idJalurpenerimaan: String(editData.idJalurpenerimaan),
            noRegistrasipenerimaan: editData.noRegistrasipenerimaan,
            status: String(editData.status),
            email: editData.email,
            noTelepon1: editData.noTelepon1,
            penerimaKps: String(editData.penerimaKps),
            kebutuhanKhusus: editData.kebutuhanKhusus,
            ktpJalan: editData.ktpJalan,
            ktpRt: editData.ktpRt,
            ktpRw: editData.ktpRw,
            ktpDusun: editData.ktpDusun,
            ktpKelurahan: editData.ktpKelurahan,
            ktpKodepos: editData.ktpKodepos,
            ktpKota: String(editData.ktpKota),
            ktpProvinsi: String(editData.ktpProvinsi),
            domisiliJalan: editData.domisiliJalan,
            domisiliRt: editData.domisiliRt,
            domisiliRw: editData.domisiliRw,
            domisiliDusun: editData.domisiliDusun,
            domisiliKelurahan: editData.domisiliKelurahan,
            domisiliKecamatan: editData.domisiliKecamatan,
            domisiliKodepos: editData.domisiliKodepos,
            domisiliKota: String(editData.domisiliKota),
            domisiliProvinsi: String(editData.domisiliProvinsi),
            keteranganDomisili: editData.keteranganDomisili,
        } : {
            namaMahasiswa: "",
            noIndukmahasiswa: "",
            noInduksiswanasional: "",
            jenisKelamin: "",
            kewarganegaraan: "WNI",
            tempatLahir: "",
            tanggalLahir: "",
            nik: "",
            idAgama: "",
            periodePenerimaan: "",
            idJalurpenerimaan: "",
            noRegistrasipenerimaan: "",
            status: "1",
            email: "",
            noTelepon1: "",
            penerimaKps: "0",
            kebutuhanKhusus: "Tidak Ada",
            ktpJalan: "",
            ktpRt: "",
            ktpRw: "",
            ktpDusun: "",
            ktpKelurahan: "",
            ktpKodepos: "",
            ktpKota: "",
            ktpProvinsi: "",
            domisiliJalan: "",
            domisiliRt: "",
            domisiliRw: "",
            domisiliDusun: "",
            domisiliKelurahan: "",
            domisiliKecamatan: "",
            domisiliKodepos: "",
            domisiliKota: "",
            domisiliProvinsi: "",
            keteranganDomisili: "",
        },
        mode: "onSubmit"
    });

    const [isSameAsKtp, setIsSameAsKtp] = useState(false);

    // Watch KTP values
    const ktpJalan = form.watch("ktpJalan");
    const ktpRt = form.watch("ktpRt");
    const ktpRw = form.watch("ktpRw");
    const ktpDusun = form.watch("ktpDusun");
    const ktpKelurahan = form.watch("ktpKelurahan");
    const ktpKodepos = form.watch("ktpKodepos");
    const ktpKota = form.watch("ktpKota");
    const ktpProvinsi = form.watch("ktpProvinsi");

    useEffect(() => {
        if (isSameAsKtp) {
            form.setValue("domisiliJalan", ktpJalan);
            form.setValue("domisiliRt", ktpRt);
            form.setValue("domisiliRw", ktpRw);
            form.setValue("domisiliDusun", ktpDusun);
            form.setValue("domisiliKelurahan", ktpKelurahan);
            form.setValue("domisiliKecamatan", ktpKelurahan);
            form.setValue("domisiliKodepos", ktpKodepos);
            form.setValue("domisiliKota", ktpKota);
            form.setValue("domisiliProvinsi", ktpProvinsi);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSameAsKtp, ktpJalan, ktpRt, ktpRw, ktpDusun, ktpKelurahan, ktpKodepos, ktpKota, ktpProvinsi]);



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
        const payload: CreateMahasiswaPayload = {
            namaMahasiswa: values.namaMahasiswa,
            noIndukmahasiswa: values.noIndukmahasiswa,
            noInduksiswanasional: values.noInduksiswanasional,
            jenisKelamin: values.jenisKelamin,
            periodePenerimaan: parseInt(values.periodePenerimaan, 10),
            idJalurpenerimaan: parseInt(values.idJalurpenerimaan, 10),
            noRegistrasipenerimaan: values.noRegistrasipenerimaan,
            status: parseInt(values.status, 10),
            kewarganegaraan: values.kewarganegaraan,
            tempatLahir: values.tempatLahir,
            tanggalLahir: values.tanggalLahir,
            nik: values.nik,
            idAgama: parseInt(values.idAgama, 10),
            email: values.email,
            noTelepon1: values.noTelepon1,
            penerimaKps: parseInt(values.penerimaKps, 10),
            kebutuhanKhusus: values.kebutuhanKhusus,
            ktpJalan: values.ktpJalan,
            ktpRt: values.ktpRt,
            ktpRw: values.ktpRw,
            ktpDusun: values.ktpDusun,
            ktpKelurahan: values.ktpKelurahan,
            ktpKodepos: values.ktpKodepos,
            ktpKota: parseInt(values.ktpKota, 10),
            ktpProvinsi: parseInt(values.ktpProvinsi, 10),
            domisiliJalan: values.domisiliJalan,
            domisiliRt: values.domisiliRt,
            domisiliRw: values.domisiliRw,
            domisiliDusun: values.domisiliDusun,
            domisiliKelurahan: values.domisiliKelurahan,
            domisiliKecamatan: values.domisiliKecamatan,
            domisiliKodepos: values.domisiliKodepos,
            domisiliKota: parseInt(values.domisiliKota, 10),
            domisiliProvinsi: parseInt(values.domisiliProvinsi, 10),
            keteranganDomisili: values.keteranganDomisili,
        };

        const promise = isEditMode && editData
            ? updateMutation.mutateAsync({ id: editData.idMahasiswa, payload }).then((res) => {
                onSuccess?.();
                return res;
            })
            : createMutation.mutateAsync(payload).then((res) => {
                form.reset();
                onSuccess?.();
                return res;
            });

        toast.promise(promise, {
            loading: isEditMode ? "Memperbarui mahasiswa..." : "Menambahkan mahasiswa...",
            success: (res) => res?.detail || (isEditMode ? "Mahasiswa berhasil diperbarui!" : "Mahasiswa berhasil ditambahkan!"),
            error: (err: any) => err?.response?.data?.detail || (isEditMode ? "Gagal memperbarui mahasiswa." : "Gagal menambahkan mahasiswa."),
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

                        {/* Step 1: Data Pribadi */}
                        {currentStep === 1 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                                    <div className="md:col-span-8">
                                        <FormField control={form.control} name="namaMahasiswa" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nama Lengkap</FormLabel>
                                                <FormControl><Input className="h-11 rounded-xl border-slate-200 focus:ring-indigo-500" placeholder="Contoh: Budi Santoso" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                    </div>
                                    <div className="md:col-span-4">
                                        <FormField control={form.control} name="noIndukmahasiswa" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">NIM</FormLabel>
                                                <FormControl><Input className="h-11 rounded-xl border-slate-200 focus:ring-indigo-500" placeholder="H1A023001" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="noInduksiswanasional" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">NISN</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl border-slate-200 focus:ring-indigo-500" placeholder="0041234567" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="nik" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">NIK (Nomor Induk Kependudukan)</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl border-slate-200 focus:ring-indigo-500" placeholder="3302122005020005" maxLength={16} {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <FormField control={form.control} name="jenisKelamin" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Jenis Kelamin</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl><SelectTrigger className="h-11 rounded-xl border-slate-200"><SelectValue placeholder="Pilih Jenis Kelamin" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="L">Laki-laki</SelectItem>
                                                    <SelectItem value="P">Perempuan</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="tempatLahir" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tempat Lahir</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl border-slate-200 focus:ring-indigo-500" placeholder="Banyumas" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="tanggalLahir" render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tanggal Lahir</FormLabel>
                                            <Popover>
                                                <PopoverTrigger asChild>
                                                    <FormControl>
                                                        <Button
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
                                                        disabled={(date) =>
                                                            date > new Date() || date < new Date("1900-01-01")
                                                        }
                                                        initialFocus
                                                        className="rounded-2xl"
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="kewarganegaraan" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kewarganegaraan</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl><SelectTrigger className="h-11 rounded-xl border-slate-200"><SelectValue placeholder="Pilih Kewarganegaraan" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="WNI">WNI (Warga Negara Indonesia)</SelectItem>
                                                    <SelectItem value="WNA">WNA (Warga Negara Asing)</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="idAgama" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Agama</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger className="h-11 rounded-xl border-slate-200">
                                                        <SelectValue placeholder={isLoadingAgama ? "Memuat..." : "Pilih Agama"} />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {isLoadingAgama ? (
                                                        <SelectItem value="_loading" disabled>Memuat data agama...</SelectItem>
                                                    ) : (
                                                        agamaData?.data?.map((agama) => (
                                                            <SelectItem key={agama.idAgama} value={String(agama.idAgama)}>
                                                                {agama.namaAgama}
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

                        {/* Step 2: Akademik & Kontak */}
                        {currentStep === 2 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-100 flex flex-col gap-5">
                                    <h4 className="text-[11px] font-black uppercase tracking-widest text-indigo-600 flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                                        Data Akademik
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <FormField control={form.control} name="periodePenerimaan" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Periode Penerimaan</FormLabel>
                                                <FormControl><Input className="h-11 rounded-xl border-slate-200" type="number" placeholder="20241" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                        <FormField control={form.control} name="idJalurpenerimaan" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Jalur Penerimaan</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger className="h-11 rounded-xl border-slate-200">
                                                            <SelectValue placeholder={isLoadingJalur ? "Memuat..." : "Pilih Jalur"} />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {isLoadingJalur ? (
                                                            <SelectItem value="_loading" disabled>Memuat data jalur...</SelectItem>
                                                        ) : (
                                                            jalurPenerimaanData?.data?.map((jalur) => (
                                                                <SelectItem key={jalur.idJalurpenerimaan} value={String(jalur.idJalurpenerimaan)}>
                                                                    {jalur.namaJalurpenerimaan}
                                                                </SelectItem>
                                                            ))
                                                        )}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <FormField control={form.control} name="noRegistrasipenerimaan" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">No. Registrasi</FormLabel>
                                                <FormControl><Input className="h-11 rounded-xl border-slate-200" placeholder="REG2024005" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                        <FormField control={form.control} name="status" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Status Mahasiswa</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl><SelectTrigger className="h-11 rounded-xl border-slate-200"><SelectValue placeholder="Pilih Status" /></SelectTrigger></FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="1">Aktif</SelectItem>
                                                        <SelectItem value="0">Tidak Aktif</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                    </div>
                                </div>

                                <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-100 flex flex-col gap-5">
                                    <h4 className="text-[11px] font-black uppercase tracking-widest text-teal-600 flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                                        Kontak & KPS
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <FormField control={form.control} name="email" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Institusi</FormLabel>
                                                <FormControl><Input className="h-11 rounded-xl border-slate-200" type="email" placeholder="mahasiswa@mhs.unsoed.ac.id" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                        <FormField control={form.control} name="noTelepon1" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">No. Telepon / WA</FormLabel>
                                                <FormControl><Input className="h-11 rounded-xl border-slate-200" placeholder="081234567890" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <FormField control={form.control} name="penerimaKps" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Penerima KPS</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl><SelectTrigger className="h-11 rounded-xl border-slate-200"><SelectValue placeholder="Pilih Status KPS" /></SelectTrigger></FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="0">Bukan Penerima KPS</SelectItem>
                                                        <SelectItem value="1">Ya, Penerima KPS</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                        <FormField control={form.control} name="kebutuhanKhusus" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kebutuhan Khusus</FormLabel>
                                                <FormControl><Input className="h-11 rounded-xl border-slate-200" placeholder="Tidak Ada" {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Alamat Lengkap */}
                        {currentStep === 3 && (
                            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                                {/* Alamat KTP Section */}
                                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
                                    <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-50 pb-3">Alamat KTP</h4>

                                    <FormField control={form.control} name="ktpJalan" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nama Jalan / No. Rumah</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl border-slate-200" placeholder="Jl. Kampus No. 1" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                        <FormField control={form.control} name="ktpRt" render={({ field }) => (
                                            <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">RT</FormLabel><FormControl><Input className="h-11 rounded-xl border-slate-200 text-center" placeholder="01" {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                        <FormField control={form.control} name="ktpRw" render={({ field }) => (
                                            <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">RW</FormLabel><FormControl><Input className="h-11 rounded-xl border-slate-200 text-center" placeholder="02" {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                        <FormField control={form.control} name="ktpDusun" render={({ field }) => (
                                            <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Dusun</FormLabel><FormControl><Input className="h-11 rounded-xl border-slate-200" placeholder="Dusun I" {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                        <FormField control={form.control} name="ktpKelurahan" render={({ field }) => (
                                            <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kelurahan</FormLabel><FormControl><Input className="h-11 rounded-xl border-slate-200" placeholder="Grendeng" {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <FormField control={form.control} name="ktpProvinsi" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Provinsi</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger className="h-11 rounded-xl border-slate-200 text-xs">
                                                            <SelectValue placeholder={isLoadingProvinsi ? "Memuat..." : "Pilih Provinsi"} />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {isLoadingProvinsi ? (
                                                            <SelectItem value="_loading" disabled>Memuat data provinsi...</SelectItem>
                                                        ) : (
                                                            provinsiData?.data?.map((prov) => (
                                                                <SelectItem key={prov.idProvinsi} value={String(prov.idProvinsi)}>
                                                                    {prov.namaProvinsi}
                                                                </SelectItem>
                                                            ))
                                                        )}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                        <FormField control={form.control} name="ktpKota" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kota / Kabupaten</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger className="h-11 rounded-xl border-slate-200 text-xs">
                                                            <SelectValue placeholder={isLoadingKota ? "Memuat..." : "Pilih Kota"} />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {isLoadingKota ? (
                                                            <SelectItem value="_loading" disabled>Memuat data kota...</SelectItem>
                                                        ) : (
                                                            kotaData?.data?.map((kota) => (
                                                                <SelectItem key={kota.idKota} value={String(kota.idKota)}>
                                                                    {kota.namaKota}
                                                                </SelectItem>
                                                            ))
                                                        )}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                        <FormField control={form.control} name="ktpKodepos" render={({ field }) => (
                                            <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kode Pos</FormLabel><FormControl><Input className="h-11 rounded-xl border-slate-200" placeholder="53122" maxLength={5} {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                    </div>
                                </div>

                                {/* Alamat Domisili Section */}
                                <div className="bg-slate-50/30 p-6 rounded-2xl border border-slate-100 space-y-6">
                                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                                        <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400">Alamat Domisili</h4>
                                        <div className="flex items-center space-x-2 bg-indigo-50/50 px-3 py-1.5 rounded-lg border border-indigo-100/50">
                                            <Checkbox
                                                id="sameAsKtp"
                                                checked={isSameAsKtp}
                                                onCheckedChange={(checked) => setIsSameAsKtp(!!checked)}
                                                className="border-indigo-300 data-[state=checked]:bg-indigo-600 rounded-md h-4 w-4"
                                            />
                                            <label
                                                htmlFor="sameAsKtp"
                                                className="text-[10px] font-bold text-indigo-600/80 cursor-pointer uppercase tracking-wider"
                                            >
                                                Sama dengan KTP
                                            </label>
                                        </div>
                                    </div>

                                    {!isSameAsKtp && (
                                        <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
                                            <FormField control={form.control} name="domisiliJalan" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nama Jalan / No. Rumah</FormLabel>
                                                    <FormControl><Input className="h-11 rounded-xl border-slate-200" placeholder="Jl. Hr Bunyamin" {...field} /></FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )} />
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                                <FormField control={form.control} name="domisiliRt" render={({ field }) => (
                                                    <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">RT</FormLabel><FormControl><Input className="h-11 rounded-xl border-slate-200 text-center" placeholder="05" {...field} /></FormControl><FormMessage /></FormItem>
                                                )} />
                                                <FormField control={form.control} name="domisiliRw" render={({ field }) => (
                                                    <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">RW</FormLabel><FormControl><Input className="h-11 rounded-xl border-slate-200 text-center" placeholder="06" {...field} /></FormControl><FormMessage /></FormItem>
                                                )} />
                                                <FormField control={form.control} name="domisiliDusun" render={({ field }) => (
                                                    <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Dusun</FormLabel><FormControl><Input className="h-11 rounded-xl border-slate-200" placeholder="Dusun II" {...field} /></FormControl><FormMessage /></FormItem>
                                                )} />
                                                <FormField control={form.control} name="domisiliKelurahan" render={({ field }) => (
                                                    <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kelurahan</FormLabel><FormControl><Input className="h-11 rounded-xl border-slate-200" placeholder="Pabuwaran" {...field} /></FormControl><FormMessage /></FormItem>
                                                )} />
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <FormField control={form.control} name="domisiliKecamatan" render={({ field }) => (
                                                    <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kecamatan</FormLabel><FormControl><Input className="h-11 rounded-xl border-slate-200" placeholder="Purwokerto Utara" {...field} /></FormControl><FormMessage /></FormItem>
                                                )} />
                                                <FormField control={form.control} name="domisiliKodepos" render={({ field }) => (
                                                    <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kode Pos</FormLabel><FormControl><Input className="h-11 rounded-xl border-slate-200" placeholder="53124" maxLength={5} {...field} /></FormControl><FormMessage /></FormItem>
                                                )} />
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                <FormField control={form.control} name="domisiliProvinsi" render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Provinsi</FormLabel>
                                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                            <FormControl>
                                                                <SelectTrigger className="h-11 rounded-xl border-slate-200 text-xs">
                                                                    <SelectValue placeholder={isLoadingProvinsi ? "Memuat..." : "Pilih Provinsi"} />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                {isLoadingProvinsi ? (
                                                                    <SelectItem value="_loading" disabled>Memuat data provinsi...</SelectItem>
                                                                ) : (
                                                                    provinsiData?.data?.map((prov) => (
                                                                        <SelectItem key={prov.idProvinsi} value={String(prov.idProvinsi)}>
                                                                            {prov.namaProvinsi}
                                                                        </SelectItem>
                                                                    ))
                                                                )}
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )} />
                                                <FormField control={form.control} name="domisiliKota" render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kota / Kabupaten</FormLabel>
                                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                            <FormControl>
                                                                <SelectTrigger className="h-11 rounded-xl border-slate-200 text-xs">
                                                                    <SelectValue placeholder={isLoadingKota ? "Memuat..." : "Pilih Kota"} />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                {isLoadingKota ? (
                                                                    <SelectItem value="_loading" disabled>Memuat data kota...</SelectItem>
                                                                ) : (
                                                                    kotaData?.data?.map((kota) => (
                                                                        <SelectItem key={kota.idKota} value={String(kota.idKota)}>
                                                                            {kota.namaKota}
                                                                        </SelectItem>
                                                                    ))
                                                                )}
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )} />
                                                <FormField control={form.control} name="keteranganDomisili" render={({ field }) => (
                                                    <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Keterangan (Contoh: Kost)</FormLabel><FormControl><Input className="h-11 rounded-xl border-slate-200" placeholder="Contoh: Kost / Kontrak" {...field} /></FormControl><FormMessage /></FormItem>
                                                )} />
                                            </div>
                                        </div>
                                    )}

                                    {isSameAsKtp && (
                                        <div className="py-12 flex flex-col items-center justify-center border-2 border-dashed border-slate-100 rounded-2xl bg-slate-50/50 gap-3">
                                            <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-500">
                                                <CheckCircle2 size={24} />
                                            </div>
                                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Alamat domisili disamakan dengan KTP</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-8">
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={prevStep}
                                disabled={currentStep === 1}
                                className="rounded-xl font-bold text-xs text-slate-400 hover:text-slate-600 hover:bg-slate-50 disabled:opacity-0 transition-opacity"
                            >
                                <ChevronLeft size={16} className="mr-2" />
                                Sebelumnya
                            </Button>

                            {currentStep < steps.length ? (
                                <Button
                                    type="button"
                                    onClick={nextStep}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-11 px-8 shadow-md shadow-indigo-100 transition-all gap-2"
                                >
                                    Selanjutnya
                                    <ChevronRight size={16} />
                                </Button>
                            ) : (
                                <Button
                                    type="button"
                                    onClick={() => form.handleSubmit(onSubmit)()}
                                    disabled={mutation.isPending}
                                    className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl h-11 px-8 shadow-md shadow-teal-100 transition-all gap-2"
                                >
                                    {mutation.isPending ? (
                                        <>
                                            <Loader2 size={16} className="animate-spin" />
                                            {isEditMode ? "Memperbarui..." : "Menyimpan..."}
                                        </>
                                    ) : (
                                        <>
                                            {isEditMode ? "Perbarui Data" : "Simpan Data"}
                                            <CheckCircle2 size={16} />
                                        </>
                                    )}
                                </Button>
                            )}
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
