"use client";

import { useState } from "react";
import * as v from "valibot";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Home,
  Loader2,
  Pencil,
  User,
  UserPlus,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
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

import { useCreateDosen, useUpdateDosen } from "../hooks/useDosen";
import type { CreateDosenPayload, Dosen } from "../types";
import type { FieldPath } from "react-hook-form";
import {
  useAgamaList,
  useJenisKepegawaianList,
  useKotaList,
  useProvinsiList,
  useStatusPernikahanList,
} from "@/hooks/useKatalog";

// ── Valibot Schema (ref: EmployeeForm.tsx) ────────────────────────────────
const dosenFormSchema = v.object({
  // Step 1: Data Pribadi
  namaDosen: v.pipe(v.string(), v.minLength(2, "Minimal 2 karakter")),
  nip: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
  nidn: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
  nik: v.pipe(
    v.string(),
    v.minLength(16, "NIK harus 16 digit"),
    v.maxLength(16, "NIK harus 16 digit"),
  ),
  jenisKelamin: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
  tempatLahir: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
  tanggalLahir: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
  kewarganegaraan: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
  idAgama: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),

  // Step 2: Data Kepegawaian
  idJeniskepegawaian: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
  jabatanStruktural: v.pipe(v.string(), v.minLength(1, "Wajib diisi")),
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

  // Optional kepegawaian (tetap string agar konsisten)
  noSkCpns: v.optional(v.string()),
  tanggalSkCpns: v.optional(v.string()),
  tanggalPengangkatan: v.optional(v.string()),
  noSkPengangkatan: v.optional(v.string()),
  lembagaPengangkatan: v.optional(v.string()),
  pangkat: v.optional(v.string()),
  golongan: v.optional(v.string()),
});

type FormValues = v.InferOutput<typeof dosenFormSchema>;
type FormFieldName = FieldPath<FormValues>;

// ── Steps Configuration ─────────────────────────────────────────────────
const steps = [
  {
    id: 1,
    title: "Data Pribadi",
    icon: User,
    description: "Identitas dasar dosen",
    fields: [
      "namaDosen",
      "nip",
      "nidn",
      "nik",
      "jenisKelamin",
      "tempatLahir",
      "tanggalLahir",
      "kewarganegaraan",
      "idAgama",
    ],
  },
  {
    id: 2,
    title: "Data Kepegawaian",
    icon: Briefcase,
    description: "Informasi jabatan dan status",
    fields: [
      "idJeniskepegawaian",
      "jabatanStruktural",
      "lokasiKantor",
      "tanggalBergabung",
      "status",
    ],
  },
  {
    id: 3,
    title: "Kontak & Domisili",
    icon: Home,
    description: "Informasi kontak dan alamat",
    fields: [
      "email",
      "noTelepon1",
      "noTelepon2",
      "idStatusPernikahan",
      "domisiliJalan",
      "domisiliRt",
      "domisiliRw",
      "domisiliDusun",
      "domisiliKelurahan",
      "domisiliKodepos",
      "domisiliProvinsi",
      "domisiliKota",
    ],
  },
];

interface DosenFormProps {
  onSuccess?: () => void;
  editData?: Dosen;
}

export function DosenForm({ onSuccess, editData }: DosenFormProps) {
  const isEditMode = !!editData;
  const createMutation = useCreateDosen();
  const updateMutation = useUpdateDosen();

  // Catalogs (reuse from employee feature; ref: EmployeeForm.tsx)
  const { data: agamaData, isLoading: isLoadingAgama } = useAgamaList();
  const { data: kotaData, isLoading: isLoadingKota } = useKotaList();
  const { data: provinsiData, isLoading: isLoadingProvinsi } = useProvinsiList();
  const { data: jenisKepegawaianData, isLoading: isLoadingJenis } = useJenisKepegawaianList();
  const { data: statusPernikahanData, isLoading: isLoadingStatusNikah } = useStatusPernikahanList();

  const [currentStep, setCurrentStep] = useState(1);
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<FormValues>({
    resolver: valibotResolver(dosenFormSchema),
    defaultValues: editData ? {
      namaDosen: editData.namaDosen,
      nip: editData.nip,
      nidn: editData.nidn,
      nik: editData.nik,
      jenisKelamin: editData.jenisKelamin,
      tempatLahir: editData.tempatLahir,
      tanggalLahir: editData.tanggalLahir,
      kewarganegaraan: editData.kewarganegaraan,
      idAgama: String(editData.idAgama),
      idJeniskepegawaian: String(editData.idJeniskepegawaian),
      jabatanStruktural: editData.jabatanStruktural,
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
      domisiliKodepos: String(editData.domisiliKodepos),
      domisiliKota: String(editData.domisiliKota),
      domisiliProvinsi: String(editData.domisiliProvinsi),

      noSkCpns: editData.noSkCpns || "",
      tanggalSkCpns: editData.tanggalSkCpns || "",
      tanggalPengangkatan: editData.tanggalPengangkatan || "",
      noSkPengangkatan: editData.noSkPengangkatan || "",
      lembagaPengangkatan: editData.lembagaPengangkatan || "",
      pangkat: editData.pangkat || "",
      golongan: editData.golongan || "",
    } : {
      namaDosen: "",
      nip: "",
      nidn: "",
      nik: "",
      jenisKelamin: "L",
      tempatLahir: "",
      tanggalLahir: "",
      kewarganegaraan: "WNI",
      idAgama: "",
      idJeniskepegawaian: "",
      jabatanStruktural: "",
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

      noSkCpns: "",
      tanggalSkCpns: "",
      tanggalPengangkatan: "",
      noSkPengangkatan: "",
      lembagaPengangkatan: "",
      pangkat: "",
      golongan: "",
    },
    mode: "onSubmit",
  });

  const nextStep = async () => {
    const fields = (steps[currentStep - 1]?.fields ?? []) as FormFieldName[];
    const valid = await form.trigger(fields, { shouldFocus: true });
    if (valid) setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const resetWizard = () => {
    setCurrentStep(1);
    form.reset();
  };

  const onSubmit = async (values: FormValues) => {
    const payload: CreateDosenPayload = {
      namaDosen: values.namaDosen,
      jenisKelamin: values.jenisKelamin,
      nip: values.nip,
      nidn: values.nidn,
      jabatanStruktural: values.jabatanStruktural,
      kewarganegaraan: values.kewarganegaraan,
      tempatLahir: values.tempatLahir,
      tanggalLahir: values.tanggalLahir,
      nik: values.nik,
      idAgama: parseInt(values.idAgama, 10),
      domisiliJalan: values.domisiliJalan,
      domisiliRt: values.domisiliRt,
      domisiliRw: values.domisiliRw,
      domisiliDusun: values.domisiliDusun,
      domisiliKelurahan: values.domisiliKelurahan,
      domisiliKota: parseInt(values.domisiliKota, 10),
      domisiliProvinsi: parseInt(values.domisiliProvinsi, 10),
      domisiliKodepos: values.domisiliKodepos,
      noTelepon1: values.noTelepon1,
      noTelepon2: values.noTelepon2 || undefined,
      email: values.email,
      tanggalBergabung: values.tanggalBergabung,
      noSkCpns: values.noSkCpns || undefined,
      tanggalSkCpns: values.tanggalSkCpns || undefined,
      tanggalPengangkatan: values.tanggalPengangkatan || undefined,
      noSkPengangkatan: values.noSkPengangkatan || undefined,
      lembagaPengangkatan: values.lembagaPengangkatan || undefined,
      pangkat: values.pangkat || undefined,
      golongan: values.golongan || undefined,
      idStatusPernikahan: parseInt(values.idStatusPernikahan, 10),
      lokasiKantor: values.lokasiKantor,
      status: parseInt(values.status, 10),
      idJeniskepegawaian: parseInt(values.idJeniskepegawaian, 10),
    };

    const mutation = isEditMode
      ? updateMutation.mutateAsync({ id: editData!.idDosen, payload })
      : createMutation.mutateAsync(payload);

    return toast.promise(mutation, {
      loading: isEditMode ? "Mengubah dosen..." : "Menambahkan dosen...",
      success: (res: any) => {
        setIsOpen(false);
        setTimeout(() => resetWizard(), 250);
        if (onSuccess) onSuccess();
        return res?.detail || (isEditMode ? "Dosen berhasil diubah!" : "Dosen berhasil ditambahkan!");
      },
      error: (err) => (err instanceof Error ? err.message : "Gagal menyimpan dosen."),
    });
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) setTimeout(() => resetWizard(), 250);
      }}
    >
      <DialogTrigger asChild>
        {isEditMode ? (
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2">
            <Pencil size={16} />
            Edit Dosen
          </Button>
        ) : (
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2">
            <UserPlus size={16} />
            Tambah Dosen
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="rounded-2xl border-slate-100 shadow-2xl sm:max-w-3xl p-0 overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>{isEditMode ? "Edit Dosen" : "Tambah Dosen"}</DialogTitle>
          <DialogDescription>Form {isEditMode ? "edit" : "tambah"} dosen</DialogDescription>
        </DialogHeader>

        {/* Wizard Progress Header (ref: EmployeeForm.tsx) */}
        <div className="bg-slate-50 border-b border-slate-100 p-6">
          <div className="flex items-center justify-between relative max-w-2xl mx-auto">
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
                <div
                  key={step.id}
                  className="relative z-10 flex flex-col items-center gap-2 bg-slate-50 px-2"
                >
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                      isCurrent
                        ? "bg-indigo-600 text-white ring-4 ring-indigo-100 shadow-lg scale-110"
                        : isActive
                          ? "bg-indigo-600 text-white"
                          : "bg-white border-2 border-slate-200 text-slate-400",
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
                      isCurrent ? "text-indigo-600" : "text-slate-400",
                    )}
                  >
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-6 pt-4 max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col gap-1.5 mb-8">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-inner">
                {(() => {
                  const Icon = steps[currentStep - 1]?.icon ?? User;
                  return <Icon size={18} />;
                })()}
              </div>
              {steps[currentStep - 1]?.title ?? "Form Dosen"}
            </h2>
            <p className="text-sm font-medium text-slate-400 ml-11">
              {steps[currentStep - 1]?.description ?? ""}
            </p>
          </div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {currentStep === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="namaDosen"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            Nama Lengkap
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="h-11 rounded-xl"
                              placeholder="Nama Dosen"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="nip"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            NIP
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="h-11 rounded-xl"
                              placeholder="Nomor Induk"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="nidn"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            NIDN
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="h-11 rounded-xl"
                              placeholder="NIDN"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="nik"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            NIK (KTP)
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="h-11 rounded-xl"
                              placeholder="16 digit NIK"
                              maxLength={16}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="jenisKelamin"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            Jenis Kelamin
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-11 rounded-xl">
                                <SelectValue placeholder="Pilih" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="L">Laki-laki</SelectItem>
                              <SelectItem value="P">Perempuan</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="tempatLahir"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            Tempat Lahir
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="h-11 rounded-xl"
                              placeholder="Banyumas"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="tanggalLahir"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            Tanggal Lahir
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="date"
                              className="h-11 rounded-xl"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="kewarganegaraan"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            Kewarganegaraan
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-11 rounded-xl">
                                <SelectValue placeholder="Pilih" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="WNI">WNI</SelectItem>
                              <SelectItem value="WNA">WNA</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="idAgama"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            Agama
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-11 rounded-xl">
                                <SelectValue
                                  placeholder={isLoadingAgama ? "Loading..." : "Pilih Agama"}
                                />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {agamaData?.data?.map((item) => (
                                <SelectItem key={item.idAgama} value={String(item.idAgama)}>
                                  {item.namaAgama}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              )}
              {currentStep === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="idJeniskepegawaian"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            Jenis Kepegawaian
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-11 rounded-xl">
                                <SelectValue
                                  placeholder={isLoadingJenis ? "Loading..." : "Pilih Jenis"}
                                />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {jenisKepegawaianData?.data?.map((item) => (
                                <SelectItem
                                  key={item.idJenisKepegawaian}
                                  value={String(item.idJenisKepegawaian)}
                                >
                                  {item.namaJenisKepegawaian}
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
                      name="jabatanStruktural"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            Jabatan Struktural
                          </FormLabel>
                          <FormControl>
                            <Input className="h-11 rounded-xl" placeholder="Ketua Program Studi" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lokasiKantor"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            Lokasi Kantor
                          </FormLabel>
                          <FormControl>
                            <Input className="h-11 rounded-xl" placeholder="Gedung Dekanat Lt. 2" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="tanggalBergabung"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            Tanggal Bergabung
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="date"
                              className="h-11 rounded-xl"
                              {...field}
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
                        <FormItem className="md:col-span-2">
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            Status Dosen
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-11 rounded-xl">
                                <SelectValue placeholder="Pilih Status" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="1">Aktif</SelectItem>
                              <SelectItem value="0">Tidak Aktif</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              )}
              {currentStep === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            Email
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              className="h-11 rounded-xl"
                              placeholder="email@unsoed.ac.id"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="idStatusPernikahan"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            Status Pernikahan
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="h-11 rounded-xl">
                                <SelectValue
                                  placeholder={isLoadingStatusNikah ? "Loading..." : "Pilih Status"}
                                />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {statusPernikahanData?.data?.map((item, index) => (
                                <SelectItem
                                  key={item.idStatuspernikahan ?? `status-${index}`}
                                  value={String(item.idStatuspernikahan ?? index)}
                                >
                                  {item.namaStatuspernikahan}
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
                      name="noTelepon1"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            No. Telepon 1
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="h-11 rounded-xl"
                              placeholder="081..."
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="noTelepon2"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            No. Telepon 2
                          </FormLabel>
                          <FormControl>
                            <Input
                              className="h-11 rounded-xl"
                              placeholder="081..."
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest">
                      Alamat Domisili
                    </h4>
                    <FormField
                      control={form.control}
                      name="domisiliJalan"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                            Jalan / No. Rumah
                          </FormLabel>
                          <FormControl>
                            <Input className="h-11 rounded-xl" placeholder="Jl. Kampus No. 1" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      <FormField
                        control={form.control}
                        name="domisiliRt"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                              RT
                            </FormLabel>
                            <FormControl>
                              <Input className="h-11 rounded-xl text-center" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="domisiliRw"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                              RW
                            </FormLabel>
                            <FormControl>
                              <Input className="h-11 rounded-xl text-center" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="domisiliDusun"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                              Dusun
                            </FormLabel>
                            <FormControl>
                              <Input className="h-11 rounded-xl" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="domisiliKelurahan"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                              Kelurahan
                            </FormLabel>
                            <FormControl>
                              <Input className="h-11 rounded-xl" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <FormField
                        control={form.control}
                        name="domisiliProvinsi"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                              Provinsi
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-11 rounded-xl">
                                  <SelectValue
                                    placeholder={isLoadingProvinsi ? "Loading..." : "Pilih"}
                                  />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {provinsiData?.data?.map((item) => (
                                  <SelectItem
                                    key={item.idProvinsi}
                                    value={String(item.idProvinsi)}
                                  >
                                    {item.namaProvinsi}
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
                        name="domisiliKota"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                              Kota
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-11 rounded-xl">
                                  <SelectValue placeholder={isLoadingKota ? "Loading..." : "Pilih"} />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {kotaData?.data?.map((item) => (
                                  <SelectItem key={item.idKota} value={String(item.idKota)}>
                                    {item.namaKota}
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
                        name="domisiliKodepos"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                              Kode Pos
                            </FormLabel>
                            <FormControl>
                              <Input className="h-11 rounded-xl" maxLength={5} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </div>
              )}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest">
                  Informasi Opsional
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="noSkCpns"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                          No SK CPNS
                        </FormLabel>
                        <FormControl>
                          <Input className="h-11 rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="tanggalSkCpns"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                          Tgl SK CPNS
                        </FormLabel>
                        <FormControl>
                          <Input type="date" className="h-11 rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="tanggalPengangkatan"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                          Tgl Pengangkatan
                        </FormLabel>
                        <FormControl>
                          <Input type="date" className="h-11 rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="noSkPengangkatan"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                          No SK Pengangkatan
                        </FormLabel>
                        <FormControl>
                          <Input className="h-11 rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="lembagaPengangkatan"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                          Lembaga Pengangkatan
                        </FormLabel>
                        <FormControl>
                          <Input className="h-11 rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="pangkat"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                          Pangkat
                        </FormLabel>
                        <FormControl>
                          <Input className="h-11 rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="golongan"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                          Golongan
                        </FormLabel>
                        <FormControl>
                          <Input className="h-11 rounded-xl" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
