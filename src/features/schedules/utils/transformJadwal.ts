import { Calculator, Beaker, GraduationCap, Users } from "lucide-react";
import type { JadwalMahasiswaItem, JadwalEventsItem } from "../types/jadwal";
import type { DosenJadwalItem } from "@/features/dosen-jadwal/types/dosenJadwal";

export interface ScheduleEventUI {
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
  icon: React.ComponentType<{ size?: number }>;
  status?: "Selesai" | "Sedang Berlangsung" | "Mendatang";
}

function parseTimeToMinutes(t?: string): number {
  if (!t) return 0;
  const parts = String(t).split(":");
  const h = parseInt(parts[0] ?? "0", 10);
  const m = parseInt(parts[1] ?? "0", 10);
  return h * 60 + m;
}

function getStatus(
  start?: string,
  end?: string,
  refDate?: Date
): "Selesai" | "Sedang Berlangsung" | "Mendatang" {
  const ref = refDate ?? new Date();
  const today = new Date();
  const refDay = new Date(ref.getFullYear(), ref.getMonth(), ref.getDate()).getTime();
  const todayDay = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  if (refDay < todayDay) return "Selesai";
  if (refDay > todayDay) return "Mendatang";
  const nowM = today.getHours() * 60 + today.getMinutes();
  const startM = parseTimeToMinutes(start);
  const endM = parseTimeToMinutes(end);
  if (nowM < startM) return "Mendatang";
  if (nowM > endM) return "Selesai";
  return "Sedang Berlangsung";
}

function inferCategory(type?: string, title?: string): "Kuliah" | "Ujian" | "Kegiatan" | "Tugas" {
  const t = (type ?? "").toLowerCase();
  const ti = (title ?? "").toLowerCase();
  if (t.includes("ujian") || ti.includes("ujian")) return "Ujian";
  if (t.includes("tugas") || ti.includes("tugas")) return "Tugas";
  if (t.includes("kegiatan") || ti.includes("kegiatan")) return "Kegiatan";
  return "Kuliah";
}

const CATEGORY_STYLES: Record<string, { color: string; light: string; iconColor: string; icon: React.ComponentType<{ size?: number }> }> = {
  Kuliah: { color: "bg-indigo-500", light: "bg-indigo-50", iconColor: "text-indigo-600", icon: Calculator },
  Ujian: { color: "bg-orange-500", light: "bg-orange-50", iconColor: "text-orange-600", icon: GraduationCap },
  Kegiatan: { color: "bg-pink-500", light: "bg-pink-50", iconColor: "text-pink-600", icon: Users },
  Tugas: { color: "bg-teal-500", light: "bg-teal-50", iconColor: "text-teal-600", icon: Beaker },
};

export function jadwalToScheduleEvent(
  item: JadwalMahasiswaItem | DosenJadwalItem,
  index: number,
  refDate?: Date
): ScheduleEventUI {
  // Common properties or role-specific fallbacks
  const typeStr = (item as any).type ?? (item as any).jenisKuliah;
  const topicStr = (item as any).topikKuliah ?? (item as any).namaMatakuliah;
  
  const category = inferCategory(typeStr, topicStr);
  const style = CATEGORY_STYLES[category] ?? CATEGORY_STYLES.Kuliah;
  const start = item.jamMulai ?? "";
  const end = item.jamSelesai ?? "";
  const dateStr = (item as any).tanggal;
  const dateRef = dateStr ? new Date(dateStr) : refDate;
  const status = getStatus(start, end, dateRef);
  
  const title = topicStr ?? (item as any).kodeBlok ?? "Kegiatan";
  const durationM = Math.max(0, parseTimeToMinutes(end) - parseTimeToMinutes(start));
  const duration = durationM > 0 ? `${durationM} mnt` : "—";

  return {
    id: String((item as any).id ?? (item as any).kodeJadwal ?? index),
    time: start || "—",
    endTime: end || "—",
    duration,
    title,
    location: (item as any).lokasi ?? (item as any).namaLokasi ?? "-",
    category,
    teacher: (item as any).namaDosen ?? "-",
    color: style.color,
    lightColor: style.light,
    iconColor: style.iconColor,
    icon: style.icon,
    status,
  };
}

export function eventsToScheduleEvent(
  item: JadwalEventsItem,
  index: number,
  refDate?: Date
): ScheduleEventUI {
  const category = inferCategory(item.type, item.namaMatakuliah ?? item.title);
  const style = CATEGORY_STYLES[category] ?? CATEGORY_STYLES.Kuliah;
  const start = item.jamMulai ?? item.timeStart ?? "";
  const end = item.jamSelesai ?? item.timeEnd ?? "";
  const dateRef = item.tanggal ? new Date(item.tanggal) : item.date ? new Date(item.date) : refDate;
  const status = getStatus(start, end, dateRef);
  const title = item.namaMatakuliah ?? item.title ?? item.nama ?? "Kegiatan";

  return {
    id: String(item.id ?? item.idJadwal ?? index),
    time: start || "—",
    endTime: end || "—",
    duration: "—",
    title,
    location: "-",
    category,
    teacher: item.namaDosen ?? "-",
    color: style.color,
    lightColor: style.light,
    iconColor: style.iconColor,
    icon: style.icon,
    status,
  };
}
