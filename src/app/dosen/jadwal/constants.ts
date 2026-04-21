import {
  Calculator,
  Beaker,
  GraduationCap,
  Users,
} from "lucide-react";

export interface ScheduleEvent {
  id: string;
  time: string;
  endTime: string;
  duration: string;
  title: string;
  location: string;
  category: "Kuliah" | "Ujian" | "Kegiatan" | "Tugas";
  teacher: string;
  color: string;
  lightColor: string;
  iconColor: string;
  icon: any; // Using any for simplicity in mock data icons
  status?: "Selesai" | "Sedang Berlangsung" | "Mendatang";
}

export interface DayActivity {
  date: number;
  hasActivity: boolean;
  events: ScheduleEvent[];
}

export const scheduleEvents: ScheduleEvent[] = [
  {
    id: "e1",
    time: "08:00",
    endTime: "09:30",
    duration: "90 mnt",
    title: "Matematika Tingkat Lanjut",
    location: "Ruang 402, Gedung A",
    category: "Kuliah",
    teacher: "Prof. Alberto Ricci",
    color: "bg-indigo-500",
    lightColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
    icon: Calculator,
    status: "Selesai",
  },
  {
    id: "e2",
    time: "10:00",
    endTime: "11:30",
    duration: "90 mnt",
    title: "Lab Kimia Organik",
    location: "Lab 3, Blok Sains",
    category: "Kuliah",
    teacher: "Dr. Elena Gilbert",
    color: "bg-teal-500",
    lightColor: "bg-teal-50",
    iconColor: "text-teal-600",
    icon: Beaker,
    status: "Sedang Berlangsung",
  },
  {
    id: "e3",
    time: "13:00",
    endTime: "14:30",
    duration: "90 mnt",
    title: "Ujian Tengah Semester: Algoritma",
    location: "Aula Utama",
    category: "Ujian",
    teacher: "Dr. David Raya",
    color: "bg-orange-500",
    lightColor: "bg-orange-50",
    iconColor: "text-orange-600",
    icon: GraduationCap,
    status: "Mendatang",
  },
  {
    id: "e4",
    time: "15:30",
    endTime: "17:00",
    duration: "90 mnt",
    title: "Rapat Organisasi Mahasiswa",
    location: "Student Center",
    category: "Kegiatan",
    teacher: "Andi Wijaya (Ketua)",
    color: "bg-pink-500",
    lightColor: "bg-pink-50",
    iconColor: "text-pink-600",
    icon: Users,
    status: "Mendatang",
  },
];

export const upcomingEvents = [
  {
    id: "u1",
    title: "Pengumpulan Revisi Skripsi",
    date: "29 Jan 2026",
    daysLeft: 2,
    category: "Deadline",
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    id: "u2",
    title: "Seminar Umum: AI & Etika",
    date: "31 Jan 2026",
    daysLeft: 4,
    category: "Event",
    color: "text-indigo-500",
    bg: "bg-indigo-50",
  },
  {
    id: "u3",
    title: "Batas Akhir Bayar UKT",
    date: "05 Feb 2026",
    daysLeft: 9,
    category: "Administrasi",
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
];

export const monthNames = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export const dayNames = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];
