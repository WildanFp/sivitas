"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import * as v from "valibot";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription
} from "@/components/ui/dialog";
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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useGlobalDosenList } from "@/hooks/useGlobal";
import { useLokasiList } from "@/hooks/useKatalog";
import { useUpdatePresentasiBlokPl, useUpdatePresentasiIndividuPl } from "@/features/blok/hooks/usePraktekLapangan";
import { PraktekLapangan, PraktekLapanganMember } from "@/features/blok/types/praktekLapangan";
import { toast } from "sonner";
import { Loader2, Calendar, Clock, MapPin, Save, X, User } from "lucide-react";

const formSchema = v.object({
    tanggalPresentasi: v.pipe(v.string(), v.nonEmpty("Tanggal wajib diisi")),
    jamMulai: v.pipe(v.string(), v.nonEmpty("Jam mulai wajib diisi")),
    jamSelesai: v.pipe(v.string(), v.nonEmpty("Jam selesai wajib diisi")),
    idLokasi: v.pipe(v.string(), v.nonEmpty("Lokasi wajib dipilih")),
    idDosenpenilai1: v.pipe(v.string(), v.nonEmpty("Dosen penilai wajib dipilih")),
});

type PresentasiFormValues = v.InferOutput<typeof formSchema>;

interface PraktekLapanganPresentasiModalProps {
    isOpen: boolean;
    onClose: () => void;
    idBlok: number;
    item: PraktekLapangan;
}

export const PraktekLapanganPresentasiModal: React.FC<PraktekLapanganPresentasiModalProps> = ({
    isOpen,
    onClose,
    idBlok,
    item
}) => {
    const isIndividu = item.tipePresentasi === 'individu';

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl p-0 overflow-hidden border-none shadow-2xl rounded-3xl max-h-[90vh] flex flex-col">
                <DialogHeader className="bg-slate-50/80 px-8 py-6 border-b border-slate-100 shrink-0">
                    <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">
                        Jadwal Presentasi {isIndividu ? 'Individu' : 'Kelompok'}
                    </DialogTitle>
                    <DialogDescription className="text-sm font-medium text-slate-400">
                        Atur waktu dan lokasi presentasi untuk <span className="text-indigo-600 font-bold">{item.namaKelompok}</span>
                    </DialogDescription>
                </DialogHeader>

                <div className="flex-1 overflow-y-auto p-8">
                    {!isIndividu ? (
                        <KelompokPresentasiForm item={item} onClose={onClose} />
                    ) : (
                        <IndividuPresentasiList item={item} />
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
};

const KelompokPresentasiForm = ({ item, onClose }: { item: PraktekLapangan, onClose: () => void }) => {
    const form = useForm<PresentasiFormValues>({
        resolver: valibotResolver(formSchema),
        defaultValues: {
            tanggalPresentasi: "",
            jamMulai: "",
            jamSelesai: "",
            idLokasi: "",
            idDosenpenilai1: item.idDosenpembimbing ? String(item.idDosenpembimbing) : "",
        },
    });

    const { data: dosenList } = useGlobalDosenList({ limit: 1000 });
    const { data: lokasiList } = useLokasiList();
    const { mutate: updatePresentasi, isPending } = useUpdatePresentasiBlokPl();

    const onSubmit = (values: PresentasiFormValues) => {
        updatePresentasi({
            id: item.idPrakteklapangan,
            payload: {
                ...values,
                idLokasi: Number(values.idLokasi),
                idDosenpenilai1: Number(values.idDosenpenilai1),
            }
        }, {
            onSuccess: () => {
                toast.success("Jadwal presentasi kelompok berhasil diperbarui");
                onClose();
            },
            onError: (err: any) => toast.error(err.message || "Gagal memperbarui jadwal")
        });
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                        control={form.control}
                        name="tanggalPresentasi"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-xs font-black uppercase tracking-widest text-slate-400">Tanggal</FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        <Input type="date" {...field} className="h-12 pl-10 rounded-xl border-slate-200" />
                                        <Calendar className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="jamMulai"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-xs font-black uppercase tracking-widest text-slate-400">Jam Mulai</FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        <Input type="time" {...field} className="h-12 pl-10 rounded-xl border-slate-200" />
                                        <Clock className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="jamSelesai"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-xs font-black uppercase tracking-widest text-slate-400">Jam Selesai</FormLabel>
                                <FormControl>
                                    <div className="relative">
                                        <Input type="time" {...field} className="h-12 pl-10 rounded-xl border-slate-200" />
                                        <Clock className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        control={form.control}
                        name="idLokasi"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-xs font-black uppercase tracking-widest text-slate-400">Lokasi / Ruangan</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl>
                                        <SelectTrigger className="h-12 rounded-xl border-slate-200">
                                            <SelectValue placeholder="Pilih Lokasi" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent className="rounded-xl border-slate-200">
                                        {lokasiList?.data.map((l: any) => (
                                            <SelectItem key={l.idLokasi} value={String(l.idLokasi)} className="rounded-lg">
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
                        name="idDosenpenilai1"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-xs font-black uppercase tracking-widest text-slate-400">Dosen Penilai</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl>
                                        <SelectTrigger className="h-12 rounded-xl border-slate-200">
                                            <SelectValue placeholder="Pilih Dosen Penilai" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent className="rounded-xl border-slate-200 max-h-[300px]">
                                        {dosenList?.data.map((d: any) => (
                                            <SelectItem key={d.idDosen} value={String(d.idDosen)} className="rounded-lg">
                                                {d.namaDosen}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-50">
                    <Button type="submit" disabled={isPending} className="h-12 px-8 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-all flex items-center gap-2">
                        {isPending ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                        Simpan Jadwal Kelompok
                    </Button>
                </div>
            </form>
        </Form>
    );
};

const IndividuPresentasiList = ({ item }: { item: PraktekLapangan }) => {
    return (
        <div className="space-y-4">
            {item.anggota.map((mhs) => (
                <IndividuPresentasiCard key={mhs.idMahasiswa} mhs={mhs} initialDosen={item.idDosenpembimbing} />
            ))}
        </div>
    );
};

const IndividuPresentasiCard = ({ mhs, initialDosen }: { mhs: PraktekLapanganMember, initialDosen: number }) => {
    const [isEditing, setIsEditing] = React.useState(false);

    const form = useForm<PresentasiFormValues>({
        resolver: valibotResolver(formSchema),
        defaultValues: {
            tanggalPresentasi: mhs.tanggalPresentasi || "",
            jamMulai: mhs.jamMulai || "",
            jamSelesai: mhs.jamSelesai || "",
            idLokasi: mhs.idLokasi ? String(mhs.idLokasi) : "",
            idDosenpenilai1: mhs.idDosenpenilai ? String(mhs.idDosenpenilai) : (initialDosen ? String(initialDosen) : ""),
        },
    });

    const { data: dosenList } = useGlobalDosenList({ limit: 1000 });
    const { data: lokasiList } = useLokasiList();
    const { mutate: updatePresentasi, isPending } = useUpdatePresentasiIndividuPl();

    const onSubmit = (values: PresentasiFormValues) => {
        if (!mhs.idPlpresentasi) return;
        updatePresentasi({
            id: mhs.idPlpresentasi,
            payload: {
                ...values,
                idLokasi: Number(values.idLokasi),
                idDosenpenilai1: Number(values.idDosenpenilai1),
            }
        }, {
            onSuccess: () => {
                toast.success(`Jadwal presentasi ${mhs.namaMahasiswa} diperbarui`);
                setIsEditing(false);
            },
            onError: (err: any) => toast.error(err.message || "Gagal memperbarui jadwal")
        });
    };

    if (!isEditing) {
        return (
            <div className="group bg-white rounded-2xl border border-slate-100 p-5 hover:border-indigo-100 hover:shadow-md hover:shadow-indigo-50/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-slate-50 bg-slate-100 shrink-0">
                        {mhs.foto ? <img src={mhs.foto} alt="" className="w-full h-full object-cover" /> : <User className="w-full h-full p-2 text-slate-300" />}
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-800 leading-tight">{mhs.namaMahasiswa}</h4>
                        <p className="text-xs font-bold text-slate-400 mt-0.5 tracking-wide uppercase">{mhs.noIndukmahasiswa}</p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                    {mhs.tanggalPresentasi ? (
                        <div className="flex flex-wrap items-center gap-6 text-sm">
                            <div className="flex items-center gap-2 text-slate-500">
                                <Calendar size={16} className="text-indigo-400" />
                                <span className="font-bold text-slate-700">{mhs.tanggalPresentasi}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-500">
                                <Clock size={16} className="text-indigo-400" />
                                <span className="font-bold text-slate-700">{mhs.jamMulai} - {mhs.jamSelesai}</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-500">
                                <MapPin size={16} className="text-indigo-400" />
                                <span className="font-bold text-slate-700 truncate max-w-[120px]">{mhs.namaLokasi || "No Loc"}</span>
                            </div>
                        </div>
                    ) : (
                        <span className="text-sm font-bold text-slate-300 italic">Belum dijadwalkan</span>
                    )}

                    <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} className="h-10 px-4 rounded-xl border-slate-200 text-indigo-600 font-bold hover:bg-slate-50">
                        Atur Jadwal
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-slate-50/50 rounded-2xl border-2 border-indigo-100 p-6 animate-in slide-in-from-top-2 duration-300">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <h4 className="font-bold text-slate-800">Atur Jadwal: {mhs.namaMahasiswa}</h4>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)} className="rounded-full text-slate-400">
                    <X size={20} />
                </Button>
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <FormField control={form.control} name="tanggalPresentasi" render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-[10px] font-black uppercase text-slate-400">Tanggal</FormLabel>
                                <FormControl><Input type="date" {...field} className="h-10 rounded-lg" /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="jamMulai" render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-[10px] font-black uppercase text-slate-400">Jam Mulai</FormLabel>
                                <FormControl><Input type="time" {...field} className="h-10 rounded-lg" /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="jamSelesai" render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-[10px] font-black uppercase text-slate-400">Jam Selesai</FormLabel>
                                <FormControl><Input type="time" {...field} className="h-10 rounded-lg" /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField control={form.control} name="idLokasi" render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-[10px] font-black uppercase text-slate-400">Lokasi</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl>
                                        <SelectTrigger className="h-10 rounded-lg">
                                            <SelectValue placeholder="Pilih Lokasi" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent className="rounded-xl">{lokasiList?.data.map((l: any) => (<SelectItem key={l.idLokasi} value={String(l.idLokasi)}>{l.namaLokasi}</SelectItem>))}</SelectContent>
                                </Select>
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="idDosenpenilai1" render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-[10px] font-black uppercase text-slate-400">Dosen Penilai</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl>
                                        <SelectTrigger className="h-10 rounded-lg">
                                            <SelectValue placeholder="Pilih Dosen Penilai" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent className="rounded-xl max-h-[200px]">{dosenList?.data.map((d: any) => (<SelectItem key={d.idDosen} value={String(d.idDosen)}>{d.namaDosen}</SelectItem>))}</SelectContent>
                                </Select>
                            </FormItem>
                        )} />
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button type="button" variant="ghost" onClick={() => setIsEditing(false)} className="font-bold text-slate-500">Batal</Button>
                        <Button type="submit" disabled={isPending} className="bg-indigo-600 text-white font-bold rounded-lg px-6 flex items-center gap-2">
                            {isPending ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                            Simpan Jadwal
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    );
};
