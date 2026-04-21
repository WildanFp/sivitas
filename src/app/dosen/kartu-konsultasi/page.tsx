"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BookMarked } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { dosenTugasAkhirService } from "@/features/dosen-tugas-akhir/services/dosenTugasAkhirService";
import { useKartuKonsultasi } from "@/features/dosen-tugas-akhir/hooks/useDosenTugasAkhir";
import { KartuKonsultasiStats } from "@/features/kartu-konsultasi/components/KartuKonsultasiStats";
import { KartuKonsultasiFilters as KartuKonsultasiFiltersComponent } from "@/features/kartu-konsultasi/components/KartuKonsultasiFilters";
import { KartuKonsultasiTable } from "@/features/kartu-konsultasi/components/KartuKonsultasiTable";
import { KartuKonsultasiEditDialog } from "@/features/kartu-konsultasi/components/KartuKonsultasiEditDialog";
import {
  KartuKonsultasi,
  KartuKonsultasiFilters,
  KartuKonsultasiEditFormData,
} from "@/features/kartu-konsultasi/types";

// ==================
// DUMMY DATA
// ==================

const DUMMY_KARTU_KONSULTASI: KartuKonsultasi[] = [
  {
    idTugasAkhirBimbingan: 1,
    idJudulTugasAkhir: 101,
    idDosen: 1,
    tanggal: "2024-11-01",
    materi: "Review proposal penelitian dan identifikasi variabel yang akan digunakan",
    saran: "Perlu tambahkan referensi jurnal internasional terbaru",
    namaMahasiswa: "Ahmad Pratama",
    nim: "240101001",
    judul: "Implementasi Machine Learning untuk Prediksi Cuaca di Indonesia",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-11-01T00:00:00",
    updatedAt: "2024-11-01T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 2,
    idJudulTugasAkhir: 102,
    idDosen: 1,
    tanggal: "2024-11-05",
    materi: "Diskusi mengenai metodologi penelitian dan pengumpulan data",
    saran: "Pertimbangkan menggunakan kuesioner online untuk data primer",
    namaMahasiswa: "Sarah Wijaya",
    nim: "240101002",
    judul: "Analisis Pengaruh Media Sosial terhadap Perilaku Konsumen Gen Z",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-11-05T00:00:00",
    updatedAt: "2024-11-05T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 3,
    idJudulTugasAkhir: 101,
    idDosen: 1,
    tanggal: "2024-11-10",
    materi: "Review draft bab pendahuluan dan perumusan masalah",
    saran: "Masalah penelitian sudah jelas, lanjut ke bab kajian pustaka",
    namaMahasiswa: "Ahmad Pratama",
    nim: "240101001",
    judul: "Implementasi Machine Learning untuk Prediksi Cuaca di Indonesia",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-11-10T00:00:00",
    updatedAt: "2024-11-10T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 4,
    idJudulTugasAkhir: 103,
    idDosen: 1,
    tanggal: "2024-11-12",
    materi: "Evaluasi desain aplikasi dan arsitektur sistem",
    saran: "Gunakan pendekatan microservices untuk skalabilitas",
    namaMahasiswa: "Dewi Lestari",
    nim: "240101004",
    judul: "Optimasi Supply Chain dengan Teknologi IoT pada Industri Manufaktur",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-11-12T00:00:00",
    updatedAt: "2024-11-12T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 5,
    idJudulTugasAkhir: 102,
    idDosen: 1,
    tanggal: "2024-11-15",
    materi: "Review hasil analisis data dan interpretasi",
    saran: "Tambahkan visualisasi data yang lebih informatif",
    namaMahasiswa: "Sarah Wijaya",
    nim: "240101002",
    judul: "Analisis Pengaruh Media Sosial terhadap Perilaku Konsumen Gen Z",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-11-15T00:00:00",
    updatedAt: "2024-11-15T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 6,
    idJudulTugasAkhir: 104,
    idDosen: 1,
    tanggal: "2024-11-18",
    materi: "Diskusi mengenai algoritma enkripsi yang akan digunakan",
    saran: "Pertimbangkan AES-256 untuk standar keamanan",
    namaMahasiswa: "Eko Prasetyo",
    nim: "240101005",
    judul: "Studi Komparatif Algoritma Enkripsi untuk Keamanan Data Perbankan",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-11-18T00:00:00",
    updatedAt: "2024-11-18T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 7,
    idJudulTugasAkhir: 105,
    idDosen: 1,
    tanggal: "2024-11-20",
    materi: "Review desain UI/UX aplikasi e-learning",
    saran: "Fokus pada kemudahan penggunaan untuk anak SD",
    namaMahasiswa: "Fitri Handayani",
    nim: "240101006",
    judul: "Analisis Sentimen Netizen terhadap Kebijakan Pemerintah menggunakan NLP",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-11-20T00:00:00",
    updatedAt: "2024-11-20T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 8,
    idJudulTugasAkhir: 101,
    idDosen: 1,
    tanggal: "2024-11-22",
    materi: "Review draft bab metode penelitian",
    saran: "Langkah-langkah penelitian sudah sistematis",
    namaMahasiswa: "Ahmad Pratama",
    nim: "240101001",
    judul: "Implementasi Machine Learning untuk Prediksi Cuaca di Indonesia",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-11-22T00:00:00",
    updatedAt: "2024-11-22T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 9,
    idJudulTugasAkhir: 106,
    idDosen: 1,
    tanggal: "2024-11-25",
    materi: "Diskusi implementasi sistem informasi manajemen RS",
    saran: "Pastikan integrasi dengan sistem BPJS",
    namaMahasiswa: "Gunawan Putra",
    nim: "240101007",
    judul: "Pembuatan Sistem Informasi Manajemen Rumah Sakit Berbasis Web",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-11-25T00:00:00",
    updatedAt: "2024-11-25T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 10,
    idJudulTugasAkhir: 103,
    idDosen: 1,
    tanggal: "2024-11-28",
    materi: "Review implementasi IoT pada sistem",
    saran: "Uji coba sensor di lingkungan nyata",
    namaMahasiswa: "Dewi Lestari",
    nim: "240101004",
    judul: "Optimasi Supply Chain dengan Teknologi IoT pada Industri Manufaktur",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-11-28T00:00:00",
    updatedAt: "2024-11-28T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 11,
    idJudulTugasAkhir: 107,
    idDosen: 1,
    tanggal: "2024-12-01",
    materi: "Evaluasi efektivitas kampanye digital marketing",
    saran: "Kumpulkan data ROI dari berbagai channel",
    namaMahasiswa: "Hesti Kusuma",
    nim: "240101008",
    judul: "Evaluasi Efektivitas Digital Marketing pada UMKM Indonesia",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-12-01T00:00:00",
    updatedAt: "2024-12-01T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 12,
    idJudulTugasAkhir: 108,
    idDosen: 1,
    tanggal: "2024-12-03",
    materi: "Review konsep blockchain untuk pemilu digital",
    saran: "Pertimbangkan aspek keamanan dan privasi",
    namaMahasiswa: "Indra Wijaya",
    nim: "240101009",
    judul: "Implementasi Blockchain untuk Transparansi Pemilu Digital",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-12-03T00:00:00",
    updatedAt: "2024-12-03T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 13,
    idJudulTugasAkhir: 109,
    idDosen: 1,
    tanggal: "2024-12-05",
    materi: "Desain chatbot dan pemilihan model NLP",
    saran: "Gunakan pre-trained model untuk efisiensi",
    namaMahasiswa: "Joko Anwar",
    nim: "240101010",
    judul: "Pengembangan Chatbot dengan NLP untuk Layanan Pelanggan",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-12-05T00:00:00",
    updatedAt: "2024-12-05T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 14,
    idJudulTugasAkhir: 110,
    idDosen: 1,
    tanggal: "2024-12-08",
    materi: "Analisis dampak remote work menggunakan kuantitatif",
    saran: "Gunakan metodologi survey yang tervalidasi",
    namaMahasiswa: "Kartika Sari",
    nim: "240101011",
    judul: "Analisis Dampak Remote Work terhadap Produktivitas Karyawan",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-12-08T00:00:00",
    updatedAt: "2024-12-08T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 15,
    idJudulTugasAkhir: 111,
    idDosen: 1,
    tanggal: "2024-12-10",
    materi: "Optimasi query PostgreSQL untuk big data",
    saran: "Pertimbangkan indexing dan partitioning",
    namaMahasiswa: "Lukman Hakim",
    nim: "240101012",
    judul: "Optimasi Database PostgreSQL untuk Big Data Analytics",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-12-10T00:00:00",
    updatedAt: "2024-12-10T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 16,
    idJudulTugasAkhir: 112,
    idDosen: 1,
    tanggal: "2024-12-12",
    materi: "Review konsep game edukatif untuk anak usia dini",
    saran: "Pastikan konten sesuai kurikulum PAUD",
    namaMahasiswa: "Maya Putri",
    nim: "240101013",
    judul: "Pembuatan Game Edukatif untuk Pembelajaran Anak Usia Dini",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-12-12T00:00:00",
    updatedAt: "2024-12-12T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 17,
    idJudulTugasAkhir: 113,
    idDosen: 1,
    tanggal: "2024-12-15",
    materi: "Evaluasi mekanisme security pada perbankan online",
    saran: "Lakukan penetration test yang komprehensif",
    namaMahasiswa: "Nugroho Pratama",
    nim: "240101014",
    judul: "Analisis Cyber Security pada Sistem Perbankan Online",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-12-15T00:00:00",
    updatedAt: "2024-12-15T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 18,
    idJudulTugasAkhir: 114,
    idDosen: 1,
    tanggal: "2024-12-18",
    materi: "Implementasi smart home dengan sensor IoT",
    saran: "Gunakan protokol MQTT untuk komunikasi",
    namaMahasiswa: "Olivia Wibowo",
    nim: "240101015",
    judul: "Implementasi IoT untuk Smart Home Management System",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-12-18T00:00:00",
    updatedAt: "2024-12-18T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 19,
    idJudulTugasAkhir: 115,
    idDosen: 1,
    tanggal: "2024-12-20",
    materi: "Review sistem deteksi dini banjir",
    saran: "Integrasikan dengan BMKG untuk data cuaca",
    namaMahasiswa: "Putri Ayu",
    nim: "240101016",
    judul: "Pengembangan Sistem Deteksi Dini Banjir dengan Sensor IoT",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-12-20T00:00:00",
    updatedAt: "2024-12-20T00:00:00",
  },
  {
    idTugasAkhirBimbingan: 20,
    idJudulTugasAkhir: 116,
    idDosen: 1,
    tanggal: "2024-12-22",
    materi: "Analisis algoritma sorting untuk big data",
    saran: "Bandingkan dengan algoritma modern lain",
    namaMahasiswa: "Rahmat Hidayat",
    nim: "240101017",
    judul: "Analisis Kinerja Algoritma Sorting pada Big Data",
    namaDosen: "Dr. Budi Santoso",
    createdAt: "2024-12-22T00:00:00",
    updatedAt: "2024-12-22T00:00:00",
  },
];

const DUMMY_JUDUL_LIST = [
  { id: 101, namaMahasiswa: "Ahmad Pratama", judul: "Implementasi Machine Learning untuk Prediksi Cuaca di Indonesia" },
  { id: 102, namaMahasiswa: "Sarah Wijaya", judul: "Analisis Pengaruh Media Sosial terhadap Perilaku Konsumen Gen Z" },
  { id: 103, namaMahasiswa: "Dewi Lestari", judul: "Optimasi Supply Chain dengan Teknologi IoT pada Industri Manufaktur" },
  { id: 104, namaMahasiswa: "Eko Prasetyo", judul: "Studi Komparatif Algoritma Enkripsi untuk Keamanan Data Perbankan" },
  { id: 105, namaMahasiswa: "Fitri Handayani", judul: "Analisis Sentimen Netizen terhadap Kebijakan Pemerintah menggunakan NLP" },
  { id: 106, namaMahasiswa: "Gunawan Putra", judul: "Pembuatan Sistem Informasi Manajemen Rumah Sakit Berbasis Web" },
  { id: 107, namaMahasiswa: "Hesti Kusuma", judul: "Evaluasi Efektivitas Digital Marketing pada UMKM Indonesia" },
  { id: 108, namaMahasiswa: "Indra Wijaya", judul: "Implementasi Blockchain untuk Transparansi Pemilu Digital" },
  { id: 109, namaMahasiswa: "Joko Anwar", judul: "Pengembangan Chatbot dengan NLP untuk Layanan Pelanggan" },
  { id: 110, namaMahasiswa: "Kartika Sari", judul: "Analisis Dampak Remote Work terhadap Produktivitas Karyawan" },
  { id: 111, namaMahasiswa: "Lukman Hakim", judul: "Optimasi Database PostgreSQL untuk Big Data Analytics" },
  { id: 112, namaMahasiswa: "Maya Putri", judul: "Pembuatan Game Edukatif untuk Pembelajaran Anak Usia Dini" },
  { id: 113, namaMahasiswa: "Nugroho Pratama", judul: "Analisis Cyber Security pada Sistem Perbankan Online" },
  { id: 114, namaMahasiswa: "Olivia Wibowo", judul: "Implementasi IoT untuk Smart Home Management System" },
  { id: 115, namaMahasiswa: "Putri Ayu", judul: "Pengembangan Sistem Deteksi Dini Banjir dengan Sensor IoT" },
  { id: 116, namaMahasiswa: "Rahmat Hidayat", judul: "Analisis Kinerja Algoritma Sorting pada Big Data" },
];

// ==================
// MAIN PAGE COMPONENT
// ==================

export default function KartuKonsultasiPage() {
  const qc = useQueryClient();
  const [filters, setFilters] = useState<KartuKonsultasiFilters>({
    search: "",
    judulId: "all",
  });
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedKartu, setSelectedKartu] = useState<KartuKonsultasi | null>(null);
  const [formData, setFormData] = useState<KartuKonsultasiEditFormData>({
    tanggal: "",
    materi: "",
    saran: "",
  });

  // Fetch judul list
  const { data: judulList = [] } = useQuery({
    queryKey: ["judul-saya"],
    queryFn: async () => {
      const res = await dosenTugasAkhirService.getJudulSaya();
      return res.data || [];
    },
  });

  // Fetch kartu konsultasi
  const { data: kartuKonsultasiData = [], isLoading } = useKartuKonsultasi();

  // Use dummy data if API returns empty or for demonstration
  const kartuKonsultasi: KartuKonsultasi[] = kartuKonsultasiData.length > 0
    ? kartuKonsultasiData
    : DUMMY_KARTU_KONSULTASI;

  // Use dummy judul list if API returns empty
  const judulOptions = judulList.length > 0
    ? judulList.map((j: any) => ({
        id: j.idTugasAkhirJudul,
        namaMahasiswa: j.namaMahasiswa,
        judul: j.judul,
      }))
    : DUMMY_JUDUL_LIST;

  // Filter data
  const filteredKartu = kartuKonsultasi.filter((kartu) => {
    const matchesSearch =
      filters.search === "" ||
      kartu.namaMahasiswa?.toLowerCase().includes(filters.search.toLowerCase()) ||
      kartu.nim?.toLowerCase().includes(filters.search.toLowerCase()) ||
      kartu.judul?.toLowerCase().includes(filters.search.toLowerCase());
    const matchesJudul = filters.judulId === "all" || kartu.idJudulTugasAkhir.toString() === filters.judulId;
    return matchesSearch && matchesJudul;
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: async (payload: { id: number; data: KartuKonsultasiEditFormData }) => {
      return dosenTugasAkhirService.updateKartuKonsultasi(payload.id, payload.data);
    },
    onSuccess: () => {
      toast.success("Berhasil memperbarui kartu bimbingan");
      qc.invalidateQueries({ queryKey: ["kartu-konsultasi"] });
      setIsEditModalOpen(false);
      setSelectedKartu(null);
      setFormData({ tanggal: "", materi: "", saran: "" });
    },
    onError: () => {
      toast.error("Gagal memperbarui kartu bimbingan");
    },
  });

  // Handle edit
  const handleEdit = (kartu: KartuKonsultasi) => {
    setSelectedKartu(kartu);
    setFormData({
      tanggal: kartu.tanggal ? new Date(kartu.tanggal).toISOString().split("T")[0] : "",
      materi: kartu.materi || "",
      saran: kartu.saran || "",
    });
    setIsEditModalOpen(true);
  };

  // Handle update
  const handleUpdate = () => {
    if (!selectedKartu) return;
    if (!formData.tanggal || !formData.materi) {
      toast.error("Mohon lengkapi tanggal dan materi bimbingan");
      return;
    }
    updateMutation.mutate({
      id: selectedKartu.idTugasAkhirBimbingan,
      data: formData,
    });
  };

  // Sort by date (newest first)
  const sortedKartu = [...filteredKartu].sort(
    (a, b) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime()
  );

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Kartu Konsultasi
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <BookMarked size={12} />
                Portal Dosen
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400 mt-1">
              Kelola riwayat konsultasi bimbingan tugas akhir mahasiswa
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <KartuKonsultasiStats kartuKonsultasi={kartuKonsultasi} />

        {/* Filters Section */}
        <KartuKonsultasiFiltersComponent
          filters={filters}
          judulOptions={judulOptions}
          onFiltersChange={setFilters}
        />

        {/* Table Section */}
        <KartuKonsultasiTable
          kartuKonsultasi={sortedKartu}
          isLoading={isLoading}
          onEdit={handleEdit}
        />

        {/* Quick Action Card - Full Width */}
        <div className="bg-indigo-600 rounded-2xl p-6 text-white overflow-hidden relative group shadow-lg shadow-indigo-100">
          <div className="absolute -right-4 -bottom-4 w-full h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight">
                Butuh Bantuan Mengelola Kartu Konsultasi?
              </h3>
              <p className="text-[11px] text-indigo-100 opacity-80 leading-relaxed">
                Pastikan semua kartu konsultasi tercatat dengan baik. Hubungi IT
                support jika mengalami kendala dalam pengelolaan kartu
                konsultasi bimbingan.
              </p>
            </div>
            <button className="bg-white text-indigo-600 text-[10px] font-black px-6 py-3 rounded-xl hover:bg-yellow-400 hover:text-white transition-all transform active:scale-95 whitespace-nowrap shadow-xl shadow-indigo-900/10">
              KONTAK SUPPORT
            </button>
          </div>
        </div>
      </div>

      {/* Edit Dialog */}
      <KartuKonsultasiEditDialog
        open={isEditModalOpen}
        onOpenChange={setIsEditModalOpen}
        kartu={selectedKartu}
        formData={formData}
        onFormDataChange={setFormData}
        onSubmit={handleUpdate}
        isPending={updateMutation.isPending}
      />
    </div>
  );
}
