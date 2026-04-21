import { UjianBlokItem } from "@/features/blok/types/ujian";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { Eye, GraduationCap, Calendar, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

interface UjianTableProps {
    data: UjianBlokItem[];
    isLoading: boolean;
    onViewDetail: (row: UjianBlokItem) => void;
}

export function UjianTable({
    data, isLoading, onViewDetail
}: UjianTableProps) {
    if (isLoading) {
        return <div className="p-8 text-center text-slate-500">Loading jadwal ujian...</div>;
    }

    if (!data || data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                    <GraduationCap className="text-slate-300" size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Belum Ada Jadwal Ujian</h3>
                <p className="text-slate-500 text-sm mt-1">Jadwal ujian dari CBT akan tampil di sini.</p>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-slate-200 overflow-hidden bg-white shadow-sm">
            <Table>
                <TableHeader className="bg-slate-50">
                    <TableRow>
                        <TableHead className="font-bold text-slate-700">Jenis & Nama Paket</TableHead>
                        <TableHead className="font-bold text-slate-700">Jadwal Ujian</TableHead>
                        <TableHead className="font-bold text-slate-700">Keterangan</TableHead>
                        <TableHead className="font-bold text-slate-700 text-right pr-6">Aksi</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((item) => {
                        const dateFormatted = item.tanggalUjian ? format(new Date(item.tanggalUjian), "dd MMMM yyyy", { locale: id }) : "-";
                        const timeRange = `${item.jamMulai || "00:00"} - ${item.jamSelesai || "00:00"}`;

                        return (
                            <TableRow key={item.id} className="hover:bg-slate-50/50 transition-colors">
                                <TableCell className="align-top py-4">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <Badge className="bg-indigo-100 text-indigo-700 border-none hover:bg-indigo-100">{item.jenisUjian}</Badge>
                                            <span className="font-semibold text-slate-800">{item.chapterName}</span>
                                        </div>
                                        <p className="text-xs text-slate-500">{item.subjectName}</p>
                                    </div>
                                </TableCell>
                                <TableCell className="align-top py-4">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <Calendar className="text-slate-400" size={14} />
                                            <span className="font-medium text-slate-700">{dateFormatted}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                            <Clock className="text-slate-400" size={14} />
                                            <span>{timeRange} WIB</span>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="align-top py-4">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-xs text-slate-600">
                                            <MapPin className="text-slate-400" size={14} />
                                            <span>{item.lokasi || "-"}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {item.remedial && (
                                                <Badge variant="outline" className="border-amber-200 bg-amber-50 text-amber-700 text-[10px] px-1.5 py-0">Remedial</Badge>
                                            )}
                                            <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${item.status === 'Aktif' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-slate-50 text-slate-600'}`}>{item.status}</Badge>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="align-top py-4">
                                    <div className="flex items-center justify-end pr-2">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-8 gap-1.5 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 font-medium"
                                            onClick={() => onViewDetail(item)}
                                        >
                                            <Eye size={14} />
                                            <span>Detail</span>
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
}
