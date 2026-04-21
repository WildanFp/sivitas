import { Beasiswa, BeasiswaResponse } from "../types";

export const MOCK_DATA: Beasiswa[] = [
  {
    id: "1",
    title: "Beasiswa Unggulan Kemendikbud 2024",
    provider: "Kemendikbud Ristek",
    deadline: "2024-08-15",
    status: "Open",
    category: "Prestasi",
    description:
      "Program beasiswa untuk mendukung upaya peningkatan kualitas sumber daya manusia Indonesia yang dibiayai oleh Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi.",
    minSks: 144, // Total sks for S1 usually
    minIpk: 3.25,
    semesterStart: 3,
    semesterEnd: 8,
    registrationRequirement: [
      "KTP",
      "KK",
      "KTM",
      "LoA Unconditional / Surat Keterangan Aktif",
      "Transkrip Nilai",
      "Essay",
    ],
    startDate: "2024-08-01",
    endDate: "2024-08-15",
    isActive: true,
    organizer: "Puslapdik Kemendikbud",
  },
  {
    id: "2",
    title: "Djarum Beasiswa Plus 2024/2025",
    provider: "Djarum Foundation",
    deadline: "2024-05-30",
    status: "Closed",
    category: "Prestasi",
    description:
      "Program beasiswa merit-based yang diperuntukkan bagi mahasiswa berprestasi tinggi di Indonesia, dilengkapi dengan pelatihan soft skills.",
    minSks: 90,
    minIpk: 3.0,
    semesterStart: 4,
    semesterEnd: 6,
    registrationRequirement: [
      "Bukti Keanggotaan Organisasi",
      "Transkrip Nilai",
      "Surat Keterangan Aktif Kuliah",
      "KTP",
    ],
    startDate: "2024-03-20",
    endDate: "2024-05-30",
    isActive: false,
    organizer: "Djarum Foundation",
  },
  {
    id: "3",
    title: "Beasiswa Bank Indonesia",
    provider: "Bank Indonesia",
    deadline: "2024-12-01",
    status: "Coming Soon",
    category: "Bantuan",
    description:
      "Beasiswa yang diberikan oleh Bank Indonesia bagi mahasiswa jenjang sarjana (S1) di berbagai Perguruan Tinggi Negeri (PTN) dan Perguruan Tinggi Swasta (PTS).",
    minSks: 40,
    minIpk: 3.0,
    semesterStart: 3,
    semesterEnd: 7,
    registrationRequirement: [
      "Surat Keterangan Tidak Mampu (SKTM)",
      "Transkrip Nilai",
      "Resume / CV",
      "Surat Motivasi",
    ],
    startDate: "2024-11-01",
    endDate: "2024-12-01",
    isActive: false,
    organizer: "Generasi Baru Indonesia (GenBI)",
  },
  {
    id: "4",
    title: "LPDP Reguler 2024 Tahap 2",
    provider: "LPDP Kemenkeu",
    deadline: "2024-07-20",
    status: "Open",
    category: "Ikatan Dinas",
    description:
      "Beasiswa jenjang Magister dan Doktor yang diperuntukkan bagi Warga Negara Indonesia melalui mekanisme dan prosedur yang ditetapkan LPDP.",
    minSks: 0,
    minIpk: 3.0,
    semesterStart: 0,
    semesterEnd: 0,
    registrationRequirement: [
      "Ijazah S1/D4",
      "Transkrip Nilai",
      "Sertifikat Bahasa Asing (TOEFL/IELTS)",
      "Surat Rekomendasi",
    ],
    startDate: "2024-06-11",
    endDate: "2024-07-20",
    isActive: true,
    organizer: "LPDP",
  },
  {
    id: "5",
    title: "Tanoto Foundation Scholarship",
    provider: "Tanoto Foundation",
    deadline: "2024-10-15",
    status: "Coming Soon",
    category: "Prestasi",
    description:
      "Program beasiswa kepemimpinan yang ditujukan kepada mahasiswa berprestasi yang memiliki kendala finansial.",
    minSks: 0,
    minIpk: 3.25,
    semesterStart: 1,
    semesterEnd: 2,
    registrationRequirement: [
      "Slip Gaji Orang Tua",
      "Transkrip Nilai",
      "KTP",
      "KK",
    ],
    startDate: "2024-09-01",
    endDate: "2024-10-15",
    isActive: false,
    organizer: "Tanoto Foundation",
  },
];

export const beasiswaService = {
  getBeasiswa: async (params?: any): Promise<BeasiswaResponse> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return {
      result: "success",
      detail: "Data fetched successfully",
      code: 200,
      data: MOCK_DATA,
    };
  },
};
