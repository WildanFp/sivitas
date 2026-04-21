import { Praktikum } from "@/features/blok/types/praktikum";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { Eye, Edit3, Calculator, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

interface PraktikumColumnsProps {
    data: Praktikum[];
    isLoading: boolean;
    onOpenPrePost: (row: Praktikum) => void;
    onOpenLaporan: (row: Praktikum) => void;
    onOpenScore: (row: Praktikum) => void;
}

export function PraktikumColumns({
    data, isLoading, onOpenPrePost, onOpenLaporan, onOpenScore
}: PraktikumColumnsProps) {
    if (isLoading) {
        return <div className="p-8 text-center text-slate-500">Loading jadwal praktikum...</div>;
    }

    if (!data || data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                    <FlaskConical className="text-slate-300" size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Belum Ada Praktikum</h3>
                <p className="text-slate-500 text-sm mt-1">Jadwal praktikum akan tampil di sini.</p>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-slate-200 overflow-hidden">
            <Table>
                <TableHeader className="bg-slate-50">
                    <TableRow>
                        <TableHead className="font-bold text-slate-700">Topik Praktikum</TableHead>
                        <TableHead className="font-bold text-slate-700">Jadwal</TableHead>
                        <TableHead className="font-bold text-slate-700">Lokasi / Kelompok</TableHead>
                        <TableHead className="font-bold text-slate-700 text-right pr-6">Aksi Penilaian</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((item) => {
                        const dateParams = item.tanggal ? format(new Date(item.tanggal), "dd MMMM yyyy", { locale: id }) : "-";
                        const time = `${item.jamMulai?.slice(0, 5) || "00:00"} - ${item.jamSelesai?.slice(0, 5) || "00:00"}`;

                        return (
                            <TableRow key={item.idJadwal} className="hover:bg-slate-50/50">
                                <TableCell className="align-top py-4">
                                    <div className="space-y-1">
                                        <span className="font-semibold text-slate-800">{item.topik || "Topik tidak tersedia"}</span>
                                        <p className="text-xs text-slate-500 mt-1">Kode: {item.kodeJadwal}</p>
                                    </div>
                                </TableCell>
                                <TableCell className="align-top py-4">
                                    <div className="flex flex-col gap-1.5 text-sm text-slate-600">
                                        <span className="font-medium">{dateParams}</span>
                                        <Badge variant="outline" className="w-fit text-xs px-2 bg-slate-50">{time} WIB</Badge>
                                    </div>
                                </TableCell>
                                <TableCell className="align-top py-4">
                                    <div className="flex flex-col gap-1.5 text-sm text-slate-600">
                                        <span className="flex items-center gap-1"><span className="text-slate-400">Loc:</span> {item.lokasi || "-"}</span>
                                        <span className="flex items-center gap-1"><span className="text-slate-400">Grp:</span> {item.kelompokPbl || "-"}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="align-top py-4">
                                    <div className="flex items-center justify-end gap-2 pr-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="h-8 gap-1.5 border-violet-200 text-violet-600 hover:bg-violet-50 hover:text-violet-700 font-medium whitespace-nowrap"
                                            onClick={() => onOpenPrePost(item)}
                                        >
                                            <Edit3 size={14} />
                                            <span>Pre/Post</span>
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="h-8 gap-1.5 border-amber-200 text-amber-600 hover:bg-amber-50 hover:text-amber-700 font-medium whitespace-nowrap"
                                            onClick={() => onOpenLaporan(item)}
                                        >
                                            <Eye size={14} />
                                            <span>Lap/Ujian</span>
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="h-8 gap-1.5 border-indigo-200 text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 font-medium whitespace-nowrap"
                                            onClick={() => onOpenScore(item)}
                                        >
                                            <Calculator size={14} />
                                            <span>Nilai</span>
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
