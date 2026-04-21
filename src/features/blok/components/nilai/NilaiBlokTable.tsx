import { NilaiBlok } from "@/features/blok/types/nilaiBlok";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Calculator } from "lucide-react";

interface NilaiBlokTableProps {
    data: NilaiBlok[];
    isLoading: boolean;
}

export function NilaiBlokTable({ data, isLoading }: NilaiBlokTableProps) {
    if (isLoading) {
        return <div className="p-8 text-center text-slate-500">Memuat data nilai...</div>;
    }

    if (!data || data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                    <Calculator className="text-slate-300" size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Belum Ada Data Nilai</h3>
                <p className="text-slate-500 text-sm mt-1 text-center max-w-sm">
                    Silakan klik tombol "Hitung Nilai" untuk mengkalkulasi nilai seluruh mahasiswa.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
                <Table>
                    <TableHeader className="bg-slate-50">
                        <TableRow>
                            <TableHead className="font-bold text-slate-700 min-w-[200px]">Mahasiswa</TableHead>
                            <TableHead className="font-bold text-slate-700 text-center">Kehadiran</TableHead>
                            <TableHead className="font-bold text-slate-700 text-center">Ujian</TableHead>
                            <TableHead className="font-bold text-slate-700 text-center">Praktikum</TableHead>
                            <TableHead className="font-bold text-slate-700 text-center">Tugas</TableHead>
                            <TableHead className="font-bold text-slate-700 text-center">PL</TableHead>
                            <TableHead className="font-bold text-slate-700 text-center">Total</TableHead>
                            <TableHead className="font-bold text-slate-700 text-center">Grade</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((item) => (
                            <TableRow key={item.idBlokNilai} className="hover:bg-slate-50/50 transition-colors">
                                <TableCell className="py-4">
                                    <div className="flex flex-col">
                                        <span className="font-bold text-slate-800 text-sm">{item.namaMahasiswa}</span>
                                        <span className="text-[10px] font-medium text-slate-400 tracking-wider">NIM: {item.noIndukmahasiswa}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-center">
                                    <span className="text-sm font-semibold text-slate-600">{item.nilaiKehadiran?.toFixed(2) || "0.00"}</span>
                                </TableCell>
                                <TableCell className="text-center">
                                    <span className="text-sm font-semibold text-slate-600">{item.nilaiUjian?.toFixed(2) || "0.00"}</span>
                                </TableCell>
                                <TableCell className="text-center">
                                    <span className="text-sm font-semibold text-slate-600">{item.nilaiPraktikum?.toFixed(2) || "0.00"}</span>
                                </TableCell>
                                <TableCell className="text-center">
                                    <span className="text-sm font-semibold text-slate-600">{item.nilaiTugas?.toFixed(2) || "0.00"}</span>
                                </TableCell>
                                <TableCell className="text-center">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-slate-400">Lap: {item.nilaiLaporanPl?.toFixed(1)}</span>
                                        <span className="text-[10px] text-slate-400">Pre: {item.nilaiPresentasiPl?.toFixed(1)}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-center">
                                    <span className="text-base font-black text-indigo-600">{item.nilaiAkhir?.toFixed(2) || "0.00"}</span>
                                </TableCell>
                                <TableCell className="text-center">
                                    <Badge className={`${getGradeColor(item.ratingNilaiAkhir)} text-white font-bold px-3`}>
                                        {item.ratingNilaiAkhir || "-"}
                                    </Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}

function getGradeColor(grade: string) {
    switch (grade) {
        case 'A': return 'bg-emerald-500 hover:bg-emerald-600';
        case 'AB': return 'bg-teal-500 hover:bg-teal-600';
        case 'B': return 'bg-blue-500 hover:bg-blue-600';
        case 'BC': return 'bg-cyan-500 hover:bg-cyan-600';
        case 'C': return 'bg-amber-500 hover:bg-amber-600';
        case 'CD': return 'bg-orange-500 hover:bg-orange-600';
        case 'D': return 'bg-red-400 hover:bg-red-500';
        case 'E': return 'bg-rose-600 hover:bg-rose-700';
        default: return 'bg-slate-400';
    }
}
