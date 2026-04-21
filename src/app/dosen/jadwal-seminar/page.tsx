"use client";

import { useState } from "react";
import { Download, BookMarked, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useSeminarsScheduled } from "@/features/dosen-tugas-akhir/hooks/useDosenTugasAkhir";
import {
  JadwalCalendar,
  JadwalList,
  JadwalDetailDialog,
} from "@/features/jadwal-seminar";
import { JadwalSeminar, JadwalSeminarFilters } from "@/features/jadwal-seminar/types";

// ==================
// DUMMY DATA
// ==================

const DUMMY_SEMINARS: JadwalSeminar[] = [
  {
    idTugasAkhirSeminar: 1,
    idJudulTugasAkhir: 101,
    jenis: "usulan",
    ruangan: "A.301",
    jadwal: "2024-12-02T09:00:00",
    status: "scheduled",
    namaMahasiswa: "Ahmad Pratama",
    nim: "240101001",
    judul: "Implementasi Machine Learning untuk Prediksi Cuaca di Indonesia",
    createdAt: "2024-11-15T00:00:00",
    updatedAt: "2024-11-20T00:00:00",
  },
  {
    idTugasAkhirSeminar: 2,
    idJudulTugasAkhir: 102,
    jenis: "hasil",
    ruangan: "B.201",
    jadwal: "2024-12-03T10:00:00",
    status: "scheduled",
    namaMahasiswa: "Sarah Wijaya",
    nim: "240101002",
    judul: "Analisis Pengaruh Media Sosial terhadap Perilaku Konsumen Gen Z",
    createdAt: "2024-11-10T00:00:00",
    updatedAt: "2024-11-25T00:00:00",
  },
  {
    idTugasAkhirSeminar: 3,
    idJudulTugasAkhir: 103,
    jenis: "usulan",
    ruangan: "A.402",
    jadwal: "2024-12-04T13:00:00",
    status: "completed",
    namaMahasiswa: "Budi Santoso",
    nim: "240101003",
    judul: "Pengembangan Aplikasi E-Learning Berbasis Mobile untuk Sekolah Dasar",
    createdAt: "2024-11-08T00:00:00",
    updatedAt: "2024-11-28T00:00:00",
  },
  {
    idTugasAkhirSeminar: 4,
    idJudulTugasAkhir: 104,
    jenis: "hasil",
    ruangan: "C.101",
    jadwal: "2024-12-05T14:00:00",
    status: "pending",
    namaMahasiswa: "Dewi Lestari",
    nim: "240101004",
    judul: "Optimasi Supply Chain dengan Teknologi IoT pada Industri Manufaktur",
    createdAt: "2024-11-12T00:00:00",
    updatedAt: "2024-11-26T00:00:00",
  },
  {
    idTugasAkhirSeminar: 5,
    idJudulTugasAkhir: 105,
    jenis: "usulan",
    ruangan: "A.302",
    jadwal: "2024-12-08T09:30:00",
    status: "scheduled",
    namaMahasiswa: "Eko Prasetyo",
    nim: "240101005",
    judul: "Studi Komparatif Algoritma Enkripsi untuk Keamanan Data Perbankan",
    createdAt: "2024-11-14T00:00:00",
    updatedAt: "2024-11-27T00:00:00",
  },
  {
    idTugasAkhirSeminar: 6,
    idJudulTugasAkhir: 106,
    jenis: "hasil",
    ruangan: "B.302",
    jadwal: "2024-12-09T11:00:00",
    status: "approved",
    namaMahasiswa: "Fitri Handayani",
    nim: "240101006",
    judul: "Analisis Sentimen Netizen terhadap Kebijakan Pemerintah menggunakan NLP",
    createdAt: "2024-11-16T00:00:00",
    updatedAt: "2024-11-29T00:00:00",
  },
  {
    idTugasAkhirSeminar: 7,
    idJudulTugasAkhir: 107,
    jenis: "usulan",
    ruangan: "A.403",
    jadwal: "2024-12-10T15:00:00",
    status: "scheduled",
    namaMahasiswa: "Gunawan Putra",
    nim: "240101007",
    judul: "Pembuatan Sistem Informasi Manajemen Rumah Sakit Berbasis Web",
    createdAt: "2024-11-18T00:00:00",
    updatedAt: "2024-11-30T00:00:00",
  },
  {
    idTugasAkhirSeminar: 8,
    idJudulTugasAkhir: 108,
    jenis: "hasil",
    ruangan: "C.201",
    jadwal: "2024-12-11T08:00:00",
    status: "submitted",
    namaMahasiswa: "Hesti Kusuma",
    nim: "240101008",
    judul: "Evaluasi Efektivitas Digital Marketing pada UMKM Indonesia",
    createdAt: "2024-11-20T00:00:00",
    updatedAt: "2024-12-01T00:00:00",
  },
  {
    idTugasAkhirSeminar: 9,
    idJudulTugasAkhir: 109,
    jenis: "usulan",
    ruangan: "A.301",
    jadwal: "2024-12-12T10:30:00",
    status: "pending",
    namaMahasiswa: "Indra Wijaya",
    nim: "240101009",
    judul: "Implementasi Blockchain untuk Transparansi Pemilu Digital",
    createdAt: "2024-11-22T00:00:00",
    updatedAt: "2024-12-02T00:00:00",
  },
  {
    idTugasAkhirSeminar: 10,
    idJudulTugasAkhir: 110,
    jenis: "hasil",
    ruangan: "B.203",
    jadwal: "2024-12-13T13:30:00",
    status: "scheduled",
    namaMahasiswa: "Joko Anwar",
    nim: "240101010",
    judul: "Pengembangan Chatbot dengan NLP untuk Layanan Pelanggan",
    createdAt: "2024-11-24T00:00:00",
    updatedAt: "2024-12-03T00:00:00",
  },
  {
    idTugasAkhirSeminar: 11,
    idJudulTugasAkhir: 111,
    jenis: "usulan",
    ruangan: "A.404",
    jadwal: "2024-12-15T09:00:00",
    status: "completed",
    namaMahasiswa: "Kartika Sari",
    nim: "240101011",
    judul: "Analisis Dampak Remote Work terhadap Produktivitas Karyawan",
    createdAt: "2024-11-26T00:00:00",
    updatedAt: "2024-12-04T00:00:00",
  },
  {
    idTugasAkhirSeminar: 12,
    idJudulTugasAkhir: 112,
    jenis: "hasil",
    ruangan: "B.401",
    jadwal: "2024-12-16T14:30:00",
    status: "approved",
    namaMahasiswa: "Lukman Hakim",
    nim: "240101012",
    judul: "Optimasi Database PostgreSQL untuk Big Data Analytics",
    createdAt: "2024-11-28T00:00:00",
    updatedAt: "2024-12-05T00:00:00",
  },
  {
    idTugasAkhirSeminar: 13,
    idJudulTugasAkhir: 113,
    jenis: "usulan",
    ruangan: "C.102",
    jadwal: "2024-12-17T11:00:00",
    status: "scheduled",
    namaMahasiswa: "Maya Putri",
    nim: "240101013",
    judul: "Pembuatan Game Edukatif untuk Pembelajaran Anak Usia Dini",
    createdAt: "2024-11-30T00:00:00",
    updatedAt: "2024-12-06T00:00:00",
  },
  {
    idTugasAkhirSeminar: 14,
    idJudulTugasAkhir: 114,
    jenis: "hasil",
    ruangan: "A.303",
    jadwal: "2024-12-18T08:30:00",
    status: "submitted",
    namaMahasiswa: "Nugroho Pratama",
    nim: "240101014",
    judul: "Analisis Cyber Security pada Sistem Perbankan Online",
    createdAt: "2024-12-02T00:00:00",
    updatedAt: "2024-12-07T00:00:00",
  },
  {
    idTugasAkhirSeminar: 15,
    idJudulTugasAkhir: 115,
    jenis: "usulan",
    ruangan: "B.204",
    jadwal: "2024-12-19T10:00:00",
    status: "pending",
    namaMahasiswa: "Olivia Wibowo",
    nim: "240101015",
    judul: "Implementasi IoT untuk Smart Home Management System",
    createdAt: "2024-12-04T00:00:00",
    updatedAt: "2024-12-08T00:00:00",
  },
  {
    idTugasAkhirSeminar: 16,
    idJudulTugasAkhir: 116,
    jenis: "hasil",
    ruangan: "C.202",
    jadwal: "2024-12-20T13:00:00",
    status: "scheduled",
    namaMahasiswa: "Putri Ayu",
    nim: "240101016",
    judul: "Pengembangan Sistem Deteksi Dini Banjir dengan Sensor IoT",
    createdAt: "2024-12-06T00:00:00",
    updatedAt: "2024-12-09T00:00:00",
  },
  {
    idTugasAkhirSeminar: 17,
    idJudulTugasAkhir: 117,
    jenis: "usulan",
    ruangan: "A.405",
    jadwal: "2024-12-22T09:30:00",
    status: "completed",
    namaMahasiswa: "Rahmat Hidayat",
    nim: "240101017",
    judul: "Analisis Kinerja Algoritma Sorting pada Big Data",
    createdAt: "2024-12-08T00:00:00",
    updatedAt: "2024-12-10T00:00:00",
  },
  {
    idTugasAkhirSeminar: 18,
    idJudulTugasAkhir: 118,
    jenis: "hasil",
    ruangan: "B.402",
    jadwal: "2024-12-23T14:00:00",
    status: "approved",
    namaMahasiswa: "Siti Nurhaliza",
    nim: "240101018",
    judul: "Optimasi User Experience pada Aplikasi E-Commerce",
    createdAt: "2024-12-10T00:00:00",
    updatedAt: "2024-12-11T00:00:00",
  },
  {
    idTugasAkhirSeminar: 19,
    idJudulTugasAkhir: 119,
    jenis: "usulan",
    ruangan: "C.103",
    jadwal: "2024-12-24T11:30:00",
    status: "scheduled",
    namaMahasiswa: "Taufik Hidayat",
    nim: "240101019",
    judul: "Pembuatan Sistem Informasi Geografis untuk Pemetaan Lahan",
    createdAt: "2024-12-12T00:00:00",
    updatedAt: "2024-12-12T00:00:00",
  },
  {
    idTugasAkhirSeminar: 20,
    idJudulTugasAkhir: 120,
    jenis: "hasil",
    ruangan: "A.304",
    jadwal: "2024-12-26T15:30:00",
    status: "submitted",
    namaMahasiswa: "Utami Dewi",
    nim: "240101020",
    judul: "Analisis Efisiensi Energi pada Data Center dengan Green Computing",
    createdAt: "2024-12-14T00:00:00",
    updatedAt: "2024-12-13T00:00:00",
  },
];

// ==================
// MAIN PAGE COMPONENT
// ==================

export default function JadwalSeminarPage() {
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [filters, setFilters] = useState<JadwalSeminarFilters>({
    search: "",
    type: "all",
    status: "all",
  });
  const [selectedSeminar, setSelectedSeminar] = useState<JadwalSeminar | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Fetch seminar data
  const { data: seminarsData = [], isLoading } = useSeminarsScheduled();

  // Use dummy data if API returns empty or for demonstration
  const seminars: JadwalSeminar[] = seminarsData.length > 0
    ? seminarsData.map((s: any) => ({
        idTugasAkhirSeminar: s.idTugasAkhirSeminar,
        idJudulTugasAkhir: s.idJudulTugasAkhir,
        jenis: s.jenis,
        ruangan: s.ruangan,
        jadwal: s.jadwal || new Date().toISOString(),
        sumberDana: s.sumberDana,
        status: s.status,
        namaMahasiswa: s.namaMahasiswa,
        nim: s.nim,
        judul: s.judul,
        createdAt: s.createdAt,
        updatedAt: s.updatedAt,
      }))
    : DUMMY_SEMINARS;

  // Filter seminars
  const filteredSeminars = seminars.filter((seminar) => {
    const matchesSearch =
      filters.search === "" ||
      seminar.namaMahasiswa?.toLowerCase().includes(filters.search.toLowerCase()) ||
      seminar.nim?.toLowerCase().includes(filters.search.toLowerCase()) ||
      seminar.judul?.toLowerCase().includes(filters.search.toLowerCase());
    const matchesType = filters.type === "all" || seminar.jenis === filters.type;
    const matchesStatus = filters.status === "all" || seminar.status === filters.status;
    return matchesSearch && matchesType && matchesStatus;
  });

  // Sort by date
  const sortedSeminars = [...filteredSeminars].sort(
    (a, b) => new Date(a.jadwal).getTime() - new Date(b.jadwal).getTime()
  );

  const handleEventClick = (seminar: JadwalSeminar) => {
    setSelectedSeminar(seminar);
    setIsDetailModalOpen(true);
  };

  const handleDownload = () => {
    toast.success("Mengunduh jadwal seminar...");
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] px-4 py-4">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
            Jadwal Seminar
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
              <BookMarked size={12} />
              Portal Dosen
            </span>
          </h1>
          <p className="text-sm font-medium text-slate-400">
            Kelola jadwal seminar tugas akhir mahasiswa
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={handleDownload}
            className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
          >
            <Download size={14} />
            Unduh Jadwal
          </Button>
        </div>
      </div>

      {/* Controls Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm mb-4">
        <div className="flex items-center gap-2">
          <div className="relative w-64">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={16}
            />
            <Input
              placeholder="Cari mahasiswa atau judul..."
              className="pl-9 h-10 bg-slate-50 border-none rounded-xl focus-visible:ring-indigo-600/20 text-sm font-medium"
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value })
              }
            />
          </div>
          <div className="flex gap-1 bg-slate-50 p-1 rounded-xl border border-slate-100">
            <select
              value={filters.type}
              onChange={(e) =>
                setFilters({ ...filters, type: e.target.value as any })
              }
              className="h-8 px-3 text-xs font-medium text-slate-600 bg-transparent rounded-lg focus:outline-none cursor-pointer"
            >
              <option value="all">Semua Jenis</option>
              <option value="usulan">Usulan</option>
              <option value="hasil">Hasil</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hidden md:block">
            {selectedDate.toLocaleDateString("id-ID", {
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Calendar */}
        <div className="lg:col-span-12 xl:col-span-8 space-y-6">
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000">
            <JadwalCalendar
              seminars={sortedSeminars}
              onEventClick={handleEventClick}
              onDateSelect={setSelectedDate}
            />
          </div>
        </div>

        {/* Right Column: Upcoming Seminars */}
        <div className="lg:col-span-12 xl:col-span-4 space-y-6">
          <div
            className="animate-in fade-in slide-in-from-right-6 duration-1000"
            style={{ animationDelay: "300ms" }}
          >
            <JadwalList
              seminars={sortedSeminars}
              isLoading={isLoading}
              onEventClick={handleEventClick}
              selectedDate={selectedDate}
            />
          </div>
        </div>
      </div>

      {/* Detail Dialog */}
      <JadwalDetailDialog
        open={isDetailModalOpen}
        onOpenChange={setIsDetailModalOpen}
        seminarId={selectedSeminar?.idTugasAkhirSeminar || null}
      />
    </div>
  );
}
