export interface Student {
  id: string;
  name: string;
  researchArea: string;
  department: string;
  progress: number;
  advisor: string;
  avatar: string;
  status: string;
}

export const thesisStudents: Student[] = [
  {
    id: "S101",
    name: "Marcus Aurelius Jr.",
    researchArea: "Pembelajaran Mesin Terapan",
    department: "Ilmu Komputer",
    progress: 45,
    advisor: "David J. Malan",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
    status: "Sedang Berjalan",
  },
  {
    id: "S102",
    name: "Elena Gilbert",
    researchArea: "Algoritma Komputasi Kuantum",
    department: "Fisika Teoretis",
    progress: 10,
    advisor: "Belum Ditugaskan",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
    status: "Tahap Awal",
  },
  {
    id: "S103",
    name: "Alberto Ricci Jr.",
    researchArea: "Proses Stokastik",
    department: "Matematika Terapan",
    progress: 85,
    advisor: "Prof. Alberto Ricci",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alberto",
    status: "Tahap Penulisan",
  },
  {
    id: "S104",
    name: "Sarah Jenkins",
    researchArea: "Kimia Industri",
    department: "Kimia",
    progress: 0,
    advisor: "Belum Ditugaskan",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    status: "Tahap Proposal",
  },
  {
    id: "S105",
    name: "David Smith",
    researchArea: "Kerangka Kerja Keamanan Siber",
    department: "Ilmu Komputer",
    progress: 60,
    advisor: "David J. Malan",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Smith",
    status: "Pengumpulan Data",
  },
];

export interface Advisor {
  id: string;
  name: string;
  department: string;
  activeStudents: number;
  capacity: number;
  avatar: string;
}

export const advisors: Advisor[] = [
  {
    id: "L001",
    name: "Prof. Alberto Ricci",
    department: "Matematika Terapan",
    activeStudents: 3,
    capacity: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alberto",
  },
  {
    id: "L005",
    name: "David J. Malan",
    department: "Ilmu Komputer",
    activeStudents: 5,
    capacity: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
  },
  {
    id: "L002",
    name: "Dr. Elena Gilbert",
    department: "Fisika Teoretis",
    activeStudents: 1,
    capacity: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
  },
  {
    id: "L003",
    name: "Dr. David Raya",
    department: "Ilmu Komputer",
    activeStudents: 1,
    capacity: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
  },
  {
    id: "L004",
    name: "Prof. Marcus Aurelius",
    department: "Kimia",
    activeStudents: 1,
    capacity: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  },
  {
    id: "L006",
    name: "Dr. Ikram Raid",
    department: "Matematika Terapan",
    activeStudents: 1,
    capacity: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ikram",
  },
];

export const thesisStats = [
  {
    label: "Skripsi Aktif",
    value: "42",
    color: "bg-indigo-500",
    lightColor: "bg-indigo-50",
    icon: "BookOpen",
  },
  {
    label: "Belum Ditugaskan",
    value: "08",
    color: "bg-orange-500",
    lightColor: "bg-orange-50",
    icon: "UserPlus",
  },
  {
    label: "Lulus Tahun Ini",
    value: "115",
    color: "bg-teal-500",
    lightColor: "bg-teal-50",
    icon: "GraduationCap",
  },
  {
    label: "Rata-rata Durasi",
    value: "1,2 th",
    color: "bg-pink-500",
    lightColor: "bg-pink-50",
    icon: "Clock",
  },
];
