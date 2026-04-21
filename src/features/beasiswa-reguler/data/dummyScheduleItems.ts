import type { LucideIcon } from "lucide-react";
import {
    Award,
    FileText,
    GraduationCap,
    Users,
} from "lucide-react";

export interface ScheduleTimelineItem {
    time: string;
    duration: string;
    title: string;
    location: string;
    teacher: string;
    color: string;
    lightColor: string;
    iconColor: string;
    icon: LucideIcon;
    status?: "Sedang Berlangsung" | "Mendatang" | "Selesai";
}

/**
 * Hardcoded dummy schedule items for the "Garis Waktu Jadwal" timeline
 * in BeasiswaRegulerRegistrationDetailView.
 *
 * Context: Beasiswa registration process schedule (sosialisasi, verifikasi, wawancara, pengumuman).
 */
export const DUMMY_SCHEDULE_ITEMS: ScheduleTimelineItem[] = [
    {
        time: "08:00",
        duration: "90 menit",
        title: "Sosialisasi Program Beasiswa",
        location: "Auditorium Gedung Rektorat Lt. 2",
        teacher: "Dr. Siti Aminah, M.Si.",
        color: "bg-indigo-500",
        lightColor: "bg-indigo-50",
        iconColor: "text-indigo-600",
        icon: GraduationCap,
        status: "Selesai",
    },
    {
        time: "10:30",
        duration: "60 menit",
        title: "Verifikasi Dokumen Pendaftaran",
        location: "Ruang Kemahasiswaan, Gedung A",
        teacher: "Bpk. Ahmad Fauzi",
        color: "bg-teal-500",
        lightColor: "bg-teal-50",
        iconColor: "text-teal-600",
        icon: FileText,
        status: "Sedang Berlangsung",
    },
    {
        time: "13:00",
        duration: "45 menit",
        title: "Wawancara Seleksi Beasiswa",
        location: "Ruang Wawancara 301",
        teacher: "Ibu Dewi Kartika, S.Pd.",
        color: "bg-pink-500",
        lightColor: "bg-pink-50",
        iconColor: "text-pink-600",
        icon: Users,
        status: "Mendatang",
    },
    {
        time: "15:00",
        duration: "30 menit",
        title: "Pengumuman Hasil Seleksi",
        location: "Papan Pengumuman & Portal Sivitas",
        teacher: "Tim Kemahasiswaan",
        color: "bg-amber-500",
        lightColor: "bg-amber-50",
        iconColor: "text-amber-600",
        icon: Award,
        status: "Mendatang",
    },
];
