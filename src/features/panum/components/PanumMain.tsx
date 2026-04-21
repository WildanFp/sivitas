"use client";

import * as React from "react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import {
    Calendar,
    Users,
    ClipboardList,
    GraduationCap,
    FileText,
    BookOpen,
    Plus,
} from "lucide-react";
import { TableRotationPanum } from "./TableRotationPanum";
import { ModalFormLogbookPanum } from "./ModalFormLogbookPanum";
import { PageTableLogbook } from "./PageTableLogbook";
import type {
    PanumInformasiItem,
    JadwalRotasiPanumItem,
    LogbookPanumItem,
    KelompokRekananPanumItem,
    PostLogbookPanumBody,
} from "../types";
import { toast } from "sonner";

const formatDate = (dateStr?: string) => {
    if (!dateStr) return "-";
    try {
        return format(new Date(dateStr), "d MMMM yyyy", { locale: idLocale });
    } catch {
        return dateStr;
    }
};

// ========================
// DUMMY DATA
// ========================

const panumData: PanumInformasiItem[] = [{
    idMahasiswaCoass: 1,
    idMahasiswa: 1,
    noIndukmahasiswa: "2024001",
    tanggalDaftar: "2024-09-01",
    statusPendaftaran: 1,
    idKelompokCoass: 1,
    nilaiPanum: "A",
    catatanPanum: "Lulus dengan sangat baik dalam semua rotasi stase",
    idKelompokCoassPanum: 1,
    namaKelompokPanum: "Kelompok A1",
    tanggalMulaiPanum: "2024-09-15",
    tanggalSelesaiPanum: "2025-02-28",
    namaMahasiswa: "Ahmad Pratama",
    nimProfesi: "2024001",
}];

const groubPanum: KelompokRekananPanumItem[] = [
    { idMahasiswa: 1, idMahasiswaCoass: 1, namaMahasiswa: "Ahmad Pratama", nimProfesi: "2024001" },
    { idMahasiswa: 2, idMahasiswaCoass: 1, namaMahasiswa: "Budi Santoso", nimProfesi: "2024002" },
    { idMahasiswa: 3, idMahasiswaCoass: 1, namaMahasiswa: "Citra Dewi", nimProfesi: "2024003" },
    { idMahasiswa: 4, idMahasiswaCoass: 1, namaMahasiswa: "Dian Kusuma", nimProfesi: "2024004" },
    { idMahasiswa: 5, idMahasiswaCoass: 1, namaMahasiswa: "Eko Prasetyo", nimProfesi: "2024005" },
];

const scheduleData: JadwalRotasiPanumItem[] = [
    {
        idJadwalrotasiPanum: 1,
        idKelompokCoassPanum: 1,
        idStase: 1,
        tanggalKegiatan: "2024-10-01",
        namaJadwal: "Visit Pra Koas",
        jamMulai: "08:00",
        jamSelesai: "12:00",
        status: 2,
        namaLokasi: "Ruang Rawat Inap VIP",
        namaKelompokPanum: "Kelompok A1",
        namaStase: "Penyakit Dalam",
        namaMahasiswa: "Ahmad Pratama",
        idMahasiswa: 1,
        idMahasiswaCoass: 1,
    },
    {
        idJadwalrotasiPanum: 2,
        idKelompokCoassPanum: 1,
        idStase: 1,
        tanggalKegiatan: "2024-10-02",
        namaJadwal: "Diskusi Kasus",
        jamMulai: "13:00",
        jamSelesai: "15:00",
        status: 2,
        namaLokasi: "Ruang Diskusi A",
        namaKelompokPanum: "Kelompok A1",
        namaStase: "Penyakit Dalam",
        namaMahasiswa: "Ahmad Pratama",
        idMahasiswa: 1,
        idMahasiswaCoass: 1,
    },
    {
        idJadwalrotasiPanum: 3,
        idKelompokCoassPanum: 1,
        idStase: 2,
        tanggalKegiatan: "2024-10-03",
        namaJadwal: "Visit Pasien",
        jamMulai: "08:00",
        jamSelesai: "12:00",
        status: 1,
        namaLokasi: "Ruang Rawat Inap Mawar",
        namaKelompokPanum: "Kelompok A1",
        namaStase: "Bedah",
        namaMahasiswa: "Ahmad Pratama",
        idMahasiswa: 1,
        idMahasiswaCoass: 1,
    },
    {
        idJadwalrotasiPanum: 4,
        idKelompokCoassPanum: 1,
        idStase: 2,
        tanggalKegiatan: "2024-10-04",
        namaJadwal: "Pre-Op Rounds",
        jamMulai: "07:00",
        jamSelesai: "09:00",
        status: 0,
        namaLokasi: "Ruang Operasi 1",
        namaKelompokPanum: "Kelompok A1",
        namaStase: "Bedah",
        namaMahasiswa: "Ahmad Pratama",
        idMahasiswa: 1,
        idMahasiswaCoass: 1,
    },
    {
        idJadwalrotasiPanum: 5,
        idKelompokCoassPanum: 1,
        idStase: 3,
        tanggalKegiatan: "2024-10-05",
        namaJadwal: "Pemeriksaan Ibu Hamil",
        jamMulai: "09:00",
        jamSelesai: "12:00",
        status: 0,
        namaLokasi: "Poli Kandungan",
        namaKelompokPanum: "Kelompok A1",
        namaStase: "Kandungan",
        namaMahasiswa: "Ahmad Pratama",
        idMahasiswa: 1,
        idMahasiswaCoass: 1,
    },
    {
        idJadwalrotasiPanum: 6,
        idKelompokCoassPanum: 1,
        idStase: 3,
        tanggalKegiatan: "2024-10-06",
        namaJadwal: "Persalinan Observasi",
        jamMulai: "08:00",
        jamSelesai: "14:00",
        status: 0,
        namaLokasi: "Ruang Bersalin",
        namaKelompokPanum: "Kelompok A1",
        namaStase: "Kandungan",
        namaMahasiswa: "Ahmad Pratama",
        idMahasiswa: 1,
        idMahasiswaCoass: 1,
    },
    {
        idJadwalrotasiPanum: 7,
        idKelompokCoassPanum: 1,
        idStase: 4,
        tanggalKegiatan: "2024-10-07",
        namaJadwal: "Visit Anak",
        jamMulai: "08:00",
        jamSelesai: "12:00",
        status: 0,
        namaLokasi: "Ruang Anak",
        namaKelompokPanum: "Kelompok A1",
        namaStase: "Anak",
        namaMahasiswa: "Ahmad Pratama",
        idMahasiswa: 1,
        idMahasiswaCoass: 1,
    },
    {
        idJadwalrotasiPanum: 8,
        idKelompokCoassPanum: 1,
        idStase: 4,
        tanggalKegiatan: "2024-10-08",
        namaJadwal: "Imunisasi",
        jamMulai: "09:00",
        jamSelesai: "11:00",
        status: 0,
        namaLokasi: "Poli Anak",
        namaKelompokPanum: "Kelompok A1",
        namaStase: "Anak",
        namaMahasiswa: "Ahmad Pratama",
        idMahasiswa: 1,
        idMahasiswaCoass: 1,
    },
];

const logbookData: LogbookPanumItem[] = [
    {
        idLogbookPanum: 1,
        idJadwalrotasiPanum: 1,
        idKegiatanCoass: 1,
        idMahasiswaCoass: 1,
        idStase: 1,
        kasus: "Pasien laki-laki 45 tahun dengan keluhan sesak napas sejak 3 hari yang lalu",
        lampiran: "logbook_001.pdf",
        namaKegiatanCoass: "Visit Pra Koas",
        nimCoass: "2024001",
        penilaianLogbook: 85,
        status: 1,
        tanggal: "2024-10-01",
        tanggalPenilaian: "2024-10-02",
        tanggalValidasi: "2024-10-02",
        catatanLogbook: "Baik, perlu meningkatkan kemampuan anamnesis",
    },
    {
        idLogbookPanum: 2,
        idJadwalrotasiPanum: 2,
        idKegiatanCoass: 2,
        idMahasiswaCoass: 1,
        idStase: 1,
        kasus: "Diskusi kasus diabetes melitus tipe 2 dengan komplikasi neuropati",
        lampiran: "logbook_002.pdf",
        namaKegiatanCoass: "Diskusi Kasus",
        nimCoass: "2024001",
        penilaianLogbook: 90,
        status: 1,
        tanggal: "2024-10-02",
        tanggalPenilaian: "2024-10-03",
        tanggalValidasi: "2024-10-03",
        catatanLogbook: "Sangat baik, analisa kasus komprehensif",
    },
];

const kegiatanOptions = [
    { idKegiatancoass: 1, nama: "Visit Pra Koas" },
    { idKegiatancoass: 2, nama: "Diskusi Kasus" },
    { idKegiatancoass: 3, nama: "Visit Pasien" },
    { idKegiatancoass: 4, nama: "Pre-Op Rounds" },
    { idKegiatancoass: 5, nama: "Pemeriksaan Ibu Hamil" },
    { idKegiatancoass: 6, nama: "Persalinan Observasi" },
    { idKegiatancoass: 7, nama: "Visit Anak" },
    { idKegiatancoass: 8, nama: "Imunisasi" },
];

export function PanumMain() {
    const [loadingSubmit, setLoadingSubmit] = React.useState(false);
    const [modalLogbookOpen, setModalLogbookOpen] = React.useState(false);
    const [sheetLogbookOpen, setSheetLogbookOpen] = React.useState(false);
    const [selectedJadwal, setSelectedJadwal] = React.useState<JadwalRotasiPanumItem | null>(null);
    const [selectedJadwalId, setSelectedJadwalId] = React.useState<number | null>(null);
    const [currentLogbookData, setCurrentLogbookData] = React.useState<LogbookPanumItem[]>([]);
    const [loadingLogbook, setLoadingLogbook] = React.useState(false);

    const [focusNav, setFocusNav] = React.useState("");

    const navList = React.useMemo(() => {
        const unique = scheduleData
            .map((d) => ({ name: d.namaStase, id: d.idStase }))
            .filter(
                (v, i, self) =>
                    self.findIndex((s) => s.name === v.name) === i
            );
        return unique;
    }, [scheduleData]);

    const focusSchedule = React.useMemo(
        () =>
            focusNav
                ? scheduleData.filter((d) => d.namaStase === focusNav)
                : scheduleData,
        [scheduleData, focusNav]
    );

    React.useEffect(() => {
        if (scheduleData.length > 0 && !focusNav) {
            setFocusNav(scheduleData[0].namaStase ?? "");
        }
    }, []);

    const handleAddLogbook = (item: JadwalRotasiPanumItem) => {
        setSelectedJadwal(item);
        setModalLogbookOpen(true);
    };

    const handleViewLogbook = (id: number) => {
        setSelectedJadwalId(id);
        setLoadingLogbook(true);
        // Filter logbook by jadwal id
        const filtered = logbookData.filter((log) => log.idJadwalrotasiPanum === id);
        setCurrentLogbookData(filtered);
        setLoadingLogbook(false);
        setSheetLogbookOpen(true);
    };

    const handleSubmitLogbook = async (form: PostLogbookPanumBody) => {
        if (!form.id_jadwalrotasi_panum || !form.file) {
            toast.error("Data tidak lengkap");
            return;
        }
        setLoadingSubmit(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        toast.success("Berhasil menambahkan logbook");
        setModalLogbookOpen(false);
        setSelectedJadwal(null);
        setLoadingSubmit(false);
    };

    const firstPanum = panumData[0];

    return (
        <div className="space-y-4">
            {/* Information Section */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Info Card */}
                <div className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-hidden">
                    <div className="p-6 pb-0 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50">
                                <ClipboardList className="h-5 w-5 text-indigo-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-slate-800 tracking-tight">
                                    Informasi Panum
                                </h2>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    Detail Pendaftaran
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="p-6 space-y-4">
                        <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-violet-50 shrink-0">
                                <Calendar className="h-5 w-5 text-violet-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    Tanggal Mendaftar
                                </p>
                                <p className="text-lg font-black text-slate-800 tracking-tighter tabular-nums">
                                    {formatDate(firstPanum?.tanggalDaftar)}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-sky-50 shrink-0">
                                <Users className="h-5 w-5 text-sky-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    Nama Kelompok
                                </p>
                                <p className="text-lg font-black text-slate-800 tracking-tighter">
                                    {firstPanum?.namaKelompokPanum ?? "-"}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-teal-50 shrink-0">
                                <Calendar className="h-5 w-5 text-teal-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    Periode Panum
                                </p>
                                <p className="text-sm font-semibold text-slate-700">
                                    {formatDate(firstPanum?.tanggalMulaiPanum)} - {formatDate(firstPanum?.tanggalSelesaiPanum)}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-amber-50 shrink-0">
                                <GraduationCap className="h-5 w-5 text-amber-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    Nilai Panum
                                </p>
                                <p className="text-3xl font-black text-slate-800 tracking-tighter tabular-nums">
                                    {firstPanum?.nilaiPanum ?? "-"}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-green-50 shrink-0">
                                <FileText className="h-5 w-5 text-green-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    Catatan
                                </p>
                                <p className="text-sm font-semibold text-slate-600">
                                    {firstPanum?.catatanPanum ?? "-"}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Group Members Card */}
                <div className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-hidden">
                    <div className="p-6 pb-0 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-sky-50">
                                <Users className="h-5 w-5 text-sky-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-slate-800 tracking-tight">
                                    Anggota Kelompok
                                </h2>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    {firstPanum?.namaKelompokPanum}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="p-6 flex flex-col gap-3">
                        {groubPanum.map((member, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-all"
                            >
                                <div className="w-12 h-12 rounded-full flex items-center justify-center shadow-inner bg-sky-100 shrink-0">
                                    <span className="text-base font-black text-sky-700">
                                        {member.namaMahasiswa?.[0] ?? "?"}
                                    </span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        {member.nimProfesi}
                                    </p>
                                    <p className="text-sm font-semibold text-slate-800 truncate">
                                        {member.namaMahasiswa}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Schedule Section */}
            <section className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner bg-indigo-50">
                        <Calendar className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-slate-800 tracking-tight">
                            Jadwal Kegiatan Panum
                        </h2>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                            Jadwal Rotasi Stase
                        </p>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-4">
                    {/* Sidebar Navigation */}
                    <div className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-hidden w-full lg:w-72">
                        <div className="p-4 flex flex-col gap-2">
                            {navList.map((nav) => (
                                <Button
                                    key={nav.id}
                                    variant={focusNav === nav.name ? "default" : "ghost"}
                                    className={cn(
                                        "justify-start h-12 rounded-xl font-semibold",
                                        focusNav === nav.name
                                            ? "bg-indigo-600 text-white hover:bg-indigo-700"
                                            : "hover:bg-slate-50 text-slate-600 hover:text-indigo-600"
                                    )}
                                    onClick={() => setFocusNav(nav.name)}
                                >
                                    {nav.name}
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* Schedule Table */}
                    <div className="rounded-2xl border border-slate-100 shadow-sm bg-white overflow-hidden flex-1">
                        <TableRotationPanum
                            data={focusSchedule}
                            loading={false}
                            onAddLogbook={handleAddLogbook}
                            onViewLogbook={handleViewLogbook}
                        />
                    </div>
                </div>
            </section>

            {/* Modals */}
            <ModalFormLogbookPanum
                open={modalLogbookOpen}
                onOpenChange={setModalLogbookOpen}
                onSubmit={handleSubmitLogbook}
                isPending={loadingSubmit}
                selectedJadwal={selectedJadwal}
                staseOptions={navList}
                kegiatanOptions={kegiatanOptions}
                onNotif={(msg) => toast.error(msg)}
            />

            <PageTableLogbook
                open={sheetLogbookOpen}
                onOpenChange={setSheetLogbookOpen}
                data={currentLogbookData}
                loading={loadingLogbook}
            />
        </div>
    );
}

function cn(...classes: (string | boolean | undefined | null)[]): string {
    return classes.filter(Boolean).join(" ");
}
