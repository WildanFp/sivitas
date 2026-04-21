"use client";

import { useState } from "react";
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
import {
    useCreateEmployee,
    useUpdateEmployee,
    useAgamaList,
    useKotaList,
    useProvinsiList,
    useJenisKepegawaianList,
    useStatusPernikahanList
} from "../hooks/useEmployee";
import { CreatePegawaiPayload, Pegawai } from "../types";
import { User, Briefcase, Home, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

// ── Valibot Schema ──────────────────────────────────────────────────────
const employeeFormSchema = v.object({
    // Step 1: Data Pribadi
    namaPegawai: v.pipe(v.string(), v.minLength(2, "Minimal 2 karakter")),
    noIndukPegawai: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    nik: v.pipe(v.string(), v.minLength(16, "NIK harus 16 digit"), v.maxLength(16, "NIK harus 16 digit")),
    jenisKelamin: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    tempatLahir: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    tanggalLahir: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    kewarganegaraan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    idAgama: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    foto: v.optional(v.string()),

    // Step 2: Data Kepegawaian
    idJenisKepegawaian: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    jabatanStruktural: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    jabatanFungsional: v.optional(v.string()),
    lokasiKantor: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    tanggalBergabung: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    status: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),

    // Step 3: Kontak & Domisili
    email: v.pipe(v.string(), v.email("Email tidak valid")),
    noTelepon1: v.pipe(v.string(), v.minLength(10, "Minimal 10 digit")),
    noTelepon2: v.optional(v.string()),
    idStatusPernikahan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    domisiliJalan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    domisiliRt: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    domisiliRw: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    domisiliDusun: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    domisiliKelurahan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    domisiliKodepos: v.pipe(v.string(), v.minLength(5, "Minimal 5 digit")),
    domisiliKota: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    domisiliProvinsi: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
});

type FormValues = v.InferOutput<typeof employeeFormSchema>;

// ── Steps Configuration ─────────────────────────────────────────────────
const steps = [
    {
        id: 1,
        title: "Data Pribadi",
        icon: User,
        description: "Identitas dasar pegawai",
        fields: [
            "namaPegawai", "noIndukPegawai", "nik", "jenisKelamin",
            "tempatLahir", "tanggalLahir", "kewarganegaraan", "idAgama", "foto"
        ]
    },
    {
        id: 2,
        title: "Data Kepegawaian",
        icon: Briefcase,
        description: "Informasi jabatan dan unit kerja",
        fields: [
            "idJenisKepegawaian", "jabatanStruktural",
            "jabatanFungsional", "lokasiKantor", "tanggalBergabung", "status"
        ]
    },
    {
        id: 3,
        title: "Kontak & Domisili",
        icon: Home,
        description: "Informasi kontak dan alamat",
        fields: [
            "email", "noTelepon1", "noTelepon2", "idStatusPernikahan",
            "domisiliJalan", "domisiliRt", "domisiliRw", "domisiliDusun",
            "domisiliKelurahan", "domisiliKodepos", "domisiliKota", "domisiliProvinsi"
        ]
    }
];

interface EmployeeFormProps {
    onSuccess?: () => void;
    editData?: Pegawai;
}

export function EmployeeForm({ onSuccess, editData }: EmployeeFormProps) {
    const isEditMode = !!editData;
    const createMutation = useCreateEmployee();
    const updateMutation = useUpdateEmployee();

    // Catalogs
    const { data: agamaData, isLoading: isLoadingAgama } = useAgamaList();
    const { data: kotaData, isLoading: isLoadingKota } = useKotaList();
    const { data: provinsiData, isLoading: isLoadingProvinsi } = useProvinsiList();
    const { data: jenisKepegawaianData, isLoading: isLoadingJenis } = useJenisKepegawaianList();
    const { data: statusPernikahanData, isLoading: isLoadingStatusNikah } = useStatusPernikahanList();

    const [currentStep, setCurrentStep] = useState(1);

    const form = useForm<FormValues>({
        resolver: valibotResolver(employeeFormSchema),
        defaultValues: editData ? {
            namaPegawai: editData.namaPegawai,
            noIndukPegawai: editData.noIndukPegawai,
            nik: editData.nik,
            jenisKelamin: editData.jenisKelamin,
            tempatLahir: editData.tempatLahir,
            tanggalLahir: editData.tanggalLahir,
            kewarganegaraan: editData.kewarganegaraan,
            idAgama: String(editData.idAgama),
            foto: editData.foto || "",
            idJenisKepegawaian: String(editData.idJenisKepegawaian),
            jabatanStruktural: editData.jabatanStruktural,
            jabatanFungsional: editData.jabatanFungsional || "",
            lokasiKantor: editData.lokasiKantor,
            tanggalBergabung: editData.tanggalBergabung,
            status: String(editData.status),
            email: editData.email,
            noTelepon1: editData.noTelepon1,
            noTelepon2: editData.noTelepon2 || "",
            idStatusPernikahan: String(editData.idStatusPernikahan),
            domisiliJalan: editData.domisiliJalan,
            domisiliRt: editData.domisiliRt,
            domisiliRw: editData.domisiliRw,
            domisiliDusun: editData.domisiliDusun,
            domisiliKelurahan: editData.domisiliKelurahan,
            domisiliKodepos: editData.domisiliKodepos,
            domisiliKota: String(editData.domisiliKota),
            domisiliProvinsi: String(editData.domisiliProvinsi),
        } : {
            namaPegawai: "",
            noIndukPegawai: "",
            nik: "",
            jenisKelamin: "",
            tempatLahir: "",
            tanggalLahir: "",
            kewarganegaraan: "WNI",
            idAgama: "",
            foto: "",
            idJenisKepegawaian: "",
            jabatanStruktural: "",
            jabatanFungsional: "",
            lokasiKantor: "",
            tanggalBergabung: "",
            status: "1",
            email: "",
            noTelepon1: "",
            noTelepon2: "",
            idStatusPernikahan: "",
            domisiliJalan: "",
            domisiliRt: "",
            domisiliRw: "",
            domisiliDusun: "",
            domisiliKelurahan: "",
            domisiliKodepos: "",
            domisiliKota: "",
            domisiliProvinsi: "",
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
        const payload: CreatePegawaiPayload = {
            namaPegawai: values.namaPegawai,
            jenisKelamin: values.jenisKelamin,
            noIndukPegawai: values.noIndukPegawai,
            jabatanFungsional: values.jabatanFungsional || null,
            jabatanStruktural: values.jabatanStruktural,
            kewarganegaraan: values.kewarganegaraan,
            tempatLahir: values.tempatLahir,
            tanggalLahir: values.tanggalLahir,
            nik: values.nik,
            idAgama: parseInt(values.idAgama, 10),
            domisiliJalan: values.domisiliJalan,
            domisiliRw: values.domisiliRw,
            domisiliRt: values.domisiliRt,
            domisiliDusun: values.domisiliDusun,
            domisiliKelurahan: values.domisiliKelurahan,
            domisiliKota: parseInt(values.domisiliKota, 10),
            domisiliProvinsi: parseInt(values.domisiliProvinsi, 10),
            domisiliKodepos: values.domisiliKodepos,
            noTelepon1: values.noTelepon1,
            noTelepon2: values.noTelepon2 || "",
            email: values.email,
            idJenisKepegawaian: parseInt(values.idJenisKepegawaian, 10),
            tanggalBergabung: values.tanggalBergabung,
            idStatusPernikahan: parseInt(values.idStatusPernikahan, 10),
            lokasiKantor: values.lokasiKantor,
            status: parseInt(values.status, 10),
            foto: values.foto || null,
        };

        const promise = isEditMode && editData
            ? updateMutation.mutateAsync({ id: editData.idPegawai, payload }).then((res) => {
                onSuccess?.();
                return res;
            })
            : createMutation.mutateAsync(payload).then((res) => {
                form.reset();
                onSuccess?.();
                return res;
            });

        toast.promise(promise, {
            loading: isEditMode ? "Memperbarui pegawai..." : "Menambahkan pegawai...",
            success: (res) => res?.detail || (isEditMode ? "Pegawai berhasil diperbarui!" : "Pegawai berhasil ditambahkan!"),
            error: (err: any) => err?.response?.data?.detail || (isEditMode ? "Gagal memperbarui pegawai." : "Gagal menambahkan pegawai."),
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
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                        {/* Step 1: Data Pribadi */}
                        {currentStep === 1 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="namaPegawai" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Nama Lengkap</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl" placeholder="Nama Lengkap" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="noIndukPegawai" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">NIP / NIPPPK</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl" placeholder="Nomor Induk" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="nik" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">NIK (KTP)</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl" placeholder="16 digit NIK" maxLength={16} {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="jenisKelamin" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Jenis Kelamin</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl><SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="Pilih" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="L">Laki-laki</SelectItem>
                                                    <SelectItem value="P">Perempuan</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <FormField control={form.control} name="tempatLahir" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Tempat Lahir</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl" placeholder="Jakarta" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="tanggalLahir" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Tanggal Lahir</FormLabel>
                                            <FormControl><Input type="date" className="h-11 rounded-xl" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="kewarganegaraan" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Kewarganegaraan</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl><SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="Pilih" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="WNI">WNI</SelectItem>
                                                    <SelectItem value="WNA">WNA</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <FormField control={form.control} name="idAgama" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Agama</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl><SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder={isLoadingAgama ? "Loading..." : "Pilih Agama"} /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                {agamaData?.data?.map((item) => (
                                                    <SelectItem key={item.idAgama} value={String(item.idAgama)}>{item.namaAgama}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="foto" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">URL Foto (Opsional)</FormLabel>
                                        <FormControl><Input className="h-11 rounded-xl" placeholder="https://example.com/foto.jpg" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                            </div>
                        )}

                        {/* Step 2: Kepegawaian */}
                        {currentStep === 2 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                    <FormField control={form.control} name="idJenisKepegawaian" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Jenis Kepegawaian</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl><SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder={isLoadingJenis ? "Loading..." : "Pilih Jenis"} /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    {isLoadingJenis ? (
                                                        <SelectItem value="_loading" disabled>Loading...</SelectItem>
                                                    ) : (
                                                        jenisKepegawaianData?.data?.map((item) => (
                                                            <SelectItem key={item.idJenisKepegawaian} value={String(item.idJenisKepegawaian)}>{item.namaJenisKepegawaian}</SelectItem>
                                                        ))
                                                    )}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="jabatanStruktural" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Jabatan Struktural</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl" placeholder="Kepala Bagian" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="jabatanFungsional" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Jabatan Fungsional</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl" placeholder="Lektor" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="lokasiKantor" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Lokasi Kantor</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl" placeholder="Gedung Rektorat" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="tanggalBergabung" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Tanggal Bergabung</FormLabel>
                                            <FormControl><Input type="date" className="h-11 rounded-xl" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <FormField control={form.control} name="status" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Status Pegawai</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl><SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder="Pilih Status" /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                <SelectItem value="1">Aktif</SelectItem>
                                                <SelectItem value="0">Tidak Aktif</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                            </div>
                        )}

                        {/* Step 3: Kontak & Domisili */}
                        {currentStep === 3 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="email" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Email</FormLabel>
                                            <FormControl><Input type="email" className="h-11 rounded-xl" placeholder="email@unsoed.ac.id" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="idStatusPernikahan" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Status Pernikahan</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl><SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder={isLoadingStatusNikah ? "Loading..." : "Pilih Status"} /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    {statusPernikahanData?.data?.map((item) => (
                                                        <SelectItem key={item.idStatuspernikahan} value={String(item.idStatuspernikahan)}>{item.namaStatuspernikahan}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="noTelepon1" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">No. Telepon 1</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl" placeholder="081..." {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="noTelepon2" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">No. Telepon 2</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl" placeholder="081..." {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>

                                <div className="space-y-4 pt-4 border-t border-slate-100">
                                    <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest">Alamat Domisili</h4>
                                    <FormField control={form.control} name="domisiliJalan" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Jalan / No. Rumah</FormLabel>
                                            <FormControl><Input className="h-11 rounded-xl" placeholder="Jl. Jend. Soedirman" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                        <FormField control={form.control} name="domisiliRt" render={({ field }) => (
                                            <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">RT</FormLabel><FormControl><Input className="h-11 rounded-xl text-center" {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                        <FormField control={form.control} name="domisiliRw" render={({ field }) => (
                                            <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">RW</FormLabel><FormControl><Input className="h-11 rounded-xl text-center" {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                        <FormField control={form.control} name="domisiliDusun" render={({ field }) => (
                                            <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Dusun</FormLabel><FormControl><Input className="h-11 rounded-xl" {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                        <FormField control={form.control} name="domisiliKelurahan" render={({ field }) => (
                                            <FormItem><FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kelurahan</FormLabel><FormControl><Input className="h-11 rounded-xl" {...field} /></FormControl><FormMessage /></FormItem>
                                        )} />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <FormField control={form.control} name="domisiliProvinsi" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Provinsi</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl><SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder={isLoadingProvinsi ? "Loading..." : "Pilih"} /></SelectTrigger></FormControl>
                                                    <SelectContent>
                                                        {provinsiData?.data?.map((item) => (
                                                            <SelectItem key={item.idProvinsi} value={String(item.idProvinsi)}>{item.namaProvinsi}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                        <FormField control={form.control} name="domisiliKota" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Kota</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl><SelectTrigger className="h-11 rounded-xl"><SelectValue placeholder={isLoadingKota ? "Loading..." : "Pilih"} /></SelectTrigger></FormControl>
                                                    <SelectContent>
                                                        {kotaData?.data?.map((item) => (
                                                            <SelectItem key={item.idKota} value={String(item.idKota)}>{item.namaKota}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                        <FormField control={form.control} name="domisiliKodepos" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Kode Pos</FormLabel>
                                                <FormControl><Input className="h-11 rounded-xl" maxLength={5} {...field} /></FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )} />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-100">
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={prevStep}
                                disabled={currentStep === 1}
                                className="text-slate-500 hover:text-slate-700"
                            >
                                Kembali
                            </Button>

                            {currentStep === steps.length ? (
                                <Button
                                    key="btn-submit"
                                    type="button"
                                    onClick={form.handleSubmit(onSubmit)}
                                    disabled={createMutation.isPending || updateMutation.isPending}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white min-w-[140px]"
                                >
                                    {(createMutation.isPending || updateMutation.isPending) ? (
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Menyimpan...
                                        </div>
                                    ) : (
                                        isEditMode ? "Simpan Perubahan" : "Simpan Pegawai"
                                    )}
                                </Button>
                            ) : (
                                <Button
                                    key="btn-next"
                                    type="button"
                                    onClick={nextStep}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white min-w-[100px]"
                                >
                                    Lanjut
                                </Button>
                            )}
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
