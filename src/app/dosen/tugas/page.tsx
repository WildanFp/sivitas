"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BookMarked } from "lucide-react";
import axiosInstance from "@/services/axiosInstance";
import { toast } from "sonner";
import { TugasStats } from "@/features/tugas/components/TugasStats";
import { TugasFilters as TugasFiltersComponent } from "@/features/tugas/components/TugasFilters";
import { TugasTable } from "@/features/tugas/components/TugasTable";
import { TugasDetail } from "@/features/tugas/components/TugasDetail";
import { TugasDosen, TugasFilters } from "@/features/tugas/types";

// ==================
// API SERVICE
// ==================

const BASE = "/akademik/dosen/list-tugas-v2";

interface PaginatedResponse {
  data: TugasDosen[];
  total: number;
  totalPage: number;
  page: number;
  limit: number;
}

const tugasDosenService = {
  getTugas: async (params?: any): Promise<PaginatedResponse> => {
    const { data } = await axiosInstance.get(BASE, { params });
    return data;
  },
};

// ==================
// DUMMY DATA
// ==================

const DUMMY_TUGAS: TugasDosen[] = [
  {
    idBloktugas: "TUG001",
    idJadwal: 1,
    deskripsiTugas: "Buatlah makalah tentang konsep dasar Algoritma dan Struktur Data beserta contoh implementasinya dalam bahasa pemrograman pilihan.",
    linkFile: "files/tugas-algoritma.pdf",
    kategoriTugasproject: 1,
    idJenistugas: 1,
    bobot: 10,
    targetSelesai: "2024-12-05",
    jamTargetSelesai: "23:59",
    adakelompok: 1,
    adapresentasi: 0,
    topikKuliah: "Konsep Dasar Algoritma dan Struktur Data",
    kodeKelas: "IF-221",
    jenisTugas: "Kelompok",
    idBlok: "BLOK1",
    namaDosen: "Dr. Budi Santoso",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-11-20T00:00:00",
    updatedAt: "2024-11-20T00:00:00",
  },
  {
    idBloktugas: "TUG002",
    idJadwal: 2,
    deskripsiTugas: "Implementasikan sistem manajemen stok sederhana menggunakan database dengan fitur CRUD dan laporan bulanan.",
    linkFile: "files/tugas-sistem-informasi.pdf",
    kategoriTugasproject: 2,
    idJenistugas: 2,
    bobot: 15,
    targetSelesai: "2024-12-08",
    jamTargetSelesai: "23:59",
    adakelompok: 1,
    adapresentasi: 1,
    topikKuliah: "Sistem Informasi Manajemen",
    kodeKelas: "SI-301",
    jenisTugas: "Project",
    idBlok: "BLOK1",
    namaDosen: "Dr. Sarah Wijaya",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-11-22T00:00:00",
    updatedAt: "2024-11-22T00:00:00",
  },
  {
    idBloktugas: "TUG003",
    idJadwal: 3,
    deskripsiTugas: "Analisis dan desain jaringan komputer untuk kampus dengan menggunakan Cisco Packet Tracer.",
    linkFile: "files/tugas-jaringan.pdf",
    kategoriTugasproject: 1,
    idJenistugas: 3,
    bobot: 12,
    targetSelesai: "2024-12-10",
    jamTargetSelesai: "23:59",
    adakelompok: 1,
    adapresentasi: 1,
    topikKuliah: "Jaringan Komputer Lanjut",
    kodeKelas: "TI-401",
    jenisTugas: "Kelompok",
    idBlok: "BLOK1",
    namaDosen: "Ir. Ahmad Pratama",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-11-25T00:00:00",
    updatedAt: "2024-11-25T00:00:00",
  },
  {
    idBloktugas: "TUG004",
    idJadwal: 4,
    deskripsiTugas: "Buatlah aplikasi mobile sederhana menggunakan React Native dengan fitur login dan dashboard.",
    linkFile: "files/tugas-mobile-app.pdf",
    kategoriTugasproject: 2,
    idJenistugas: 2,
    bobot: 20,
    targetSelesai: "2024-12-12",
    jamTargetSelesai: "23:59",
    adakelompok: 1,
    adapresentasi: 1,
    topikKuliah: "Pengembangan Aplikasi Mobile",
    kodeKelas: "IF-321",
    jenisTugas: "Project",
    idBlok: "BLOK1",
    namaDosen: "Dr. Dewi Lestari",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-11-28T00:00:00",
    updatedAt: "2024-11-28T00:00:00",
  },
  {
    idBloktugas: "TUG005",
    idJadwal: 5,
    deskripsiTugas: "Analisis dataset penjualan dan buatlah visualisasi data menggunakan Python dengan library matplotlib dan seaborn.",
    linkFile: "files/tugas-data-science.pdf",
    kategoriTugasproject: 1,
    idJenistugas: 1,
    bobot: 15,
    targetSelesai: "2024-12-15",
    jamTargetSelesai: "23:59",
    adakelompok: 0,
    adapresentasi: 1,
    topikKuliah: "Data Science dan Machine Learning",
    kodeKelas: "IF-411",
    jenisTugas: "Individu",
    idBlok: "BLOK1",
    namaDosen: "Dr. Eko Prasetyo",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-12-01T00:00:00",
    updatedAt: "2024-12-01T00:00:00",
  },
  {
    idBloktugas: "TUG006",
    idJadwal: 6,
    deskripsiTugas: "Implementasikan algoritma kriptografi modern seperti AES dan RSA dengan bahasa Python atau Java.",
    linkFile: "files/tugas-kriptografi.pdf",
    kategoriTugasproject: 1,
    idJenistugas: 1,
    bobot: 18,
    targetSelesai: "2024-12-18",
    jamTargetSelesai: "23:59",
    adakelompok: 0,
    adapresentasi: 0,
    topikKuliah: "Keamanan Sistem Informasi",
    kodeKelas: "SI-401",
    jenisTugas: "Individu",
    idBlok: "BLOK1",
    namaDosen: "Ir. Fitri Handayani",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-12-03T00:00:00",
    updatedAt: "2024-12-03T00:00:00",
  },
  {
    idBloktugas: "TUG007",
    idJadwal: 7,
    deskripsiTugas: "Desain dan implementasikan RESTful API untuk e-commerce dengan Node.js dan Express, lengkap dengan dokumentasi.",
    linkFile: "files/tugas-rest-api.pdf",
    kategoriTugasproject: 2,
    idJenistugas: 2,
    bobot: 25,
    targetSelesai: "2024-12-20",
    jamTargetSelesai: "23:59",
    adakelompok: 1,
    adapresentasi: 1,
    topikKuliah: "Web Services dan API",
    kodeKelas: "TI-402",
    jenisTugas: "Project",
    idBlok: "BLOK1",
    namaDosen: "Dr. Gunawan Putra",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-12-05T00:00:00",
    updatedAt: "2024-12-05T00:00:00",
  },
  {
    idBloktugas: "TUG008",
    idJadwal: 8,
    deskripsiTugas: "Analisis user experience dari aplikasi e-learning dan buatlah rekomendasi perbaikan.",
    linkFile: "files/tugas-ux-design.pdf",
    kategoriTugasproject: 1,
    idJenistugas: 1,
    bobot: 10,
    targetSelesai: "2024-12-22",
    jamTargetSelesai: "23:59",
    adakelompok: 1,
    adapresentasi: 1,
    topikKuliah: "User Interface and Experience",
    kodeKelas: "IF-331",
    jenisTugas: "Kelompok",
    idBlok: "BLOK1",
    namaDosen: "Dr. Hesti Kusuma",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-12-08T00:00:00",
    updatedAt: "2024-12-08T00:00:00",
  },
  {
    idBloktugas: "TUG009",
    idJadwal: 9,
    deskripsiTugas: "Implementasikan sistem deteksi spam email menggunakan Machine Learning dengan dataset spam-ham.",
    linkFile: "files/tugas-spam-detection.pdf",
    kategoriTugasproject: 1,
    idJenistugas: 1,
    bobot: 15,
    targetSelesai: "2024-12-25",
    jamTargetSelesai: "23:59",
    adakelompok: 0,
    adapresentasi: 0,
    topikKuliah: "Natural Language Processing",
    kodeKelas: "IF-421",
    jenisTugas: "Individu",
    idBlok: "BLOK1",
    namaDosen: "Ir. Indra Wijaya",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-12-10T00:00:00",
    updatedAt: "2024-12-10T00:00:00",
  },
  {
    idBloktugas: "TUG010",
    idJadwal: 10,
    deskripsiTugas: "Analisis performa database dengan menggunakan berbagai teknik indexing dan query optimization.",
    linkFile: "files/tugas-database.pdf",
    kategoriTugasproject: 1,
    idJenistugas: 1,
    bobot: 12,
    targetSelesai: "2024-12-28",
    jamTargetSelesai: "23:59",
    adakelompok: 0,
    adapresentasi: 1,
    topikKuliah: "Advanced Database Systems",
    kodeKelas: "SI-402",
    jenisTugas: "Individu",
    idBlok: "BLOK1",
    namaDosen: "Dr. Joko Anwar",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-12-12T00:00:00",
    updatedAt: "2024-12-12T00:00:00",
  },
  {
    idBloktugas: "TUG011",
    idJadwal: 11,
    deskripsiTugas: "Implementasikan sistem recommendation sederhana menggunakan collaborative filtering untuk sistem e-commerce.",
    linkFile: "files/tugas-recommendation.pdf",
    kategoriTugasproject: 2,
    idJenistugas: 2,
    bobot: 20,
    targetSelesai: "2025-01-05",
    jamTargetSelesai: "23:59",
    adakelompok: 1,
    adapresentasi: 1,
    topikKuliah: "Recommender Systems",
    kodeKelas: "IF-431",
    jenisTugas: "Project",
    idBlok: "BLOK2",
    namaDosen: "Dr. Kartika Sari",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-12-15T00:00:00",
    updatedAt: "2024-12-15T00:00:00",
  },
  {
    idBloktugas: "TUG012",
    idJadwal: 12,
    deskripsiTugas: "Analisis dampak AI terhadap industri dan buatlah paper tentang etika AI.",
    linkFile: "files/tugas-ai-ethics.pdf",
    kategoriTugasproject: 1,
    idJenistugas: 1,
    bobot: 15,
    targetSelesai: "2025-01-08",
    jamTargetSelesai: "23:59",
    adakelompok: 0,
    adapresentasi: 1,
    topikKuliah: "Artificial Intelligence Ethics",
    kodeKelas: "IF-441",
    jenisTugas: "Individu",
    idBlok: "BLOK2",
    namaDosen: "Ir. Lukman Hakim",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-12-18T00:00:00",
    updatedAt: "2024-12-18T00:00:00",
  },
  {
    idBloktugas: "TUG013",
    idJadwal: 13,
    deskripsiTugas: "Implementasikan sistem IoT untuk monitoring kelembaban dan suhu ruangan dengan dashboard real-time.",
    linkFile: "files/tugas-iot-monitoring.pdf",
    kategoriTugasproject: 2,
    idJenistugas: 2,
    bobot: 25,
    targetSelesai: "2025-01-10",
    jamTargetSelesai: "23:59",
    adakelompok: 1,
    adapresentasi: 1,
    topikKuliah: "Internet of Things Applications",
    kodeKelas: "TI-403",
    jenisTugas: "Project",
    idBlok: "BLOK2",
    namaDosen: "Dr. Maya Putri",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-12-20T00:00:00",
    updatedAt: "2024-12-20T00:00:00",
  },
  {
    idBloktugas: "TUG014",
    idJadwal: 14,
    deskripsiTugas: "Analisis serangan cyber security dan buatlah laporan mitigasi untuk setiap serangan.",
    linkFile: "files/tugas-cyber-security.pdf",
    kategoriTugasproject: 1,
    idJenistugas: 1,
    bobot: 18,
    targetSelesai: "2025-01-12",
    jamTargetSelesai: "23:59",
    adakelompok: 1,
    adapresentasi: 0,
    topikKuliah: "Cyber Threat Intelligence",
    kodeKelas: "SI-403",
    jenisTugas: "Kelompok",
    idBlok: "BLOK2",
    namaDosen: "Ir. Nugroho Pratama",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-12-22T00:00:00",
    updatedAt: "2024-12-22T00:00:00",
  },
  {
    idBloktugas: "TUG015",
    idJadwal: 15,
    deskripsiTugas: "Implementasikan smart contract sederhana menggunakan Solidity untuk sistem voting.",
    linkFile: "files/tugas-blockchain.pdf",
    kategoriTugasproject: 1,
    idJenistugas: 1,
    bobot: 20,
    targetSelesai: "2025-01-15",
    jamTargetSelesai: "23:59",
    adakelompok: 0,
    adapresentasi: 1,
    topikKuliah: "Blockchain Development",
    kodeKelas: "IF-451",
    jenisTugas: "Individu",
    idBlok: "BLOK2",
    namaDosen: "Dr. Olivia Wibowo",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2024-12-25T00:00:00",
    updatedAt: "2024-12-25T00:00:00",
  },
  {
    idBloktugas: "TUG016",
    idJadwal: 16,
    deskripsiTugas: "Implementasikan sistem e-voting dengan verifikasi dua faktor dan audit trail.",
    linkFile: "files/tugas-e-voting.pdf",
    kategoriTugasproject: 2,
    idJenistugas: 2,
    bobot: 30,
    targetSelesai: "2025-01-18",
    jamTargetSelesai: "23:59",
    adakelompok: 1,
    adapresentasi: 1,
    topikKuliah: "Secure Electronic Voting",
    kodeKelas: "TI-404",
    jenisTugas: "Project",
    idBlok: "BLOK2",
    namaDosen: "Dr. Putri Ayu",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2025-01-01T00:00:00",
    updatedAt: "2025-01-01T00:00:00",
  },
  {
    idBloktugas: "TUG017",
    idJadwal: 17,
    deskripsiTugas: "Analisis dan implementasikan algoritma sorting modern seperti Timsort dan Quicksort.",
    linkFile: "files/tugas-sorting-algorithms.pdf",
    kategoriTugasproject: 1,
    idJenistugas: 1,
    bobot: 12,
    targetSelesai: "2025-01-20",
    jamTargetSelesai: "23:59",
    adakelompok: 0,
    adapresentasi: 0,
    topikKuliah: "Advanced Algorithms",
    kodeKelas: "IF-461",
    jenisTugas: "Individu",
    idBlok: "BLOK2",
    namaDosen: "Ir. Rahmat Hidayat",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2025-01-03T00:00:00",
    updatedAt: "2025-01-03T00:00:00",
  },
  {
    idBloktugas: "TUG018",
    idJadwal: 18,
    deskripsiTugas: "Implementasikan cloud storage sederhana dengan fitur upload, download, dan sharing file.",
    linkFile: "files/tugas-cloud-storage.pdf",
    kategoriTugasproject: 2,
    idJenistugas: 2,
    bobot: 25,
    targetSelesai: "2025-01-22",
    jamTargetSelesai: "23:59",
    adakelompok: 1,
    adapresentasi: 1,
    topikKuliah: "Cloud Computing Services",
    kodeKelas: "TI-405",
    jenisTugas: "Project",
    idBlok: "BLOK2",
    namaDosen: "Dr. Siti Nurhaliza",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2025-01-05T00:00:00",
    updatedAt: "2025-01-05T00:00:00",
  },
  {
    idBloktugas: "TUG019",
    idJadwal: 19,
    deskripsiTugas: "Analisis kelemahan sistem autentikasi konvensional dan implementasikan biometric authentication.",
    linkFile: "files/tugas-biometric.pdf",
    kategoriTugasproject: 1,
    idJenistugas: 1,
    bobot: 15,
    targetSelesai: "2025-01-25",
    jamTargetSelesai: "23:59",
    adakelompok: 0,
    adapresentasi: 1,
    topikKuliah: "Biometric Security Systems",
    kodeKelas: "SI-404",
    jenisTugas: "Individu",
    idBlok: "BLOK2",
    namaDosen: "Ir. Agus Setiawan",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2025-01-08T00:00:00",
    updatedAt: "2025-01-08T00:00:00",
  },
  {
    idBloktugas: "TUG020",
    idJadwal: 20,
    deskripsiTugas: "Implementasikan sistem AR (Augmented Reality) untuk visualisasi benda 3D pada aplikasi mobile.",
    linkFile: "files/tugas-ar-application.pdf",
    kategoriTugasproject: 2,
    idJenistugas: 2,
    bobot: 30,
    targetSelesai: "2025-01-28",
    jamTargetSelesai: "23:59",
    adakelompok: 1,
    adapresentasi: 1,
    topikKuliah: "Augmented Reality Development",
    kodeKelas: "TI-406",
    jenisTugas: "Project",
    idBlok: "BLOK2",
    namaDosen: "Dr. Bambang Pamungkas",
    createdBy: "admin",
    updatedBy: "admin",
    createdAt: "2025-01-10T00:00:00",
    updatedAt: "2025-01-10T00:00:00",
  },
];

// ==================
// MAIN PAGE COMPONENT
// ==================

export default function TugasDosenPage() {
  const [filters, setFilters] = useState<TugasFilters>({
    search: "",
  });
  const [selectedTugas, setSelectedTugas] = useState<TugasDosen | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [pagination, setPagination] = useState({ page: 0, limit: 10 });

  // Fetch tugas data
  const { data, isLoading } = useQuery({
    queryKey: ["tugas-dosen", filters, pagination],
    queryFn: async () => {
      try {
        const params: any = {
          page: pagination.page,
          limit: pagination.limit,
        };
        if (filters.search) params.keyword = filters.search;
        const response = await tugasDosenService.getTugas(params);
        return response;
      } catch (error) {
        // Return dummy data if API fails
        return {
          data: DUMMY_TUGAS,
          total: DUMMY_TUGAS.length,
          totalPage: 2,
          page: pagination.page,
          limit: pagination.limit,
        };
      }
    },
  });

  // Use dummy data if API returns empty or for demonstration
  const tugasData = (data?.data?.length || 0) > 0 ? data : {
    data: DUMMY_TUGAS,
    total: DUMMY_TUGAS.length,
    totalPage: 2,
    page: pagination.page,
    limit: pagination.limit,
  } as PaginatedResponse;

  const tugasList = tugasData?.data || [];
  const total = tugasData?.total || 0;
  const totalPages = tugasData?.totalPage || 1;

  // Filter data (client-side)
  const filteredTugas = tugasList.filter((item) => {
    const searchLower = filters.search.toLowerCase();
    const matchesSearch =
      (item.topikKuliah || "").toLowerCase().includes(searchLower) ||
      (item.kodeKelas || "").toLowerCase().includes(searchLower) ||
      (item.namaDosen || "").toLowerCase().includes(searchLower);
    return matchesSearch;
  });

  // Handle view detail
  const handleViewDetail = (tugas: TugasDosen) => {
    setSelectedTugas(tugas);
    setIsDetailModalOpen(true);
  };

  // Handle download file
  const handleDownloadFile = (linkFile?: string) => {
    if (linkFile) {
      const url = linkFile.startsWith("http") ? linkFile : `/api/${linkFile}`;
      window.open(url, "_blank");
      toast.success("Mengunduh file tugas...");
    }
  };

  // Handle pagination
  const handlePageChange = (page: number) => {
    setPagination({ ...pagination, page });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Tugas Blok
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <BookMarked size={12} />
                Portal Dosen
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400 mt-1">
              Kelola dan monitor tugas blok mahasiswa
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <TugasStats tugas={tugasList} />

        {/* Filters Section */}
        <TugasFiltersComponent
          filters={filters}
          onFiltersChange={setFilters}
        />

        {/* Table Section */}
        <TugasTable
          tugas={filteredTugas}
          isLoading={isLoading}
          total={filteredTugas.length}
          pagination={{
            page: pagination.page,
            limit: pagination.limit,
            totalPage: Math.ceil(filteredTugas.length / pagination.limit),
          }}
          onPaginationChange={handlePageChange}
          onDetailClick={handleViewDetail}
        />

        {/* Quick Action Card - Full Width */}
        <div className="bg-indigo-600 rounded-2xl p-6 text-white overflow-hidden relative group shadow-lg shadow-indigo-100">
          <div className="absolute -right-4 -bottom-4 w-full h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-black mb-1 leading-tight">
                Butuh Bantuan Mengelola Tugas Blok?
              </h3>
              <p className="text-[11px] text-indigo-100 opacity-80 leading-relaxed">
                Pastikan semua tugas tercatat dengan baik. Hubungi IT support jika
                mengalami kendala dalam pengelolaan tugas blok mahasiswa.
              </p>
            </div>
            <button className="bg-white text-indigo-600 text-[10px] font-black px-6 py-3 rounded-xl hover:bg-yellow-400 hover:text-white transition-all transform active:scale-95 whitespace-nowrap shadow-xl shadow-indigo-900/10">
              KONTAK SUPPORT
            </button>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <TugasDetail
        open={isDetailModalOpen}
        onOpenChange={setIsDetailModalOpen}
        tugas={selectedTugas}
        onDownload={handleDownloadFile}
      />
    </div>
  );
}
