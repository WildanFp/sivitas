"use client";

import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import * as v from "valibot";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { format } from "date-fns";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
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
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useTaskTypeList } from "@/hooks/useKatalog";
import { useJadwalList } from "../../hooks/useBlok";

const formSchema = v.object({
    idJadwal: v.pipe(v.number(), v.minValue(1, "Jadwal wajib dipilih")),
    deskripsiTugas: v.string(),
    kategoriTugasproject: v.pipe(v.number(), v.minValue(1, "Kategori wajib dipilih")),
    idJenistugas: v.pipe(v.number(), v.minValue(1, "Jenis tugas wajib dipilih")),
    bobot: v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
    targetSelesai: v.pipe(v.string(), v.minLength(1, "Tanggal selesai wajib diisi")),
    jamTargetSelesai: v.string(),
    adaKelompok: v.boolean(),
    adaPresentasi: v.boolean(),
    file: v.optional(v.nullable(v.any())),
});

type FormValues = v.InferOutput<typeof formSchema>;

interface TugasFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (values: FormValues) => void;
    initialData?: any;
    isPending: boolean;
    idBlok: number;
}

export function TugasFormModal({ isOpen, onClose, onSubmit, initialData, isPending, idBlok }: TugasFormModalProps) {
    const { data: jadwalList } = useJadwalList(idBlok);
    const { data: jenisTugasList } = useTaskTypeList();

    const form = useForm<FormValues>({
        resolver: valibotResolver(formSchema),
        defaultValues: {
            idJadwal: 0,
            deskripsiTugas: "",
            kategoriTugasproject: 0,
            idJenistugas: 0,
            bobot: 0,
            targetSelesai: "",
            jamTargetSelesai: "",
            adaKelompok: false,
            adaPresentasi: false,
            file: null,
        },
    });

    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                form.reset({
                    idJadwal: Number(initialData.id_jadwal || initialData.idJadwal) || 0,
                    deskripsiTugas: initialData.deskripsi_tugas || initialData.deskripsiTugas || "",
                    kategoriTugasproject: Number(initialData.kategori_tugasproject || initialData.kategoriTugasproject || 0),
                    idJenistugas: Number(initialData.id_jenistugas || initialData.idJenistugas) || 0,
                    bobot: Number(initialData.bobot) || 0,
                    targetSelesai: initialData.target_selesai || initialData.targetSelesai
                        ? format(new Date(initialData.target_selesai || initialData.targetSelesai), "yyyy-MM-dd")
                        : "",
                    jamTargetSelesai: initialData.jam_target_selesai || initialData.jamTargetSelesai || "",
                    adaKelompok: initialData.adaKelompok === true || initialData.adaKelompok === 1 || initialData.adakelompok === 1,
                    adaPresentasi: initialData.adaPresentasi === true || initialData.adaPresentasi === 1 || initialData.adapresentasi === 1,
                    file: null,
                });
            } else {
                form.reset({
                    idJadwal: 0,
                    deskripsiTugas: "",
                    kategoriTugasproject: 0,
                    idJenistugas: 0,
                    bobot: 0,
                    targetSelesai: "",
                    jamTargetSelesai: "",
                    adaKelompok: false,
                    adaPresentasi: false,
                    file: null,
                });
            }
        }
    }, [isOpen, initialData, form]);





    const handleFormSubmit = (data: FormValues) => {
        let filePayload = data.file;
        if (data.file instanceof FileList && data.file.length > 0) {
            filePayload = data.file[0];
        } else if (data.file && Array.isArray(data.file) && data.file[0] instanceof File) {
            filePayload = data.file[0];
        }

        onSubmit({ ...data, file: filePayload });
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{initialData ? "Edit Tugas" : "Tambah Tugas Baru"}</DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">

                        <FormField
                            control={form.control}
                            name="idJadwal"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Topik Kuliah (Jadwal)</FormLabel>
                                    <Select
                                        onValueChange={(val) => field.onChange(Number(val))}
                                        value={field.value && field.value !== 0 ? String(field.value) : undefined}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Pilih Jadwal / Topik" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {jadwalList?.data?.map((j: any) => (
                                                <SelectItem key={j.idJadwal} value={String(j.idJadwal)}>
                                                    {j.topikKuliah} ({format(new Date(j.tanggal), 'dd MMM')})
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="kategoriTugasproject"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Kategori</FormLabel>
                                        <Select
                                            onValueChange={(val) => field.onChange(Number(val))}
                                            value={field.value && field.value !== 0 ? String(field.value) : undefined}
                                        >
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Pilih Kategori" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="1">Proyek</SelectItem>
                                                <SelectItem value="2">Tugas</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="idJenistugas"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Jenis Tugas</FormLabel>
                                        <Select
                                            onValueChange={(val) => field.onChange(Number(val))}
                                            value={field.value && field.value !== 0 ? String(field.value) : undefined}
                                        >
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Pilih Jenis" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {jenisTugasList?.data?.map((item: any) => (
                                                    <SelectItem key={item.idJenistugas} value={String(item.idJenistugas)}>
                                                        {item.nama}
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
                            name="deskripsiTugas"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Deskripsi Tugas</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            {...field}
                                            value={field.value ?? ""}
                                            placeholder="Masukkan detail instruksi tugas..."
                                            rows={3}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-3 gap-4">
                            <FormField
                                control={form.control}
                                name="bobot"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Bobot (%)</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="number"
                                                value={field.value === 0 ? "" : field.value}
                                                onChange={(e) => {
                                                    const val = e.target.value;
                                                    field.onChange(val === "" ? 0 : Number(val));
                                                }}
                                                placeholder="0"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="targetSelesai"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Tanggal Selesai</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="date"
                                                {...field}
                                                value={field.value ?? ""}
                                                placeholder="Pilih Tanggal Selesai"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="jamTargetSelesai"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Jam Selesai</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="time"
                                                {...field}
                                                value={field.value ?? ""}
                                                placeholder="Pilih Jam Selesai"
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="adaKelompok"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                        <div className="space-y-0.5">
                                            <FormLabel className="text-base">Tugas Kelompok</FormLabel>
                                            <FormDescription>
                                                Aktifkan jika tugas dikerjakan berkelompok
                                            </FormDescription>
                                        </div>
                                        <FormControl>
                                            <Switch
                                                checked={field.value}
                                                onCheckedChange={field.onChange}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="adaPresentasi"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                        <div className="space-y-0.5">
                                            <FormLabel className="text-base">Ada Presentasi</FormLabel>
                                            <FormDescription>
                                                Aktifkan jika memerlukan jadwal presentasi
                                            </FormDescription>
                                        </div>
                                        <FormControl>
                                            <Switch
                                                checked={field.value}
                                                onCheckedChange={field.onChange}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="file"
                            render={({ field: { onChange, value, ...field } }) => (
                                <FormItem>
                                    <FormLabel>Lampiran File (Opsional)</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="file"
                                            {...field}
                                            onChange={(e) => onChange(e.target.files)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose} disabled={isPending}>
                                Batal
                            </Button>
                            <Button type="submit" disabled={isPending}>
                                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Simpan
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
