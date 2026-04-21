export type ThesisStatus =
  | "Dikirim"
  | "Menunggu Tinjauan"
  | "Diperlukan Revisi"
  | "Dikirim Ulang"
  | "Disetujui Pembimbing"
  | "Disetujui Akhir";

export interface RevisionHistory {
  version: number;
  timestamp: string;
  notes: string;
  fileName: string;
  status: ThesisStatus;
  feedback?: string;
}

export interface SupervisedStudent {
  id: string;
  name: string;
  researchArea: string;
  department: string;
  avatar: string;
  currentStatus: ThesisStatus;
  latestSubmissionDate: string;
  submissionNotes: string;
  fileName: string;
  revisionHistory: RevisionHistory[];
}

export const supervisedStudents: SupervisedStudent[] = [
  {
    id: "S201",
    name: "Alex Johnson",
    researchArea: "Pemrosesan Bahasa Alami dalam Kesehatan (NLP)",
    department: "Ilmu Komputer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    currentStatus: "Dikirim",
    latestSubmissionDate: "2024-01-25T14:30:00Z",
    submissionNotes:
      "Draf awal yang mencakup pendahuluan dan tinjauan pustaka.",
    fileName: "Thesis_Draft_V1_Johnson.pdf",
    revisionHistory: [
      {
        version: 1,
        timestamp: "2024-01-25T14:30:00Z",
        notes: "Initial draft covering the introduction and literature review.",
        fileName: "Thesis_Draft_V1_Johnson.pdf",
        status: "Dikirim",
      },
    ],
  },
  {
    id: "S202",
    name: "Samantha Lee",
    researchArea: "Blockchain untuk Transparansi Rantai Pasok",
    department: "Sistem Informasi",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Samantha",
    currentStatus: "Diperlukan Revisi",
    latestSubmissionDate: "2024-01-20T09:15:00Z",
    submissionNotes:
      "Menambahkan Bab 3: Metodologi dan memperbarui referensi Bab 2.",
    fileName: "Thesis_Methodology_V2_Lee.pdf",
    revisionHistory: [
      {
        version: 2,
        timestamp: "2024-01-20T09:15:00Z",
        notes: "Menambahkan Bab 3: Metodologi dan memperbarui referensi Bab 2.",
        fileName: "Thesis_Methodology_V2_Lee.pdf",
        status: "Diperlukan Revisi",
        feedback:
          "Bagian metodologi memerlukan detail lebih lanjut tentang teknik pengambilan sampel yang digunakan.",
      },
      {
        version: 1,
        timestamp: "2023-12-15T16:00:00Z",
        notes: "Proposal awal dan kerangka.",
        fileName: "Thesis_Proposal_Lee.pdf",
        status: "Dikirim",
      },
    ],
  },
  {
    id: "S203",
    name: "Michael Chen",
    researchArea: "Penetapan Harga Dinamis dalam E-commerce",
    department: "Sains Data",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    currentStatus: "Disetujui Pembimbing",
    latestSubmissionDate: "2024-01-18T11:45:00Z",
    submissionNotes: "Final compiled thesis for supervisor approval.",
    fileName: "Final_Thesis_MichaelChen.pdf",
    revisionHistory: [
      {
        version: 4,
        timestamp: "2024-01-18T11:45:00Z",
        notes: "Kompilasi skripsi akhir untuk persetujuan pembimbing.",
        fileName: "Final_Thesis_MichaelChen.pdf",
        status: "Disetujui Pembimbing",
      },
      {
        version: 3,
        timestamp: "2024-01-05T10:00:00Z",
        notes: "Bagian hasil yang direvisi.",
        fileName: "Thesis_Results_Refined_V3.pdf",
        status: "Dikirim",
      },
    ],
  },
  {
    id: "S204",
    name: "Priya Sharma",
    researchArea: "Protokol Kriptografi Kuantum",
    department: "Ilmu Komputer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    currentStatus: "Dikirim Ulang",
    latestSubmissionDate: "2024-01-24T15:20:00Z",
    submissionNotes:
      "Updated the cryptography protocol diagrams based on previous feedback.",
    fileName: "Thesis_Review_V3_Priya.pdf",
    revisionHistory: [
      {
        version: 3,
        timestamp: "2024-01-24T15:20:00Z",
        notes:
          "Memperbarui diagram protokol kriptografi berdasarkan masukan sebelumnya.",
        fileName: "Thesis_Review_V3_Priya.pdf",
        status: "Dikirim Ulang",
      },
      {
        version: 2,
        timestamp: "2024-01-10T14:00:00Z",
        notes: "Draf kedua mencakup pembaruan tinjauan pustaka.",
        fileName: "Thesis_Draft_V2_Priya.pdf",
        status: "Diperlukan Revisi",
        feedback:
          "Harap perbaiki diagram di halaman 42, diagram tersebut tumpang tindih dengan margin.",
      },
    ],
  },
  {
    id: "S205",
    name: "James Wilson",
    researchArea: "Keamanan Siber pada Perangkat IoT",
    department: "Ilmu Komputer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    currentStatus: "Disetujui Akhir",
    latestSubmissionDate: "2024-01-12T13:00:00Z",
    submissionNotes: "Final submission for library archiving.",
    fileName: "JamesWilson_FinalThesis_Archived.pdf",
    revisionHistory: [
      {
        version: 5,
        timestamp: "2024-01-12T13:00:00Z",
        notes: "Pengiriman akhir untuk pengarsipan perpustakaan.",
        fileName: "JamesWilson_FinalThesis_Archived.pdf",
        status: "Disetujui Akhir",
      },
    ],
  },
];

export const supervisionStats = [
  {
    label: "Menunggu Tinjauan",
    value: "02",
    color: "bg-orange-500",
    lightColor: "bg-orange-50",
    iconColor: "text-orange-600",
    icon: "Clock",
    metricLabel: "Hari Ini",
    description:
      "Pengajuan baru yang memerlukan perhatian fakultas dan masukan awal segera.",
    progressValue: 40,
    progressLabel: "Prioritas 40%",
  },
  {
    label: "Sedang Direvisi",
    value: "01",
    color: "bg-indigo-500",
    lightColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
    icon: "PenTool",
    metricLabel: "+12%",
    description:
      "Mahasiswa sedang mengerjakan revisi berdasarkan masukan pembimbing.",
    progressValue: 20,
    progressLabel: "Siklus Aktif",
  },
  {
    label: "Disetujui",
    value: "02",
    color: "bg-teal-500",
    lightColor: "bg-teal-50",
    iconColor: "text-teal-600",
    icon: "CheckCircle",
    metricLabel: "+1",
    description:
      "Revisi skripsi yang disetujui oleh pembimbing dan siap untuk tinjauan akhir.",
    progressValue: 85,
    progressLabel: "Tahap Akhir",
  },
  {
    label: "Total Mahasiswa",
    value: "05",
    color: "bg-slate-500",
    lightColor: "bg-slate-50",
    iconColor: "text-slate-600",
    icon: "Users",
    metricLabel: "Cap: 8",
    description:
      "Jumlah total mahasiswa yang saat ini ditugaskan untuk supervisi skripsi Anda.",
    progressValue: 62,
    progressLabel: "Beban: 5/8",
  },
];
