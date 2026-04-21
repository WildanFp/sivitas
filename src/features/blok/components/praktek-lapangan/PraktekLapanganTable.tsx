import React from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Users,
    MapPin,
    Calendar,
    FileText,
    Settings,
    UserCheck,
    Pencil,
    Trash2
} from "lucide-react";
import { PraktekLapangan } from "../../types/praktekLapangan";

interface PraktekLapanganTableProps {
    data: PraktekLapangan[];
    isLoading: boolean;
    onEdit: (item: PraktekLapangan) => void;
    onDelete: (item: PraktekLapangan) => void;
    onUpdatePresentasi: (item: PraktekLapangan) => void;
    onUpdateNilai: (item: PraktekLapangan) => void;
}

export function PraktekLapanganTable({
    data,
    isLoading,
    onEdit,
    onDelete,
    onUpdatePresentasi,
    onUpdateNilai
}: PraktekLapanganTableProps) {
    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 rounded-2xl border border-slate-100 border-dashed animate-pulse">
                <Users className="h-10 w-10 text-slate-200 mb-4" />
                <p className="text-sm font-medium text-slate-400">Memuat data praktek lapangan...</p>
            </div>
        );
    }

    if (!data || data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 rounded-2xl border border-slate-100 border-dashed text-center">
                <div className="w-20 h-20 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-6">
                    <Users className="h-10 w-10 text-slate-300" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">Belum Ada Kelompok</h3>
                <p className="text-sm font-medium text-slate-400 max-w-md mx-auto leading-relaxed">
                    Data kelompok praktek lapangan belum tersedia. Silakan buat kelompok baru.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm">
            <Table>
                <TableHeader className="bg-slate-50/50">
                    <TableRow className="hover:bg-transparent border-slate-200">
                        <TableHead className="font-bold text-slate-600 h-14">Kelompok & Pembimbing</TableHead>
                        <TableHead className="font-bold text-slate-600 h-14">Lokasi Penempatan</TableHead>
                        <TableHead className="font-bold text-slate-600 h-14">Anggota</TableHead>
                        <TableHead className="font-bold text-slate-600 h-14">Presentasi</TableHead>
                        <TableHead className="font-bold text-slate-600 h-14 text-right pr-6">Aksi</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((item) => (
                        <TableRow key={item.idPrakteklapangan} className="border-slate-100 hover:bg-slate-50/30 transition-colors">
                            <TableCell className="py-4">
                                <div className="space-y-1.5">
                                    <div className="flex items-center gap-2">
                                        <div className="h-8 w-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                                            <Users size={16} />
                                        </div>
                                        <span className="font-bold text-slate-800">{item.namaKelompok}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-xs text-slate-500 pl-10">
                                        <Badge variant="secondary" className="bg-slate-100 text-slate-600 hover:bg-slate-100 text-[10px] font-bold">
                                            PBL {item.kelompokpbl}
                                        </Badge>
                                        <span className="text-slate-300">•</span>
                                        <span className="font-medium truncate max-w-[150px]">{item.namaDosenpembimbing}</span>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-start gap-2 max-w-[200px]">
                                    <MapPin size={16} className="text-slate-400 mt-0.5 shrink-0" />
                                    <span className="text-sm font-semibold text-slate-700 leading-tight">
                                        {item.lokasiPenempatan}
                                    </span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                    <Users size={16} className="text-slate-400" />
                                    {item.anggota?.length || 0} Mahasiswa
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex flex-col gap-1.5">
                                    <Badge variant="outline" className={item.tipePresentasi === 'kelompok' ? 'bg-blue-50 text-blue-600 border-blue-100 w-fit capitalize' : 'bg-purple-50 text-purple-600 border-purple-100 w-fit capitalize'}>
                                        {item.tipePresentasi}
                                    </Badge>
                                    {item.status === 1 ? (
                                        <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
                                            <Calendar size={12} /> Terjadwal
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                            <Calendar size={12} /> Belum Terjadwal
                                        </div>
                                    )}
                                </div>
                            </TableCell>
                            <TableCell className="pr-6">
                                <div className="flex items-center justify-end gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-9 w-9 p-0 rounded-xl border-slate-200 text-slate-500 hover:bg-white hover:text-indigo-600 hover:border-indigo-100 transition-all"
                                        onClick={() => onEdit(item)}
                                        title="Edit Kelompok"
                                    >
                                        <Pencil size={16} />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-9 gap-2 px-4 rounded-xl border-slate-200 text-slate-600 hover:bg-white hover:text-blue-600 hover:border-blue-100 transition-all font-bold"
                                        onClick={() => onUpdatePresentasi(item)}
                                    >
                                        <Calendar size={16} className="text-slate-400" />
                                        Presentasi
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-9 gap-2 px-4 rounded-xl border-slate-200 text-slate-600 hover:bg-white hover:text-emerald-600 hover:border-emerald-100 transition-all font-bold"
                                        onClick={() => onUpdateNilai(item)}
                                    >
                                        <UserCheck size={16} className="text-slate-400" />
                                        Nilai PL
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-9 w-9 p-0 rounded-xl border-slate-200 text-slate-400 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all"
                                        onClick={() => onDelete(item)}
                                        title="Hapus Kelompok"
                                    >
                                        <Trash2 size={16} />
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
