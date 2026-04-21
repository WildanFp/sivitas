import { BookOpen, FileText, Download, GraduationCap } from "lucide-react";

export interface Thesis {
  id: string;
  title: string;
  author: string;
  year: number;
  category: string;
  abstract: string;
  thumbnail?: string;
  downloads: number;
  views: number;
  advisor: string;
}

export interface LibraryCategory {
  id: string;
  name: string;
  icon: any;
  count: number;
  color: string;
}

export const libraryCategories: LibraryCategory[] = [
  { id: "all", name: "Semua", icon: BookOpen, count: 1240, color: "indigo" },
  {
    id: "ti",
    name: "Teknologi Informasi",
    icon: GraduationCap,
    count: 450,
    color: "blue",
  },
  {
    id: "dkv",
    name: "Desain Komunikasi Visual",
    icon: GraduationCap,
    count: 210,
    color: "pink",
  },
  {
    id: "manajemen",
    name: "Manajemen Bisnis",
    icon: GraduationCap,
    count: 320,
    color: "emerald",
  },
  {
    id: "hukum",
    name: "Ilmu Hukum",
    icon: GraduationCap,
    count: 180,
    color: "orange",
  },
  {
    id: "psikologi",
    name: "Psikologi",
    icon: GraduationCap,
    count: 80,
    color: "purple",
  },
  {
    id: "kedokteran",
    name: "Kedokteran",
    icon: GraduationCap,
    count: 120,
    color: "red",
  },
];

export const mockTheses: Thesis[] = [
  {
    id: "m1",
    title: "Analisis Faktor Riset Kardiovaskular pada Pasien Usia Muda",
    author: "Dr. Kevin Sanjaya",
    year: 2023,
    category: "Kedokteran",
    abstract:
      "Penelitian ini menginvestigasi peningkatan kasus penyakit jantung koroner pada populasi dewasa muda dan hubungannya dengan gaya hidup sedenter serta pola diet modern...",
    downloads: 340,
    views: 1200,
    advisor: "Prof. Dr. dr. Budi Setiawan, Sp.JP",
    thumbnail: "/assets/images/kardiovaskular.png",
  },
  {
    id: "m2",
    title: "Efektivitas Neuroplastisitas dalam Pemulihan Pasca Stroke Iskemik",
    author: "dr. Sarah Azhari",
    year: 2023,
    category: "Kedokteran",
    abstract:
      "Studi mendalam mengenai mekanisme pemulihan otak melalui stimulasi kognitif dan fisik intensif pada pasien stroke dalam fase rehabilitasi akut...",
    downloads: 215,
    views: 890,
    advisor: "Dr. dr. Anita Wijaya, Sp.S",
    thumbnail: "/assets/images/stroke-iskemik.png",
  },
  {
    id: "m3",
    title: "Peran Teknologi Robotik dalam Bedah Minimally Invasive",
    author: "dr. Dimas Pratama",
    year: 2022,
    category: "Kedokteran",
    abstract:
      "Evaluasi penggunaan sistem bedah Da Vinci dalam prosedur urologi kompleks dibandingkan dengan metode laparoskopi konvensional...",
    downloads: 180,
    views: 650,
    advisor: "Prof. dr. Hardian, Sp.B (K)",
    thumbnail: "/assets/images/robotik.png",
  },
  {
    id: "1",
    title: "Implementasi Machine Learning untuk Prediksi Kelulusan Mahasiswa",
    author: "Budi Santoso",
    year: 2023,
    category: "Teknologi Informasi",
    abstract:
      "Penelitian ini membahas tentang penggunaan algoritma Random Forest untuk memprediksi ketepatan waktu kelulusan mahasiswa berdasarkan data akademik tahun sebelumnya...",
    downloads: 125,
    views: 450,
    advisor: "Dr. Ir. Ahmad Hidayat",
    thumbnail: "/assets/images/machine-learning.png",
  },
  {
    id: "2",
    title:
      "Analisis Strategi Digital Marketing Dalam Meningkatkan Brand Awareness UMKM",
    author: "Siti Aminah",
    year: 2022,
    category: "Manajemen Bisnis",
    abstract:
      "Studi ini mengevaluasi efektivitas penggunaan platform media sosial Instagram dan TikTok dalam kampanye digital marketing untuk pelaku usaha mikro, kecil, dan menengah...",
    downloads: 89,
    views: 310,
    advisor: "Prof. Dr. Maria Ulfa",
    thumbnail: "/assets/images/digital-marketing.png",
  },
  {
    id: "3",
    title: "Perancangan Antarmuka Aplikasi Edukasi Berbasis Gamifikasi",
    author: "Andi Wijaya",
    year: 2023,
    category: "Desain Komunikasi Visual",
    abstract:
      "Proyek ini berfokus pada desain user interface dan user experience untuk aplikasi belajar bahasa daerah yang mengintegrasikan elemen game untuk meningkatkan motivasi pengguna...",
    downloads: 210,
    views: 580,
    advisor: "Drs. Eko Prasetyo, M.Sn",
    thumbnail: "/assets/images/gamifikasi.png",
  },
  {
    id: "4",
    title:
      "Tinjauan Yuridis Terhadap Perlindungan Data Pribadi Pengguna E-Commerce",
    author: "Rina Kartika",
    year: 2021,
    category: "Ilmu Hukum",
    abstract:
      "Skripsi ini menganalisis regulasi perlindungan data pribadi di Indonesia dalam konteks transaksi elektronik di platform marketplace internasional...",
    downloads: 45,
    views: 220,
    advisor: "Dr. Bambang Sutedjo, S.H., M.H.",
    thumbnail: "/assets/images/e-commerce.png",
  },
  {
    id: "5",
    title: "Sistem Informasi Geografis Pemetaan Lokasi Fasilitas Kesehatan",
    author: "Fajar Nugraha",
    year: 2022,
    category: "Teknologi Informasi",
    abstract:
      "Pengembangan sistem berbasis web yang memetakan persebaran rumah sakit dan puskesmas di wilayah Jabodetabek menggunakan integrasi Google Maps API...",
    downloads: 156,
    views: 400,
    advisor: "Sari Wahyuni, M.T.",
    thumbnail: "/assets/images/geografis.png",
  },
  {
    id: "6",
    title: "Pengaruh Lingkungan Kerja Terhadap Produktivitas Karyawan Remote",
    author: "Dewi Lestari",
    year: 2023,
    category: "Manajemen Bisnis",
    abstract:
      "Penelitian kuantitatif yang mengkaji hubungan antara faktor ergonomi rumah dan dukungan teknologi terhadap performa kerja pegawai selama masa transisi pandemi...",
    downloads: 112,
    views: 380,
    advisor: "Dr. Robertus Susanto",
    thumbnail: "/assets/images/remote.png",
  },
];

export const libraryStats = [
  { label: "Total Koleksi", value: "1,240", icon: BookOpen, color: "indigo" },
  { label: "Total Unduhan", value: "24.5k", icon: Download, color: "blue" },
  { label: "Dilihat", value: "128k", icon: FileText, color: "emerald" },
  {
    label: "Mahasiswa Aktif",
    value: "5.2k",
    icon: GraduationCap,
    color: "orange",
  },
];
