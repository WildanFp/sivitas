"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Search, Download, UserPlus, Loader2, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { PblStudent, KehadiranType } from "../../types/mahasiswaBlok";
import { usePblGroupSummary, useDeleteMahasiswaBlok } from "../../hooks/useMahasiswaBlok";
import { mahasiswaBlokService } from "../../services/mahasiswaBlokService";
import { MahasiswaModal } from "./MahasiswaModal";
import { ConfirmDeleteModal, EmptyState } from "./MahasiswaUI";

export function TabPbl({ idBlok, totalPbl }: { idBlok: number; totalPbl: number }) {
    const [keyword, setKeyword] = useState("");
    const [activeGroup, setActiveGroup] = useState<number | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [editData, setEditData] = useState<PblStudent | null>(null);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [exportType, setExportType] = useState<KehadiranType>("pbl");
    const [exporting, setExporting] = useState(false);

    const { data, isLoading, refetch } = usePblGroupSummary(idBlok, keyword || undefined);
    const deleteMutation = useDeleteMahasiswaBlok(idBlok);

    const summary = data?.data;
    const groups = summary?.groups ?? [];

    const totalStudents = groups.reduce((acc, g) => acc + (g.students?.length ?? g.studentCount ?? 0), 0);
    const totalGroups = groups.length;

    const activeGroupData = activeGroup !== null
        ? groups.find(g => g.kelompokpbl === activeGroup)
        : groups[0];

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            await deleteMutation.mutateAsync(deleteId);
            toast.success("Mahasiswa berhasil dihapus");
            setDeleteId(null);
        } catch {
            toast.error("Gagal menghapus mahasiswa");
        }
    };

    const handleExport = async () => {
        setExporting(true);
        try {
            const res = await mahasiswaBlokService.getKehadiranBlok(idBlok, exportType);
            const items = res.data || [];
            if (items.length === 0) { toast.info("Tidak ada data kehadiran"); return; }

            const rows: string[] = ["Tanggal,Jam Mulai,Jam Selesai,Topik,Ruangan,Dosen,NIM,Nama,Status"];
            items.forEach(jadwal => {
                if (jadwal.presence.length === 0) {
                    rows.push(`${jadwal.tanggal},${jadwal.jamMulai},${jadwal.jamSelesai},"${jadwal.topic ?? ""}","${jadwal.roomName ?? ""}","${jadwal.lecture ?? ""}",,,`);
                } else {
                    jadwal.presence.forEach(p => {
                        rows.push(`${jadwal.tanggal},${jadwal.jamMulai},${jadwal.jamSelesai},"${jadwal.topic ?? ""}","${jadwal.roomName ?? ""}","${jadwal.lecture ?? ""}","${p.studentNim}","${p.studentName}",${p.attendence === 1 ? "Hadir" : "Tidak Hadir"}`);
                    });
                }
            });

            const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `kehadiran-blok-${exportType}-${idBlok}.csv`;
            a.click();
            URL.revokeObjectURL(url);
            toast.success("Export berhasil");
        } catch {
            toast.error("Gagal mengekspor data kehadiran");
        } finally { setExporting(false); }
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                <div className="relative w-full sm:w-72">
                    <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        placeholder="Cari mahasiswa..."
                        className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 transition-all"
                    />
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <Button
                        variant="outline"
                        size="sm"
                        className="rounded-xl font-bold border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-100"
                        onClick={handleExport}
                        disabled={exporting}
                    >
                        {exporting ? <Loader2 size={14} className="animate-spin mr-1.5" /> : <Download size={14} className="mr-1.5" />}
                        Export Kehadiran
                    </Button>
                    <Button
                        size="sm"
                        className="rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white"
                        onClick={() => { setEditData(null); setModalOpen(true); }}
                    >
                        <UserPlus size={14} className="mr-1.5" />
                        Tambah Mahasiswa
                    </Button>
                </div>
            </div>

            {summary && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div className="bg-indigo-50 rounded-2xl p-4">
                        <div className="text-2xl font-black text-indigo-700">{totalStudents}</div>
                        <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mt-0.5">Total Mahasiswa</div>
                    </div>
                    <div className="bg-emerald-50 rounded-2xl p-4">
                        <div className="text-2xl font-black text-emerald-700">{totalGroups}</div>
                        <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mt-0.5">Total Kelompok</div>
                    </div>
                    <div className="bg-amber-50 rounded-2xl p-4 col-span-2 sm:col-span-1">
                        <div className="text-2xl font-black text-amber-700">
                            {totalGroups > 0 ? Math.round(totalStudents / totalGroups) : 0}
                        </div>
                        <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mt-0.5">Rata-rata / Kelompok</div>
                    </div>
                </div>
            )}

            {isLoading ? (
                <div className="flex items-center justify-center py-16">
                    <Loader2 className="animate-spin text-indigo-400" size={28} />
                </div>
            ) : groups.length === 0 ? (
                <EmptyState label="mahasiswa" />
            ) : (
                <div className="flex gap-4 min-h-[400px]">
                    <div className="w-44 shrink-0 space-y-1">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 mb-2">Kelompok PBL</div>
                        {groups.map((g) => (
                            <button
                                key={g.kelompokpbl}
                                onClick={() => setActiveGroup(g.kelompokpbl)}
                                className={cn(
                                    "w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold transition-all",
                                    (activeGroup === g.kelompokpbl || (activeGroup === null && g === groups[0]))
                                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-100"
                                        : "text-slate-600 hover:bg-slate-100"
                                )}
                            >
                                <span>Kelompok {g.kelompokpbl}</span>
                                <Badge className={cn(
                                    "text-[10px] font-black px-1.5 py-0 h-5",
                                    (activeGroup === g.kelompokpbl || (activeGroup === null && g === groups[0]))
                                        ? "bg-white/20 text-white"
                                        : "bg-slate-100 text-slate-500"
                                )}>
                                    {g.students.length}
                                </Badge>
                            </button>
                        ))}
                    </div>

                    <div className="flex-1 bg-slate-50/50 rounded-2xl border border-slate-100 overflow-hidden">
                        {activeGroupData ? (
                            <>
                                <div className="px-5 py-3 border-b border-slate-100 bg-white flex items-center justify-between">
                                    <span className="font-black text-slate-700 text-sm">
                                        Kelompok {activeGroupData.kelompokpbl}
                                        <span className="ml-2 text-slate-400 font-medium">({activeGroupData.students.length} mahasiswa)</span>
                                    </span>
                                </div>
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-slate-100">
                                            <th className="text-left px-5 py-3 text-[10px] font-black text-slate-400 uppercase tracking-wider">No</th>
                                            <th className="text-left px-5 py-3 text-[10px] font-black text-slate-400 uppercase tracking-wider">NIM</th>
                                            <th className="text-left px-5 py-3 text-[10px] font-black text-slate-400 uppercase tracking-wider">Nama Mahasiswa</th>
                                            <th className="text-left px-5 py-3 text-[10px] font-black text-slate-400 uppercase tracking-wider">Semester</th>
                                            <th className="px-5 py-3"></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {activeGroupData.students.map((s, idx) => {
                                            const blokMhsId = s.id ?? (s as any).idBlokMahasiswa ?? (s as any).id_blok_mahasiswa;
                                            const nim = s.nim ?? (s as any).noIndukmahasiswa ?? (s as any).no_indukmahasiswa ?? "-";
                                            const nama = s.nama ?? (s as any).namaMahasiswa ?? (s as any).nama_mahasiswa ?? "-";
                                            return (
                                                <tr key={blokMhsId ?? idx} className="border-b border-slate-50 hover:bg-white transition-colors group">
                                                    <td className="px-5 py-3 text-slate-400 font-medium">{idx + 1}</td>
                                                    <td className="px-5 py-3 font-mono text-xs text-slate-500">{nim}</td>
                                                    <td className="px-5 py-3 font-bold text-slate-800">{nama}</td>
                                                    <td className="px-5 py-3">
                                                        {s.semester ? (
                                                            <Badge variant="outline" className="text-xs font-bold border-slate-200 text-slate-500">Sem {s.semester}</Badge>
                                                        ) : <span className="text-slate-300">-</span>}
                                                    </td>
                                                    <td className="px-5 py-3">
                                                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity justify-end">
                                                            <button
                                                                onClick={() => { setEditData(s); setModalOpen(true); }}
                                                                className="w-7 h-7 rounded-lg hover:bg-indigo-50 flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-colors"
                                                            >
                                                                <Pencil size={13} />
                                                            </button>
                                                            <button
                                                                onClick={() => setDeleteId(blokMhsId)}
                                                                className="w-7 h-7 rounded-lg hover:bg-red-50 flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors"
                                                            >
                                                                <Trash2 size={13} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </>
                        ) : (
                            <EmptyState label="mahasiswa" />
                        )}
                    </div>
                </div>
            )}

            <MahasiswaModal
                open={modalOpen}
                onClose={() => { setModalOpen(false); setEditData(null); }}
                idBlok={idBlok}
                totalPbl={totalPbl}
                editData={editData}
                onSuccess={() => refetch()}
            />
            <ConfirmDeleteModal
                open={!!deleteId}
                onClose={() => setDeleteId(null)}
                onConfirm={handleDelete}
                loading={deleteMutation.isPending}
            />
        </div>
    );
}
