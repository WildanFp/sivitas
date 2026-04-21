"use client";

import { useState } from "react";
import {
    Calendar,
    Clock,
    MapPin,
    User,
    QrCode,
    FileText,
    Users,
    MoreVertical,
    Play,
    Square,
    Download,
    Plus,
    X,
    FileUp,
    Trash2,
    CheckCircle2,
    AlertCircle,
    Info,
    Pencil,
    Loader2
} from "lucide-react";


import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { cn } from "@/lib/utils";
import {
    useManualOpen,
    useManualClose,
    useMateriList,
    useAddMateri,
    useDeleteMateri,
    useKehadiranList,
    useUpdatePresensiStatus,
    useDeleteJadwal
} from "../../hooks/useBlok";
import { JadwalBlok, JadwalMateri, KehadiranMahasiswa } from "../../types";
import { toast } from "sonner";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription
} from "@/components/ui/dialog";
import { EmptyState, ConfirmDeleteModal } from "../peserta/MahasiswaUI";
import { JadwalModal } from "./JadwalModal";

interface TabJadwalProps {
    idBlok: number;
    jadwal: JadwalBlok[];
}

export function TabJadwal({ idBlok, jadwal }: TabJadwalProps) {
    const [selectedJadwal, setSelectedJadwal] = useState<JadwalBlok | null>(null);
    const [materiModalOpen, setMateriModalOpen] = useState(false);
    const [presensiModalOpen, setPresensiModalOpen] = useState(false);
    const [qrModalOpen, setQrModalOpen] = useState(false);
    const [jadwalModalOpen, setJadwalModalOpen] = useState(false);
    const [editData, setEditData] = useState<JadwalBlok | null>(null);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);

    const openMutation = useManualOpen();
    const closeMutation = useManualClose();
    const deleteMutation = useDeleteJadwal(idBlok);

    const handleOpenClass = async (id: number) => {
        try {
            const res = await openMutation.mutateAsync(id);
            toast.success("Kelas berhasil dibuka");
            const j = jadwal.find(item => item.idJadwal === id);
            if (j) {
                setSelectedJadwal({ ...j, status: 2, uniqueCode: res.data?.uniqueCode });
                setQrModalOpen(true);
            }

        } catch (error) {
            toast.error("Gagal membuka kelas");
        }
    };

    const handleCloseClass = async (id: number) => {
        try {
            await closeMutation.mutateAsync(id);
            toast.success("Kelas berhasil ditutup");
        } catch (error) {
            toast.error("Gagal menutup kelas");
        }
    };

    const handleDeleteJadwal = async () => {
        if (!selectedJadwal) return;
        try {
            await deleteMutation.mutateAsync(selectedJadwal.idJadwal);
            toast.success("Jadwal berhasil dihapus");
            setDeleteModalOpen(false);
        } catch (error) {
            toast.error("Gagal menghapus jadwal");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-slate-800 flex items-center gap-2">
                    <Calendar className="text-indigo-500" size={20} />
                    Jadwal Pertemuan
                </h3>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="rounded-xl font-bold border-slate-200 text-slate-600">
                        <Download size={14} className="mr-2" />
                        Export
                    </Button>
                    <Button
                        size="sm"
                        onClick={() => { setEditData(null); setJadwalModalOpen(true); }}
                        className="rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-100"
                    >
                        <Plus size={14} className="mr-2" />
                        Tambah Jadwal
                    </Button>
                </div>
            </div>

            <div className="grid gap-4">
                {jadwal.length === 0 ? (
                    <EmptyState label="jadwal" />
                ) : (
                    jadwal.map((item) => (
                        <JadwalCard
                            key={item.idJadwal}
                            item={item}
                            onOpen={() => handleOpenClass(item.idJadwal)}
                            onClose={() => handleCloseClass(item.idJadwal)}
                            onEdit={() => { setEditData(item); setJadwalModalOpen(true); }}
                            onDelete={() => { setSelectedJadwal(item); setDeleteModalOpen(true); }}
                            onShowQr={() => { setSelectedJadwal(item); setQrModalOpen(true); }}
                            onShowMateri={() => { setSelectedJadwal(item); setMateriModalOpen(true); }}
                            onShowPresensi={() => { setSelectedJadwal(item); setPresensiModalOpen(true); }}
                        />
                    ))
                )}
            </div>

            {/* Modals */}
            <JadwalModal
                isOpen={jadwalModalOpen}
                onClose={() => setJadwalModalOpen(false)}
                idBlok={idBlok}
                editData={editData}
            />

            <ConfirmDeleteModal
                open={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDeleteJadwal}
                loading={deleteMutation.isPending}
            />

            {selectedJadwal && (
                <>
                    <QRModal
                        open={qrModalOpen}
                        onClose={() => setQrModalOpen(false)}
                        jadwal={selectedJadwal}
                    />
                    <MateriModal
                        open={materiModalOpen}
                        onClose={() => setMateriModalOpen(false)}
                        jadwal={selectedJadwal}
                    />
                    <PresensiModal
                        open={presensiModalOpen}
                        onClose={() => setPresensiModalOpen(false)}
                        jadwal={selectedJadwal}
                    />
                </>
            )}
        </div>
    );
}

function JadwalCard({ item, onOpen, onClose, onEdit, onDelete, onShowQr, onShowMateri, onShowPresensi }: {
    item: JadwalBlok;
    onOpen: () => void;
    onClose: () => void;
    onEdit: () => void;
    onDelete: () => void;
    onShowQr: () => void;
    onShowMateri: () => void;
    onShowPresensi: () => void;
}) {

    const statusConfig = {
        1: { label: "Belum Dimulai", color: "bg-slate-100 text-slate-500 border-slate-200" },
        2: { label: "Sedang Berlangsung", color: "bg-indigo-50 text-indigo-600 border-indigo-100" },
        3: { label: "Selesai", color: "bg-emerald-50 text-emerald-600 border-emerald-100" },
    };

    const config = statusConfig[item.status as keyof typeof statusConfig] || statusConfig[1];

    return (
        <div className="bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group">
            <div className="flex flex-col md:flex-row gap-6">
                {/* Date & Time Side */}
                <div className="flex flex-row md:flex-col items-center md:items-start gap-4 md:gap-1 shrink-0 md:w-32">
                    <div className="text-2xl font-black text-slate-900 leading-none">
                        {format(new Date(item.tanggal), "dd")}
                    </div>
                    <div className="flex flex-col">
                        <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest leading-none">
                            {format(new Date(item.tanggal), "MMM yyyy", { locale: localeId })}
                        </div>
                        <div className="text-xs font-bold text-slate-400 mt-1 flex items-center gap-1">
                            <Clock size={12} />
                            {item.jamMulai} - {item.jamSelesai}
                        </div>
                    </div>
                </div>

                {/* Content Side */}
                <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                                <Badge variant="outline" className={cn("text-[10px] font-black uppercase px-2 py-0 h-5 rounded-lg", config.color)}>
                                    {config.label}
                                </Badge>
                                <Badge variant="secondary" className="bg-slate-100 text-slate-500 text-[10px] font-black uppercase px-2 rounded-lg">
                                    {item.namaJeniskuliah || "Kuliah"}
                                </Badge>
                                {item.kodeKelas && (
                                    <Badge variant="outline" className="text-[10px] font-black border-slate-200 text-slate-400 uppercase rounded-lg">
                                        Kelas {item.kodeKelas}
                                    </Badge>
                                )}
                            </div>
                            <h4 className="text-lg font-black text-slate-800 leading-tight group-hover:text-indigo-600 transition-colors">
                                {item.topikKuliah}
                            </h4>
                        </div>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="rounded-xl h-8 w-8 text-slate-400 border border-transparent hover:border-slate-100 hover:bg-slate-50">
                                    <MoreVertical size={16} />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="rounded-2xl border-slate-100 shadow-xl p-1.5 min-w-[160px]">
                                {item.status === 1 && (
                                    <DropdownMenuItem onClick={onOpen} className="rounded-xl flex items-center gap-2 p-2.5 font-bold text-indigo-600 focus:bg-indigo-50">
                                        <Play size={14} /> Buka Kelas
                                    </DropdownMenuItem>
                                )}
                                {item.status === 2 && (
                                    <DropdownMenuItem onClick={onClose} className="rounded-xl flex items-center gap-2 p-2.5 font-bold text-amber-600 focus:bg-amber-50">
                                        <Square size={14} /> Tutup Kelas
                                    </DropdownMenuItem>
                                )}
                                <DropdownMenuItem onClick={onEdit} className="rounded-xl flex items-center gap-2 p-2.5 font-bold text-slate-600">
                                    <Pencil size={14} /> Edit Jadwal
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={onDelete} className="rounded-xl flex items-center gap-2 p-2.5 font-bold text-red-600 focus:bg-red-50">
                                    <Trash2 size={14} /> Hapus
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-center gap-2 text-slate-500 font-medium bg-slate-50/50 p-2 rounded-xl border border-transparent hover:border-slate-100 transition-all">
                            <div className="w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center shrink-0">
                                <User size={14} className="text-indigo-400" />
                            </div>
                            <span className="truncate">{item.namaDosen || "Belum ditentukan"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-500 font-medium bg-slate-50/50 p-2 rounded-xl border border-transparent hover:border-slate-100 transition-all">
                            <div className="w-7 h-7 rounded-lg bg-white shadow-sm flex items-center justify-center shrink-0">
                                <MapPin size={14} className="text-indigo-400" />
                            </div>
                            <span className="truncate">{item.namaLokasi || "Online / TBD"}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={onShowMateri}
                            className="flex-1 rounded-xl font-bold border-slate-100 text-slate-500 hover:bg-slate-50 h-9"
                        >
                            <FileText size={14} className="mr-2" />
                            Materi
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={onShowPresensi}
                            className="flex-1 rounded-xl font-bold border-slate-100 text-slate-500 hover:bg-slate-50 h-9"
                        >
                            <Users size={14} className="mr-2" />
                            Presensi
                        </Button>
                        {item.status === 2 && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={onShowQr}
                                className="rounded-xl font-bold border-indigo-100 bg-indigo-50/50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all w-9 p-0"
                            >
                                <QrCode size={16} />
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

function QRModal({ open, onClose, jadwal }: { open: boolean, onClose: () => void, jadwal: JadwalBlok }) {
    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-md rounded-2xl p-6 border-none shadow-2xl overflow-hidden bg-white">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
                <DialogHeader className="mb-6">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mb-4">
                        <QrCode className="text-indigo-600" size={24} />
                    </div>
                    <DialogTitle className="text-2xl font-black text-slate-800 tracking-tight">QR Code Absensi</DialogTitle>
                    <DialogDescription className="text-sm font-medium text-slate-500 leading-relaxed">
                        Mahasiswa dapat melakukan scan QR Code ini untuk mencatat kehadiran pada topik: <br />
                        <span className="font-bold text-slate-700">{jadwal.topikKuliah}</span>
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col items-center justify-center space-y-8 bg-slate-50/50 p-6 rounded-2xl border border-slate-100">
                    {/* QR Code Placeholder/Implementation */}
                    <div className="w-56 h-56 bg-white rounded-2xl p-4 shadow-inner flex items-center justify-center border-4 border-indigo-100">
                        {/* Since we don't have react-qr-code, display a nice UI representing it */}
                        <div className="w-full h-full bg-slate-100 rounded-xl relative overflow-hidden flex flex-col items-center justify-center text-center p-4">
                            <QrCode size={80} className="text-indigo-200 mb-2" strokeWidth={1} />
                            <div className="text-[10px] font-black text-indigo-300 uppercase tracking-tighter">Scanning Mode Active</div>
                            <div className="absolute inset-0 border-[20px] border-white/80" />
                            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-indigo-500" />
                            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-indigo-500" />
                            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-indigo-500" />
                            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-indigo-500" />
                        </div>
                    </div>

                    <div className="text-center space-y-2">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Unique Access Code</div>
                        <div className="text-4xl font-black text-indigo-600 tracking-wider">
                            {jadwal.uniqueCode?.substring(0, 6).toUpperCase() || "CODE-X"}
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    <Button onClick={onClose} className="w-full h-12 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-xl shadow-slate-200">
                        Selesai
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}

function MateriModal({ open, onClose, jadwal }: { open: boolean, onClose: () => void, jadwal: JadwalBlok }) {
    const { data: materiData, isLoading } = useMateriList(jadwal.idJadwal);
    const addMateriMutation = useAddMateri();
    const deleteMateriMutation = useDeleteMateri();
    const [uploading, setUploading] = useState(false);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);
        formData.append("id_jadwal", String(jadwal.idJadwal));
        formData.append("judul", file.name);
        formData.append("deskripsi", "File materi");

        setUploading(true);
        try {
            await addMateriMutation.mutateAsync({ formData, idJadwal: jadwal.idJadwal });
            toast.success("Materi berhasil ditambahkan");
        } catch {
            toast.error("Gagal menambahkan materi");
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (id: number) => {
        try {
            await deleteMateriMutation.mutateAsync({ id, idJadwal: jadwal.idJadwal });
            toast.success("Materi dihapus");
        } catch {
            toast.error("Gagal menghapus materi");
        }
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-xl rounded-2xl p-0 border-none shadow-2xl overflow-hidden bg-white">
                <div className="bg-white p-6 space-y-1 border-b border-slate-100">
                    <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">Materi Perkuliahan</DialogTitle>
                    <DialogDescription className="text-sm font-medium text-slate-500">
                        {jadwal.topikKuliah}
                    </DialogDescription>
                </div>

                <div className="p-6 space-y-6">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <FileText size={14} className="text-indigo-400" /> Daftar File
                            </h5>
                            <label className="cursor-pointer">
                                <input type="file" className="hidden" onChange={handleFileUpload} disabled={uploading} />
                                <div className="text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors">
                                    {uploading ? <Loader2 size={12} className="animate-spin" /> : <FileUp size={12} />}
                                    Upload Materi
                                </div>
                            </label>
                        </div>

                        <div className="grid gap-2">
                            {isLoading ? (
                                <div className="py-10 flex justify-center"><Loader2 className="animate-spin text-slate-300" /></div>
                            ) : materiData?.data?.length === 0 ? (
                                <div className="bg-slate-50 rounded-xl p-8 border border-slate-100 flex flex-col items-center text-center">
                                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-3 shadow-sm">
                                        <X className="text-slate-200" size={24} />
                                    </div>
                                    <p className="text-xs font-bold text-slate-400">Belum ada file materi</p>
                                </div>
                            ) : (
                                materiData?.data?.map((m: JadwalMateri) => (
                                    <div key={m.id} className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex items-center justify-between group/file hover:border-indigo-100 transition-all">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-400 group-hover/file:bg-indigo-50 group-hover/file:text-indigo-500 transition-colors shadow-sm">
                                                <FileIcon size={20} />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-slate-700 leading-tight">{m.judul}</span>
                                                <span className="text-[10px] font-medium text-slate-400">{m.tipeFile || "Unknown type"}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <a
                                                href={m.fileUrl}
                                                target="_blank"
                                                className="w-8 h-8 rounded-lg hover:bg-white flex items-center justify-center text-slate-300 hover:text-indigo-500 transition-all"
                                            >
                                                <Download size={16} />
                                            </a>
                                            <button
                                                onClick={() => handleDelete(m.id)}
                                                className="w-8 h-8 rounded-lg hover:bg-white flex items-center justify-center text-slate-300 hover:text-red-500 transition-all"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                <div className="p-6 pt-0">
                    <Button onClick={onClose} className="w-full h-10 rounded-xl bg-slate-100 border border-transparent text-slate-600 font-bold hover:bg-slate-200 transition-all">
                        Tutup
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}

function PresensiModal({ open, onClose, jadwal }: { open: boolean, onClose: () => void, jadwal: JadwalBlok }) {
    const rawType = jadwal.namaJeniskuliah || '';
    const type = /pbl/i.test(rawType) ? 'pbl' : /praktikum/i.test(rawType) ? 'praktikum' : 'kuliah';

    const { data: kehadiranData, isLoading } = useKehadiranList(jadwal.idJadwal, type);
    const updatePresensiMutation = useUpdatePresensiStatus();

    const handleStatusChange = async (idPresensi: number, status: number) => {
        try {
            await updatePresensiMutation.mutateAsync({
                idPresensi: idPresensi,
                statusKehadiran: status,
                idJadwal: jadwal.idJadwal
            });
            toast.success("Kehadiran diperbarui");
        } catch {
            toast.error("Gagal memperbarui kehadiran");
        }
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl rounded-2xl p-0 border-none shadow-2xl overflow-hidden bg-white max-h-[90vh] flex flex-col">
                <div className="bg-white p-6 space-y-1 shrink-0 border-b border-slate-100">
                    <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                            <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">Monitor Presensi</DialogTitle>
                            <DialogDescription className="text-sm font-medium text-slate-500">
                                {jadwal.topikKuliah}
                            </DialogDescription>
                        </div>
                        <div className="text-right mr-8">
                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Peserta</div>
                            <div className="text-3xl font-black text-slate-900 leading-none mt-1">{(kehadiranData?.data?.[0]?.presence || []).length}</div>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-slate-50 bg-slate-50/50">
                                    <th className="text-left px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest w-12 text-center">No</th>
                                    <th className="text-left px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest w-40">NIM</th>
                                    <th className="text-left px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Nama Mahasiswa</th>
                                    <th className="text-center px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest w-64">Status Kehadiran</th>
                                </tr>
                            </thead>
                            <tbody>
                                {isLoading ? (
                                    <tr><td colSpan={4} className="py-20 text-center"><Loader2 className="animate-spin text-indigo-400 mx-auto" /></td></tr>
                                ) : (kehadiranData?.data?.[0]?.presence || []).length === 0 ? (
                                    <tr><td colSpan={4} className="py-20 text-center"><p className="text-slate-400 font-bold">Data presensi belum diinisialisasi. Silakan buka kelas terlebih dahulu.</p></td></tr>
                                ) : (
                                    (kehadiranData?.data?.[0]?.presence || []).map((m: KehadiranMahasiswa, idx: number) => (
                                        <tr key={m.id || idx} className="border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
                                            <td className="px-6 py-4 text-slate-400 font-medium text-center">{idx + 1}</td>
                                            <td className="px-6 py-4 font-mono text-xs text-slate-500 font-bold">{m.noIndukmahasiswa}</td>
                                            <td className="px-6 py-4 font-bold text-slate-800">{m.namaMahasiswa}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit mx-auto">
                                                    {[
                                                        { val: 0, label: "A", color: "text-red-600 hover:bg-white border-red-100" },
                                                        { val: 1, label: "H", color: "text-emerald-600 hover:bg-white border-emerald-100" },
                                                        { val: 2, label: "I/S", color: "text-amber-600 hover:bg-white border-amber-100" },
                                                    ].map(status => (
                                                        <button
                                                            key={status.val}
                                                            onClick={() => handleStatusChange(m.id, status.val)}
                                                            className={cn(
                                                                "w-10 h-8 rounded-lg text-xs font-black transition-all flex items-center justify-center border border-transparent",
                                                                m.statusKehadiran === status.val
                                                                    ? cn("bg-white shadow-sm shadow-slate-200", status.color)
                                                                    : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                                                            )}
                                                        >
                                                            {status.label}
                                                        </button>
                                                    ))}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                                <CheckCircle2 className="text-emerald-500" size={20} />
                            </div>
                            <div>
                                <div className="text-xl font-black text-emerald-600">{(kehadiranData?.data?.[0]?.presence || []).filter((m: any) => m.statusKehadiran === 1).length}</div>
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Hadir</div>
                            </div>
                        </div>
                        <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                                <AlertCircle className="text-red-500" size={20} />
                            </div>
                            <div>
                                <div className="text-xl font-black text-red-600">{(kehadiranData?.data?.[0]?.presence || []).filter((m: any) => m.statusKehadiran === 0).length}</div>
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Alpa</div>
                            </div>
                        </div>
                        <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                                <Info className="text-amber-500" size={20} />
                            </div>
                            <div>
                                <div className="text-xl font-black text-amber-600">{(kehadiranData?.data?.[0]?.presence || []).filter((m: any) => m.statusKehadiran === 2).length}</div>
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Izin/Sakit</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-slate-100 bg-white flex justify-between items-center shrink-0">
                    <p className="text-xs font-medium text-slate-400">Status akan tersimpan otomatis saat diubah.</p>
                    <Button onClick={onClose} className="h-10 px-8 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-xl shadow-slate-200">
                        Selesai
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}

function FileIcon({ size }: { size: number }) {
    return <FileText size={size} />;
}
