"use client";

import * as React from "react";
import { FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { TugasMahasiswaStats } from "@/features/perkuliahan/components/TugasMahasiswaStats";
import { TugasMahasiswaFilters, TugasStatusFilter, TugasSortOption } from "@/features/perkuliahan/components/TugasMahasiswaFilters";
import { ModalDetailTugas } from "@/features/perkuliahan/components/ModalDetailTugas";
import { ModalUploadTugas } from "@/features/perkuliahan/components/ModalUploadTugas";
import { useTugasMahasiswa } from "@/features/perkuliahan/hooks/useTugasMahasiswa";
import { useUploadTugas } from "@/features/perkuliahan/hooks/useUploadTugas";
import { useKrsSemesters } from "@/features/study-plan-card/hooks/useStudyPlan";
import type { TugasMahasiswaItem } from "@/features/perkuliahan/types/tugas";
import { toast } from "sonner";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileSearch, Users, Calendar, Clock, CheckCircle2, Award } from "lucide-react";

function formatDate(d?: string): string {
    if (!d) return "-";
    try {
        return new Date(d).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    } catch {
        return d;
    }
}

function getSubmissionStatus(item: TugasMahasiswaItem): {
    label: string;
    bgColor: string;
    textColor: string;
    icon: React.ElementType;
} {
    const hasLaporan = !!item.linkFileLaporan;
    const hasNilai = item.nilai != null;

    if (hasNilai) {
        return {
            label: `${item.nilai}`,
            bgColor: "bg-green-50",
            textColor: "text-green-600",
            icon: Award,
        };
    }
    if (hasLaporan) {
        return {
            label: "Dikumpulkan",
            bgColor: "bg-blue-50",
            textColor: "text-blue-600",
            icon: CheckCircle2,
        };
    }
    return {
        label: "Pending",
        bgColor: "bg-amber-50",
        textColor: "text-amber-600",
        icon: Clock,
    };
}

export default function TugasMahasiswaPage() {
    const [semester, setSemester] = React.useState<number | undefined>(undefined);
    const [keyword, setKeyword] = React.useState("");
    const [statusFilter, setStatusFilter] = React.useState<TugasStatusFilter>("all");
    const [sortBy, setSortBy] = React.useState<TugasSortOption>("deadline");
    const [selectedTugas, setSelectedTugas] = React.useState<TugasMahasiswaItem | null>(null);
    const [modalDetailOpen, setModalDetailOpen] = React.useState(false);
    const [modalUploadOpen, setModalUploadOpen] = React.useState(false);

    const { data: semestersData } = useKrsSemesters();
    const semesters = semestersData?.data ?? [];

    const { data, isLoading } = useTugasMahasiswa({
        semester: semester ?? undefined,
        limit: 100,
        offset: 0,
    });

    const idBloktugas = selectedTugas?.idBloktugas ?? 0;
    const uploadMutation = useUploadTugas(idBloktugas);

    const list = React.useMemo(() => {
        let items = data?.data ?? [];

        // Apply keyword filter
        if (keyword.trim()) {
            const k = keyword.toLowerCase();
            items = items.filter(
                (item) =>
                    (item.topikKuliah ?? "").toLowerCase().includes(k) ||
                    (item.kodeBlok ?? "").toLowerCase().includes(k) ||
                    (item.jenisTugas ?? "").toLowerCase().includes(k)
            );
        }

        // Apply status filter
        if (statusFilter !== "all") {
            items = items.filter((item) => {
                const hasLaporan = !!item.linkFileLaporan;
                const hasNilai = item.nilai != null;

                switch (statusFilter) {
                    case "pending":
                        return !hasLaporan;
                    case "submitted":
                        return hasLaporan && !hasNilai;
                    case "graded":
                        return hasNilai;
                    default:
                        return true;
                }
            });
        }

        // Apply sort
        items = [...items].sort((a, b) => {
            switch (sortBy) {
                case "deadline":
                    if (!a.targetSelesai) return 1;
                    if (!b.targetSelesai) return -1;
                    return new Date(a.targetSelesai).getTime() - new Date(b.targetSelesai).getTime();
                case "deadline-asc":
                    if (!a.targetSelesai) return -1;
                    if (!b.targetSelesai) return 1;
                    return new Date(b.targetSelesai).getTime() - new Date(a.targetSelesai).getTime();
                case "name":
                    return (a.topikKuliah ?? "").localeCompare(b.topikKuliah ?? "");
                case "status":
                    const aStatus = a.nilai != null ? 2 : a.linkFileLaporan ? 1 : 0;
                    const bStatus = b.nilai != null ? 2 : b.linkFileLaporan ? 1 : 0;
                    return aStatus - bStatus;
                default:
                    return 0;
            }
        });

        return items;
    }, [data, keyword, statusFilter, sortBy]);

    const handleAction = (item: TugasMahasiswaItem) => {
        setSelectedTugas(item);
        setModalDetailOpen(true);
    };

    const handleOpenUpload = () => {
        setModalDetailOpen(false);
        setModalUploadOpen(true);
    };

    const handleUpload = async (file: File) => {
        try {
            const res = await uploadMutation.mutateAsync(file);
            if (res.data?.link_file) {
                setSelectedTugas((prev) =>
                    prev ? { ...prev, linkFileLaporan: res.data!.link_file } : null
                );
                setModalUploadOpen(false);
                setModalDetailOpen(true);
                toast.success("Berhasil mengupload laporan");
            } else {
                toast.error(res.message ?? "Gagal mengupload");
            }
        } catch {
            toast.error("Gagal mengupload laporan");
        }
    };

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Tugas & Projek
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <FileText size={12} />
                                Perkuliahan
                            </span>
                        </h1>
                        <p className="text-sm font-medium text-slate-400">
                            Daftar tugas dan projek perkuliahan Anda
                        </p>
                    </div>
                </div>

                {/* Stats Cards */}
                {!isLoading && <TugasMahasiswaStats data={data?.data ?? []} />}

                {/* Filters */}
                <TugasMahasiswaFilters
                    keyword={keyword}
                    onKeywordChange={setKeyword}
                    semester={semester}
                    onSemesterChange={setSemester}
                    semesters={semesters}
                    statusFilter={statusFilter}
                    onStatusFilterChange={setStatusFilter}
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                />

                {/* Table */}
                <div className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-hidden">
                    {isLoading ? (
                        <div className="p-12 flex flex-col items-center justify-center">
                            <div className="w-12 h-12 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4" />
                            <p className="text-sm font-bold text-slate-400">Memuat data tugas...</p>
                        </div>
                    ) : list.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-12">
                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                                <FileText className="text-slate-300" size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900">Tidak Ada Tugas</h3>
                            <p className="text-slate-500 text-sm mt-1 text-center">
                                {keyword.trim() || statusFilter !== "all" || semester
                                    ? "Tidak ada tugas yang sesuai dengan filter yang dipilih."
                                    : "Belum ada tugas atau projek untuk ditampilkan."}
                            </p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader className="bg-slate-50">
                                <TableRow>
                                    <TableHead className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                                        Blok / Topik
                                    </TableHead>
                                    <TableHead className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                                        Jenis Tugas
                                    </TableHead>
                                    <TableHead className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                                        Batas Pengumpulan
                                    </TableHead>
                                    <TableHead className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                                        Anggota
                                    </TableHead>
                                    <TableHead className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                                        Status
                                    </TableHead>
                                    <TableHead className="text-[10px] font-black uppercase tracking-wider text-slate-500 text-center w-24">
                                        Aksi
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {list.map((item) => {
                                    const statusInfo = getSubmissionStatus(item);
                                    const StatusIcon = statusInfo.icon;
                                    const isKelompok = (item.adakelompok ?? 0) === 1;

                                    return (
                                        <TableRow
                                            key={item.idBloktugas ?? item.idKelompok ?? Math.random()}
                                            className="hover:bg-slate-50/50 transition-colors"
                                        >
                                            <TableCell className="py-4">
                                                <div className="space-y-1.5">
                                                    <Badge
                                                        variant="outline"
                                                        className="bg-indigo-50 border-indigo-100 text-indigo-600 font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                                                    >
                                                        {item.kodeBlok ?? "-"}
                                                    </Badge>
                                                    <p className="text-sm font-semibold text-slate-800 line-clamp-2">
                                                        {item.topikKuliah ?? item.deskripsiTugas ?? "-"}
                                                    </p>
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-4">
                                                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                                    {item.jenisTugas ?? "Tugas"}
                                                </span>
                                            </TableCell>
                                            <TableCell className="py-4">
                                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                                    <Calendar size={14} className="text-slate-400 shrink-0" />
                                                    {formatDate(item.targetSelesai)}
                                                    {item.jamTargetSelesai && (
                                                        <span className="text-xs text-slate-400">
                                                            {item.jamTargetSelesai}
                                                        </span>
                                                    )}
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-4">
                                                <div className="flex items-center gap-1.5 text-sm text-slate-600">
                                                    <Users size={14} className="text-slate-400 shrink-0" />
                                                    {isKelompok && item.kelompok ? (
                                                        <span className="font-medium">
                                                            {item.kelompok.length} anggota
                                                        </span>
                                                    ) : (
                                                        <span className="text-slate-400">Individu</span>
                                                    )}
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-4">
                                                <Badge
                                                    className={cn(
                                                        "font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1.5 w-fit",
                                                        statusInfo.bgColor,
                                                        statusInfo.textColor
                                                    )}
                                                >
                                                    <StatusIcon size={12} />
                                                    {statusInfo.label}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="py-4 text-center">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleAction(item)}
                                                    title="Lihat detail"
                                                    className="h-9 w-9 text-indigo-600 hover:bg-indigo-50 rounded-xl"
                                                >
                                                    <FileSearch size={18} />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    )}
                </div>
            </div>

            {/* Modals */}
            <ModalDetailTugas
                open={modalDetailOpen}
                onOpenChange={setModalDetailOpen}
                data={selectedTugas}
                onUpload={handleOpenUpload}
            />

            <ModalUploadTugas
                open={modalUploadOpen}
                onOpenChange={setModalUploadOpen}
                onUpload={handleUpload}
                isLoading={uploadMutation.isPending}
            />
        </div>
    );
}
