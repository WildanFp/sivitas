"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { valibotResolver } from "@hookform/resolvers/valibot";
import * as v from "valibot";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useUpdateNilaiPl } from "@/features/blok/hooks/usePraktekLapangan";
import { PraktekLapangan, PraktekLapanganMember } from "@/features/blok/types/praktekLapangan";
import { toast } from "sonner";
import { Loader2, Save, X, User, FileText, Presentation } from "lucide-react";

const formSchema = v.object({
    nilaiLaporan: v.pipe(
        v.string(),
        v.nonEmpty("Nilai laporan wajib diisi"),
        v.check((val) => !isNaN(Number(val)), "Harus berupa angka"),
    ),
    nilaiPresentasi: v.pipe(
        v.string(),
        v.nonEmpty("Nilai presentasi wajib diisi"),
        v.check((val) => !isNaN(Number(val)), "Harus berupa angka"),
    ),
});

type NilaiFormValues = v.InferOutput<typeof formSchema>;

interface PraktekLapanganNilaiModalProps {
    isOpen: boolean;
    onClose: () => void;
    idBlok: number;
    item: PraktekLapangan;
}

export const PraktekLapanganNilaiModal: React.FC<PraktekLapanganNilaiModalProps> = ({
    isOpen,
    onClose,
    idBlok,
    item
}) => {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl p-0 overflow-hidden border-none shadow-2xl rounded-3xl max-h-[90vh] flex flex-col">
                <DialogHeader className="bg-slate-50/80 px-8 py-6 border-b border-slate-100 shrink-0">
                    <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">
                        Penilaian Praktek Lapangan
                    </DialogTitle>
                    <DialogDescription className="text-sm font-medium text-slate-400">
                        Input nilai laporan dan presentasi untuk anggota kelompok <span className="text-emerald-600 font-bold">{item.namaKelompok}</span>
                    </DialogDescription>
                </DialogHeader>

                <div className="flex-1 overflow-y-auto p-8 space-y-4">
                    {item.anggota.map((mhs) => (
                        <NilaiMahasiswaCard key={mhs.idMahasiswa} mhs={mhs} />
                    ))}
                </div>
            </DialogContent>
        </Dialog>
    );
};

const NilaiMahasiswaCard = ({ mhs }: { mhs: PraktekLapanganMember }) => {
    const [isEditing, setIsEditing] = useState(false);

    const form = useForm<NilaiFormValues>({
        resolver: valibotResolver(formSchema),
        defaultValues: {
            nilaiLaporan: String(mhs.nilaiLaporan ?? ""),
            nilaiPresentasi: String(mhs.nilaiPresentasi ?? ""),
        },
    });

    const { mutate: updateNilai, isPending } = useUpdateNilaiPl();

    const onSubmit = (values: NilaiFormValues) => {
        updateNilai({
            id: mhs.idPrakteklapanganmahasiswa,
            payload: {
                nilaiLaporan: Number(values.nilaiLaporan),
                nilaiPresentasi: Number(values.nilaiPresentasi),
            }
        }, {
            onSuccess: () => {
                toast.success(`Nilai ${mhs.namaMahasiswa} berhasil disimpan`);
                setIsEditing(false);
            },
            onError: (err: any) => toast.error(err.message || "Gagal menyimpan nilai")
        });
    };

    if (!isEditing) {
        return (
            <div className="group bg-white rounded-2xl border border-slate-100 p-5 hover:border-emerald-100 hover:shadow-md hover:shadow-emerald-50/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-slate-50 bg-slate-100 shrink-0">
                        {mhs.foto ? <img src={mhs.foto} alt="" className="w-full h-full object-cover" /> : <User className="w-full h-full p-2 text-slate-300" />}
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-800 leading-tight">{mhs.namaMahasiswa}</h4>
                        <p className="text-xs font-bold text-slate-400 mt-0.5 tracking-wide uppercase">{mhs.noIndukmahasiswa}</p>
                    </div>
                </div>

                <div className="flex items-center gap-10">
                    <div className="flex flex-col items-center">
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Nilai Laporan</span>
                        <div className="flex items-center gap-2 font-black text-slate-700">
                            {mhs.nilaiLaporan !== null ? (
                                <span className={`text-lg ${Number(mhs.nilaiLaporan) >= 70 ? 'text-emerald-600' : 'text-amber-500'}`}>{mhs.nilaiLaporan}</span>
                            ) : (
                                <span className="text-slate-300">-</span>
                            )}
                        </div>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Nilai Presentasi</span>
                        <div className="flex items-center gap-2 font-black text-slate-700">
                            {mhs.nilaiPresentasi !== null ? (
                                <span className={`text-lg ${Number(mhs.nilaiPresentasi) >= 70 ? 'text-emerald-600' : 'text-amber-500'}`}>{mhs.nilaiPresentasi}</span>
                            ) : (
                                <span className="text-slate-300">-</span>
                            )}
                        </div>
                    </div>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsEditing(true)}
                        className="h-10 px-4 rounded-xl border-slate-200 text-emerald-600 font-bold hover:bg-slate-50 ml-4 transition-all"
                    >
                        Edit Nilai
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-slate-50/50 rounded-2xl border-2 border-emerald-100 p-6 animate-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-50">
                        <User size={20} />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-800">Input Nilai: {mhs.namaMahasiswa}</h4>
                        <p className="text-xs font-medium text-slate-400">{mhs.noIndukmahasiswa}</p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setIsEditing(false)} className="rounded-full text-slate-400">
                    <X size={20} />
                </Button>
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-end gap-6">
                    <FormField control={form.control} name="nilaiLaporan" render={({ field }) => (
                        <FormItem className="flex-1">
                            <FormLabel className="text-[11px] font-black uppercase text-slate-400 flex items-center gap-2">
                                <FileText size={14} className="text-slate-300" />
                                Nilai Laporan
                            </FormLabel>
                            <FormControl>
                                <Input type="number" placeholder="0-100" {...field} className="h-12 rounded-xl text-lg font-bold border-slate-200" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="nilaiPresentasi" render={({ field }) => (
                        <FormItem className="flex-1">
                            <FormLabel className="text-[11px] font-black uppercase text-slate-400 flex items-center gap-2">
                                <Presentation size={14} className="text-slate-300" />
                                Nilai Presentasi
                            </FormLabel>
                            <FormControl>
                                <Input type="number" placeholder="0-100" {...field} className="h-12 rounded-xl text-lg font-bold border-slate-200" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <div className="flex gap-2 mb-0.5">
                        <Button type="button" variant="ghost" onClick={() => setIsEditing(false)} className="h-12 px-6 rounded-xl font-bold text-slate-500">Batal</Button>
                        <Button type="submit" disabled={isPending} className="h-12 px-8 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all flex items-center gap-2 shadow-lg shadow-emerald-100">
                            {isPending ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                            Simpan Nilai
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    );
};
