import { useRef } from "react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import {
    Pencil,
    Trash2,
    Download,
    Users,
    Presentation,
    FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { AkademikBlokTugasProject } from "@/features/blok/types/tugas";

interface TugasTableProps {
    data: AkademikBlokTugasProject[];
    isLoading: boolean;
    onEdit: (tugas: AkademikBlokTugasProject) => void;
    onDelete: (tugas: AkademikBlokTugasProject) => void;
}

export function TugasTable({ data, isLoading, onEdit, onDelete }: TugasTableProps) {
    if (isLoading) {
        return <div className="p-8 text-center text-slate-500">Loading data tugas...</div>;
    }

    if (data.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                    <FileText className="text-slate-300" size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Belum Ada Tugas</h3>
                <p className="text-slate-500 text-sm mt-1">Silakan tambahkan tugas baru untuk blok ini.</p>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-slate-200 overflow-hidden">
            <Table>
                <TableHeader className="bg-slate-50">
                    <TableRow>
                        <TableHead className="font-bold text-slate-700">Topik & Deskripsi</TableHead>
                        <TableHead className="font-bold text-slate-700">Jenis / Kategori</TableHead>
                        <TableHead className="font-bold text-slate-700">Setelan</TableHead>
                        <TableHead className="font-bold text-slate-700">Bobot</TableHead>
                        <TableHead className="font-bold text-slate-700">Deadline</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((item) => (
                        <TableRow key={item.idBloktugas} className="hover:bg-slate-50/50">
                            <TableCell className="align-top py-4">
                                <div className="space-y-1">
                                    <h4 className="font-bold text-slate-900 text-sm line-clamp-1">
                                        {item.topikKuliah || "Topik tidak tersedia"}
                                    </h4>
                                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                                        {item.deskripsiTugas || "-"}
                                    </p>
                                    {item.linkFile && (
                                        <a
                                            href={item.linkFile}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline mt-1"
                                        >
                                            <Download size={12} />
                                            Unduh Lampiran
                                        </a>
                                    )}
                                </div>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <div className="flex flex-col gap-1.5">
                                    <Badge variant="outline" className="w-fit bg-slate-50 border-slate-200 text-slate-600 font-bold">
                                        {item.jenisTugas || "Tugas"}
                                    </Badge>
                                    <span className="text-xs text-slate-500 font-medium px-1">
                                        {Number(item.kategoriTugasproject) === 1 ? "Proyek" : "Tugas"}
                                    </span>
                                </div>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <div className="flex gap-2">
                                    {(String(item.adaKelompok) === "1" || item.adaKelompok === true) && (
                                        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50 text-blue-600" title="Ada Kelompok">
                                            <Users size={16} />
                                        </div>
                                    )}
                                    {(String(item.adaPresentasi) === "1" || item.adaPresentasi === true) && (
                                        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-purple-50 text-purple-600" title="Ada Presentasi">
                                            <Presentation size={16} />
                                        </div>
                                    )}
                                    {!(String(item.adaKelompok) === "1" || item.adaKelompok === true) && !(String(item.adaPresentasi) === "1" || item.adaPresentasi === true) && (
                                        <span className="text-xs text-slate-400">-</span>
                                    )}
                                </div>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <span className="font-bold text-slate-700">{item.bobot}%</span>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-slate-900">
                                        {item.targetSelesai ? format(new Date(item.targetSelesai), "dd MMM yyyy", { locale: id }) : "-"}
                                    </span>
                                    <span className="text-xs text-slate-500">
                                        {item.jamTargetSelesai || "23:59"}
                                    </span>
                                </div>
                            </TableCell>
                            <TableCell className="align-top py-4">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                                            <MoreHorizontal size={16} />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="w-[160px]">
                                        <DropdownMenuItem onClick={() => onEdit(item)} className="font-medium text-slate-700">
                                            <Pencil className="mr-2 h-4 w-4" />
                                            Edit
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => onDelete(item)} className="font-medium text-red-600 focus:text-red-700 focus:bg-red-50">
                                            <Trash2 className="mr-2 h-4 w-4" />
                                            Hapus
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
