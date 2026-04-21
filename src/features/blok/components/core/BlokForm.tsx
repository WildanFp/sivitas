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
    FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import { useCreateBlok } from "../../hooks/useBlok";
import { useGlobalDosenList, useGlobalPegawaiList } from "@/hooks/useGlobal";
import { useMataKuliahList } from "@/features/mata-kuliah/hooks/useMataKuliah";
import { CreateAkademikBlokPayload, AkademikBlok } from "../../types";
import { BookOpen, CalendarIcon, CheckCircle2, Layers, User, Settings, FolderOpen, Bell } from "lucide-react";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { MultiSelect } from "@/components/ui/multi-select";

// ── Valibot Schema ──────────────────────────────────────────────────────
const blokFormSchema = v.object({
    // Basic Info
    idMatakuliah: v.string("Wajib dipilih"),
    kodeBlok: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    namaBlok: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    deskripsi: v.optional(v.string()),

    // Academic Info
    tahunAkademik: v.pipe(v.string(), v.minLength(4, "Format tahun salah")),
    semester: v.string("Wajib diisi"), // conversion handled later

    // Personnel
    idDosen: v.string("Wajib dipilih"),
    idsSekretaris: v.array(v.string()), // Updated to array of strings
    idsAdmin: v.array(v.string()), // Added PIC as idsAdmin

    // Details
    reminderset: v.optional(v.string()), // Comma separated
    linkFolder: v.optional(v.string()),
    status: v.string(), // "1" or "0"
    totalPbl: v.string(),

    // Dates
    tanggalMulai: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
    tanggalSelesai: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
});

type FormValues = v.InferOutput<typeof blokFormSchema>;

const steps = [
    {
        id: 1,
        title: "Informasi Dasar",
        icon: BookOpen,
        description: "Mata Kuliah, Kode & Nama Blok",
        fields: ["idMatakuliah", "kodeBlok", "namaBlok", "deskripsi"]
    },
    {
        id: 2,
        title: "Akademik & Personil",
        icon: User,
        description: "Dosen, PIC, Sekretaris",
        fields: ["tahunAkademik", "semester", "idDosen", "idsAdmin", "idsSekretaris"]
    },
    {
        id: 3,
        title: "Detail & Tanggal",
        icon: Settings,
        description: "Tanggal, Link, Status",
        fields: ["tanggalMulai", "tanggalSelesai", "linkFolder", "status", "reminderset", "totalPbl"]
    }
];

interface BlokFormProps {
    onSuccess?: () => void;
    editData?: AkademikBlok;
}

export function BlokForm({ onSuccess, editData }: BlokFormProps) {
    const isEditMode = !!editData;
    const createMutation = useCreateBlok();
    const { data: mkData, isLoading: loadingMK } = useMataKuliahList({ limit: 100 });
    const { data: dosenData, isLoading: loadingDosen } = useGlobalDosenList({ limit: 100 });
    const { data: pegawaiData, isLoading: loadingPegawai } = useGlobalPegawaiList({ limit: 100 });

    const [currentStep, setCurrentStep] = useState(1);

    const form = useForm<FormValues>({
        resolver: valibotResolver(blokFormSchema),
        defaultValues: {
            idMatakuliah: editData ? String(editData.idMatakuliah) : "",
            kodeBlok: editData?.kodeBlok || "",
            namaBlok: editData?.namaBlok || "",
            deskripsi: editData?.deskripsi || "",
            tahunAkademik: editData?.tahunAkademik || new Date().getFullYear().toString(),
            semester: editData ? String(editData.semester) : "1",
            idDosen: editData ? String(editData.idDosen) : "",
            idsSekretaris: editData?.idsSekretaris ? editData.idsSekretaris.split(',').map(s => s.trim()) : [],
            idsAdmin: (editData?.idsAdmin || editData?.idsPic) ? (editData.idsAdmin || editData.idsPic)!.split(',').map(s => s.trim()) : [],
            reminderset: editData?.reminderset || "",
            linkFolder: editData?.linkFolder || "",
            status: editData ? String(editData.status) : "1",
            totalPbl: editData ? String(editData.totalPbl) : "0",
            tanggalMulai: editData?.tanggalMulai || "",
            tanggalSelesai: editData?.tanggalSelesai || "",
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
        // Parse comma separated IDs to array of numbers
        const parseIds = (str?: string) => str ? str.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n)) : [];
        const parseStrings = (str?: string) => str ? str.split(',').map(s => s.trim()).filter(s => s.length > 0) : [];

        const payload: CreateAkademikBlokPayload = {
            idMatakuliah: parseInt(values.idMatakuliah),
            kodeBlok: values.kodeBlok,
            namaBlok: values.namaBlok,
            deskripsi: values.deskripsi,
            tahunAkademik: values.tahunAkademik,
            semester: parseInt(values.semester),
            idDosen: parseInt(values.idDosen),
            idsSekretaris: values.idsSekretaris.map(s => parseInt(s)), // ids are strings in multiselect, convert to numbers
            idsAdmin: values.idsAdmin.map(s => parseInt(s)),
            reminderset: parseStrings(values.reminderset),
            linkFolder: values.linkFolder,
            status: parseInt(values.status),
            tanggalMulai: values.tanggalMulai,
            tanggalSelesai: values.tanggalSelesai,
            totalPbl: parseInt(values.totalPbl),
        };

        const promise = createMutation.mutateAsync(payload).then((res) => {
            if (!isEditMode) form.reset();
            onSuccess?.();
            return res;
        });

        toast.promise(promise, {
            loading: "Menyimpan data blok...",
            success: "Data blok berhasil disimpan!",
            error: "Gagal menyimpan data blok.",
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

                        {/* Step 1 */}
                        {currentStep === 1 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <FormField control={form.control} name="idMatakuliah" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Mata Kuliah</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Pilih Mata Kuliah" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {mkData?.data?.map((mk) => (
                                                    <SelectItem key={mk.idMatakuliah} value={String(mk.idMatakuliah)}>
                                                        {mk.kodeMatakuliah} - {mk.namaMatakuliah}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="kodeBlok" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Kode Blok</FormLabel>
                                            <FormControl><Input placeholder="BLK-001" {...field} value={field.value ?? ""} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="namaBlok" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nama Blok</FormLabel>
                                            <FormControl><Input placeholder="Blok Kedokteran Dasar" {...field} value={field.value ?? ""} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <FormField control={form.control} name="deskripsi" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Deskripsi</FormLabel>
                                        <FormControl><Textarea placeholder="Deskripsi blok..." {...field} value={field.value ?? ""} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                            </div>
                        )}

                        {/* Step 2 */}
                        {currentStep === 2 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="tahunAkademik" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Tahun Akademik</FormLabel>
                                            <FormControl><Input placeholder="2025/2026" {...field} value={field.value ?? ""} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="semester" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Semester</FormLabel>
                                            <FormControl><Input type="number" placeholder="1" {...field} value={field.value ?? "0"} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>

                                <FormField control={form.control} name="idDosen" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Koordinator (Dosen)</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Pilih Dosen" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {dosenData?.data?.map((dosen) => (
                                                    <SelectItem key={dosen.idDosen} value={String(dosen.idDosen)}>
                                                        {dosen.namaDosen}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )} />


                                <FormField control={form.control} name="idsAdmin" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>PIC Blok</FormLabel>
                                        <FormControl>
                                            <MultiSelect
                                                selected={field.value}
                                                options={dosenData?.data?.map(d => ({ label: d.namaDosen || d.nip, value: String(d.idDosen) })) || []}
                                                onChange={field.onChange}
                                                placeholder="Pilih PIC..."
                                            />
                                        </FormControl>
                                        <FormDescription>Pilih satu atau lebih dosen sebagai PIC</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )} />

                                <FormField control={form.control} name="idsSekretaris" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Sekretaris Blok</FormLabel>
                                        <FormControl>
                                            <MultiSelect
                                                selected={field.value}
                                                options={pegawaiData?.data?.map(p => ({ label: p.namaPegawai || p.noIndukPegawai, value: String(p.idPegawai) })) || []}
                                                onChange={field.onChange}
                                                placeholder="Pilih Sekretaris..."
                                            />
                                        </FormControl>
                                        <FormDescription>Pilih satu atau lebih pegawai sebagai sekretaris</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )} />


                            </div>
                        )}

                        {/* Step 3 */}
                        {currentStep === 3 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="tanggalMulai" render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                            <FormLabel>Tanggal Mulai</FormLabel>
                                            <Popover>
                                                <PopoverTrigger asChild>
                                                    <FormControl>
                                                        <Button
                                                            variant={"outline"}
                                                            className={cn(
                                                                "w-full pl-3 text-left font-normal h-11 rounded-xl border-slate-200",
                                                                !field.value && "text-muted-foreground"
                                                            )}
                                                        >
                                                            {field.value ? (
                                                                format(new Date(field.value), "PPP")
                                                            ) : (
                                                                <span>Pilih tanggal</span>
                                                            )}
                                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                        </Button>
                                                    </FormControl>
                                                </PopoverTrigger>
                                                <PopoverContent className="w-auto p-0" align="start">
                                                    <Calendar
                                                        mode="single"
                                                        selected={field.value ? new Date(field.value) : undefined}
                                                        onSelect={(date) => field.onChange(date ? format(date, "yyyy-MM-dd") : "")}
                                                        initialFocus
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="tanggalSelesai" render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                            <FormLabel>Tanggal Selesai</FormLabel>
                                            <Popover>
                                                <PopoverTrigger asChild>
                                                    <FormControl>
                                                        <Button
                                                            variant={"outline"}
                                                            className={cn(
                                                                "w-full pl-3 text-left font-normal h-11 rounded-xl border-slate-200",
                                                                !field.value && "text-muted-foreground"
                                                            )}
                                                        >
                                                            {field.value ? (
                                                                format(new Date(field.value), "PPP")
                                                            ) : (
                                                                <span>Pilih tanggal</span>
                                                            )}
                                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                        </Button>
                                                    </FormControl>
                                                </PopoverTrigger>
                                                <PopoverContent className="w-auto p-0" align="start">
                                                    <Calendar
                                                        mode="single"
                                                        selected={field.value ? new Date(field.value) : undefined}
                                                        onSelect={(date) => field.onChange(date ? format(date, "yyyy-MM-dd") : "")}
                                                        initialFocus
                                                    />
                                                </PopoverContent>
                                            </Popover>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="totalPbl" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Total PBL</FormLabel>
                                            <FormControl><Input type="number" {...field} value={field.value ?? "0"} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="status" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Status</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl><SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="1">Aktif</SelectItem>
                                                    <SelectItem value="0">Tidak Aktif</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <FormField control={form.control} name="linkFolder" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Link Folder</FormLabel>
                                        <FormControl><Input placeholder="https://..." {...field} value={field.value ?? ""} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="reminderset" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Reminder Set (Comma separated)</FormLabel>
                                        <FormControl><Input placeholder="reminder1, reminder2" {...field} value={field.value ?? ""} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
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
                                    disabled={createMutation.isPending}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 rounded-xl h-11 shadow-lg shadow-indigo-100 min-w-[160px]"
                                >
                                    {createMutation.isPending ? "Menyimpan..." : (isEditMode ? "Simpan Perubahan" : "Simpan Data")}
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
        </Card >
    );
}
