import { useState, useMemo, useEffect } from "react";
import * as v from "valibot";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useForm } from "react-hook-form";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Calendar as CalendarIcon,
    Clock,
    MapPin,
    User,
    BookOpen,
    Save,
    Loader2,
    Search,
    Check,
    ChevronsUpDown,
} from "lucide-react";
import { useJenisKuliahList, useLokasiList, useBidangIlmuList, useDosenTamuList } from "@/hooks/useKatalog";
import { useCreateJadwal, useUpdateJadwal, usePblGroupSummary } from "../../hooks/useBlok";
import { useGlobalDosenList } from "@/hooks/useGlobal";
import { JadwalBlok, CreateJadwalBlokPayload, PblGroupItem } from "../../types";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { MultiSelect } from "@/components/ui/multi-select";
import { toast } from "sonner";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

const jadwalSchema = v.object({
    topikKuliah: v.pipe(v.string(), v.minLength(1, "Topik kuliah wajib diisi")),
    idJeniskuliah: v.string("Jenis kuliah wajib dipilih"),
    idsBidangIlmu: v.array(v.string()),
    tanggal: v.pipe(v.string(), v.minLength(1, "Tanggal wajib diisi")),
    jamMulai: v.pipe(v.string(), v.minLength(1, "Jam mulai wajib diisi")),
    jamSelesai: v.pipe(v.string(), v.minLength(1, "Jam selesai wajib diisi")),
    idLokasi: v.string("Lokasi wajib dipilih"),
    idDosen: v.optional(v.string()),
    idDosentamu: v.optional(v.string()),
    kodeKelas: v.optional(v.string()),
    kelompokpbls: v.array(v.string()),
});

type FormValues = v.InferOutput<typeof jadwalSchema>;

interface JadwalModalProps {
    isOpen: boolean;
    onClose: () => void;
    idBlok: number;
    editData?: JadwalBlok | null;
}

export function JadwalModal({ isOpen, onClose, idBlok, editData }: JadwalModalProps) {
    const isEdit = !!editData;
    const createMutation = useCreateJadwal();
    const updateMutation = useUpdateJadwal();

    const { data: jkData } = useJenisKuliahList();
    const { data: lokasiData } = useLokasiList();
    const { data: biData } = useBidangIlmuList();
    const { data: dtData } = useDosenTamuList();
    const { data: pblData } = usePblGroupSummary(idBlok);

    const [dosenSearch, setDosenSearch] = useState("");
    const [debouncedDosenSearch, setDebouncedDosenSearch] = useState("");
    const [dosenPopoverOpen, setDosenPopoverOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedDosenSearch(dosenSearch);
        }, 500);
        return () => clearTimeout(timer);
    }, [dosenSearch]);

    const { data: dosenData, isLoading: isLoadingDosen } = useGlobalDosenList({
        search: debouncedDosenSearch,
        limit: 10
    });

    const parseStringToArray = (val: any) => {
        if (!val) return [];
        if (typeof val === 'string') return val.split(',').filter(Boolean);
        if (Array.isArray(val)) return val.map(String);
        return [];
    };

    const form = useForm<FormValues>({
        resolver: valibotResolver(jadwalSchema),
        defaultValues: {
            topikKuliah: editData?.topikKuliah || "",
            idJeniskuliah: editData?.idJeniskuliah ? String(editData.idJeniskuliah) : "",
            idsBidangIlmu: parseStringToArray(editData?.idsBidangIlmu),
            tanggal: editData?.tanggal ? format(new Date(editData.tanggal), "yyyy-MM-dd") : "",
            jamMulai: editData?.jamMulai || "",
            jamSelesai: editData?.jamSelesai || "",
            idLokasi: editData?.idLokasi ? String(editData.idLokasi) : "",
            idDosen: editData?.idDosen ? String(editData.idDosen) : "",
            idDosentamu: editData?.idDosentamu ? String(editData.idDosentamu) : "",
            kodeKelas: editData?.kodeKelas || "",
            kelompokpbls: parseStringToArray(editData?.kelompokpbls),
        },
    });

    // Reset form when editData changes or modal opens
    useEffect(() => {
        if (isOpen) {
            form.reset({
                topikKuliah: editData?.topikKuliah || "",
                idJeniskuliah: editData?.idJeniskuliah ? String(editData.idJeniskuliah) : "",
                idsBidangIlmu: parseStringToArray(editData?.idsBidangIlmu),
                tanggal: editData?.tanggal ? format(new Date(editData.tanggal), "yyyy-MM-dd") : "",
                jamMulai: editData?.jamMulai || "",
                jamSelesai: editData?.jamSelesai || "",
                idLokasi: editData?.idLokasi ? String(editData.idLokasi) : "",
                idDosen: editData?.idDosen ? String(editData.idDosen) : "",
                idDosentamu: editData?.idDosentamu ? String(editData.idDosentamu) : "",
                kodeKelas: editData?.kodeKelas || "",
                kelompokpbls: parseStringToArray(editData?.kelompokpbls),
            });
        }
    }, [editData, isOpen, form]);


    const onSubmit = async (values: FormValues) => {
        const payload: CreateJadwalBlokPayload = {
            idBlok: idBlok,
            idJeniskuliah: Number(values.idJeniskuliah),
            idsBidangIlmu: values.idsBidangIlmu.join(','),
            topikKuliah: values.topikKuliah,
            tanggal: values.tanggal,
            jamMulai: values.jamMulai,
            jamSelesai: values.jamSelesai,
            idLokasi: Number(values.idLokasi),
            idDosen: values.idDosen && values.idDosen !== "null" ? Number(values.idDosen) : null,
            idDosentamu: values.idDosentamu && values.idDosentamu !== "null" ? Number(values.idDosentamu) : null,
            kodeKelas: values.kodeKelas || null,
            kelompokpbls: values.kelompokpbls.length > 0 ? values.kelompokpbls.join(',') : null,
            status: editData?.status || 1,
        };

        try {
            if (isEdit) {
                await updateMutation.mutateAsync({ id: editData!.idJadwal, payload });
                toast.success("Jadwal berhasil diperbarui");
            } else {
                await createMutation.mutateAsync(payload);
                toast.success("Jadwal berhasil ditambahkan");
            }
            onClose();
            form.reset();
        } catch (error) {
            toast.error(isEdit ? "Gagal memperbarui jadwal" : "Gagal menambahkan jadwal");
        }
    };

    const isPending = createMutation.isPending || updateMutation.isPending;

    const pblOptions = useMemo(() => {
        if (!pblData?.data?.groups) return [];
        return pblData.data.groups.map((g: PblGroupItem) => ({
            label: `Kelompok ${g.kelompokpbl}`,
            value: String(g.kelompokpbl)
        }));
    }, [pblData]);

    const selectedDosen = useMemo(() => {
        const id = form.watch("idDosen");
        if (!id || id === "null") return null;
        return dosenData?.data?.find(d => String(d.idDosen) === id) || { idDosen: id, namaDosen: editData?.namaDosen || "Dosen terpilih" };
    }, [form.watch("idDosen"), dosenData, editData]);

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="max-w-3xl p-0 overflow-hidden rounded-2xl border-slate-100 shadow-2xl gap-0 max-h-[90vh] flex flex-col">
                <DialogHeader className="p-6 pb-4 bg-white border-b border-slate-100 shrink-0">
                    <DialogTitle className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-200">
                            <CalendarIcon size={20} />
                        </div>
                        {isEdit ? "Edit Jadwal Pertemuan" : "Tambah Jadwal Pertemuan"}
                    </DialogTitle>
                </DialogHeader>

                <div className="flex-1 overflow-y-auto p-6 pt-6">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-6">
                                    <FormField
                                        control={form.control}
                                        name="topikKuliah"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">Topik Perkuliahan</FormLabel>
                                                <div className="relative">
                                                    <BookOpen className="absolute left-3 top-2.5 text-slate-400" size={16} />
                                                    <FormControl>
                                                        <Input className="pl-10 h-10 rounded-xl bg-white border-slate-200 focus:border-indigo-400 focus:ring-indigo-100" placeholder="Contoh: Pengantar Anatomi..." {...field} value={field.value ?? ""} />
                                                    </FormControl>
                                                </div>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <div className="grid grid-cols-2 gap-4">
                                        <FormField
                                            control={form.control}
                                            name="idJeniskuliah"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">Jenis Kuliah</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger className="h-10 rounded-xl bg-white border-slate-200 focus:border-indigo-400 focus:ring-indigo-100">
                                                                <SelectValue placeholder="Pilih Jenis" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            {jkData?.data?.map((jk: any) => (
                                                                <SelectItem key={jk.idJeniskuliah} value={String(jk.idJeniskuliah)}>
                                                                    {jk.namaJeniskuliah}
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
                                            name="kodeKelas"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">Kode Kelas (Opt)</FormLabel>
                                                    <FormControl>
                                                        <Input className="h-10 rounded-xl bg-white border-slate-200 focus:border-indigo-400 focus:ring-indigo-100" placeholder="A, B, or C" {...field} value={field.value ?? ""} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 gap-4">
                                        <FormField
                                            control={form.control}
                                            name="tanggal"
                                            render={({ field }) => (
                                                <FormItem className="flex flex-col">
                                                    <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">Tanggal</FormLabel>
                                                    <Popover>
                                                        <PopoverTrigger asChild>
                                                            <FormControl>
                                                                <Button
                                                                    variant="outline"
                                                                    className={cn(
                                                                        "w-full h-10 pl-3 text-left font-normal rounded-xl bg-white border-slate-200 focus:border-indigo-400 focus:ring-indigo-100",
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
                                            )}
                                        />

                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name="jamMulai"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">Jam Mulai</FormLabel>
                                                        <div className="relative">
                                                            <Clock className="absolute left-3 top-2.5 text-slate-400" size={16} />
                                                            <FormControl>
                                                                <Input type="time" className="pl-10 h-10 rounded-xl bg-white border-slate-200 focus:border-indigo-400 focus:ring-indigo-100" {...field} value={field.value ?? ""} />
                                                            </FormControl>
                                                        </div>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="jamSelesai"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">Jam Selesai</FormLabel>
                                                        <div className="relative">
                                                            <Clock className="absolute left-3 top-2.5 text-slate-400" size={16} />
                                                            <FormControl>
                                                                <Input type="time" className="pl-10 h-10 rounded-xl bg-white border-slate-200 focus:border-indigo-400 focus:ring-indigo-100" {...field} value={field.value ?? ""} />
                                                            </FormControl>
                                                        </div>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <FormField
                                        control={form.control}
                                        name="idLokasi"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">Lokasi / Ruangan</FormLabel>
                                                <Select onValueChange={field.onChange} value={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger className="h-10 rounded-xl bg-white border-slate-200 focus:border-indigo-400 focus:ring-indigo-100">
                                                            <div className="flex items-center gap-2">
                                                                <MapPin size={16} className="text-slate-400" />
                                                                <SelectValue placeholder="Pilih Lokasi" />
                                                            </div>
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        {lokasiData?.data?.map((l: any) => (
                                                            <SelectItem key={l.idLokasi} value={String(l.idLokasi)}>
                                                                {l.namaLokasi}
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
                                        name="idDosen"
                                        render={({ field }) => (
                                            <FormItem className="flex flex-col">
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">Dosen Pengampu</FormLabel>
                                                <Popover open={dosenPopoverOpen} onOpenChange={setDosenPopoverOpen}>
                                                    <PopoverTrigger asChild>
                                                        <FormControl>
                                                            <Button
                                                                variant="outline"
                                                                role="combobox"
                                                                className={cn(
                                                                    "w-full h-10 justify-between rounded-xl bg-white border-slate-200 focus:border-indigo-400 focus:ring-indigo-100 font-normal",
                                                                    !field.value && "text-muted-foreground"
                                                                )}
                                                            >
                                                                <div className="flex items-center gap-2 truncate">
                                                                    <User size={16} className="text-slate-400 shrink-0" />
                                                                    {selectedDosen ? (selectedDosen as any).namaDosen : "Pilih Dosen Internal"}
                                                                </div>
                                                                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                                            </Button>
                                                        </FormControl>
                                                    </PopoverTrigger>
                                                    <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
                                                        <Command shouldFilter={false}>
                                                            <CommandInput
                                                                placeholder="Cari dosen..."
                                                                value={dosenSearch}
                                                                onValueChange={setDosenSearch}
                                                            />
                                                            <CommandList>
                                                                {isLoadingDosen && <CommandEmpty>Mencari...</CommandEmpty>}
                                                                {!isLoadingDosen && dosenData?.data?.length === 0 && <CommandEmpty>Dosen tidak ditemukan.</CommandEmpty>}
                                                                <CommandGroup>
                                                                    <CommandItem
                                                                        value="null"
                                                                        onSelect={() => {
                                                                            field.onChange("null");
                                                                            setDosenPopoverOpen(false);
                                                                        }}
                                                                    >
                                                                        <Check className={cn("mr-2 h-4 w-4", field.value === "null" ? "opacity-100" : "opacity-0")} />
                                                                        -- Tidak ada / Dosen Tamu --
                                                                    </CommandItem>
                                                                    {dosenData?.data?.map((d: any) => (
                                                                        <CommandItem
                                                                            key={d.idDosen}
                                                                            value={String(d.idDosen)}
                                                                            onSelect={() => {
                                                                                field.onChange(String(d.idDosen));
                                                                                setDosenPopoverOpen(false);
                                                                            }}
                                                                        >
                                                                            <Check className={cn("mr-2 h-4 w-4", field.value === String(d.idDosen) ? "opacity-100" : "opacity-0")} />
                                                                            {d.namaDosen}
                                                                        </CommandItem>
                                                                    ))}
                                                                </CommandGroup>
                                                            </CommandList>
                                                        </Command>
                                                    </PopoverContent>
                                                </Popover>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="idDosentamu"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">Dosen Tamu (Opt)</FormLabel>
                                                <Select onValueChange={field.onChange} value={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger className="h-10 rounded-xl bg-white border-slate-200 text-slate-500 focus:border-indigo-400 focus:ring-indigo-100">
                                                            <SelectValue placeholder="Pilih Dosen Tamu" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="null">-- Tidak ada --</SelectItem>
                                                        {dtData?.data?.map((dt: any) => (
                                                            <SelectItem key={dt.id} value={String(dt.id)}>
                                                                {dt.nama}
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
                                        name="idsBidangIlmu"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">Bidang Ilmu</FormLabel>
                                                <FormControl>
                                                    <MultiSelect
                                                        selected={field.value}
                                                        options={biData?.data?.map((bi: any) => ({ label: bi.namaBidangilmu, value: String(bi.idBidangilmu) })) || []}
                                                        onChange={field.onChange}
                                                        placeholder="Pilih Bidang Ilmu..."
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="kelompokpbls"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel className="text-xs font-bold text-slate-500 uppercase tracking-widest">Kelompok PBL</FormLabel>
                                                <FormControl>
                                                    <MultiSelect
                                                        selected={field.value}
                                                        options={pblOptions}
                                                        onChange={field.onChange}
                                                        placeholder="Pilih Kelompok PBL..."
                                                    />
                                                </FormControl>
                                                <FormDescription className="text-[10px] uppercase font-bold text-slate-400">Kosongkan jika bukan kegiatan PBL.</FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>
                        </form>
                    </Form>
                </div>

                <div className="p-6 border-t bg-slate-50/50 shrink-0 flex items-center justify-end gap-3">
                    <Button
                        variant="outline"
                        onClick={onClose}
                        className="rounded-xl font-bold text-xs h-10 px-6 border-slate-200 text-slate-600 hover:bg-slate-100 transition-all"
                    >
                        Batal
                    </Button>
                    <Button
                        onClick={form.handleSubmit(onSubmit)}
                        disabled={isPending}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-8 shadow-md shadow-indigo-100 transition-all"
                    >
                        {isPending ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Menyimpan...
                            </>
                        ) : (
                            <>
                                <Save className="mr-2 h-4 w-4" />
                                {isEdit ? "Simpan Perubahan" : "Simpan Jadwal"}
                            </>
                        )}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}

