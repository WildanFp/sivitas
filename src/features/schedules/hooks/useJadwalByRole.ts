import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { jadwalMahasiswaService } from "../services/jadwalMahasiswaService";
import { dosenJadwalService } from "@/features/dosen-jadwal/services/dosenJadwalService";
import type { 
    JadwalMahasiswaParams, 
    JadwalEventsParams, 
    JadwalMahasiswaResponse, 
    JadwalEventsResponse 
} from "../types/jadwal";
import type { 
    DosenJadwalParams, 
    DosenWeekJadwalParams, 
    DosenJadwalResponse, 
    DosenCalendarEventsResponse 
} from "@/features/dosen-jadwal/types/dosenJadwal";

export function useJadwalByDate(params?: JadwalMahasiswaParams | DosenJadwalParams) {
  const { user } = useAuth();
  const isDosen = user?.role === 'dosen';

  return useQuery<DosenJadwalResponse | JadwalMahasiswaResponse>({
    queryKey: isDosen ? ["jadwal-dosen", "list", params] : ["jadwal-mahasiswa", "list", params],
    queryFn: () => isDosen
      ? dosenJadwalService.getTodaySchedule(params as DosenJadwalParams)
      : jadwalMahasiswaService.getListJadwal(params as JadwalMahasiswaParams),
    staleTime: 2 * 60 * 1000,
    enabled: !!params?.tanggal,
  });
}

export function useJadwalEvents(params: JadwalEventsParams) {
  const { user } = useAuth();
  const isDosen = user?.role === 'dosen';

  return useQuery<DosenCalendarEventsResponse | JadwalEventsResponse>({
    queryKey: isDosen ? ["jadwal-dosen", "events", params] : ["jadwal-mahasiswa", "events", params],
    queryFn: () => isDosen
      ? dosenJadwalService.getCalendarEvents()
      : jadwalMahasiswaService.getJadwalEvents(params),
    staleTime: 2 * 60 * 1000,
    enabled: !!(params.tanggal_awal && params.tanggal_akhir),
  });
}

export function useWeekJadwal(params?: JadwalMahasiswaParams | DosenWeekJadwalParams) {
  const { user } = useAuth();
  const isDosen = user?.role === 'dosen';

  return useQuery<DosenJadwalResponse | JadwalMahasiswaResponse>({
    queryKey: isDosen ? ["jadwal-dosen", "week", params] : ["jadwal-mahasiswa", "week", params],
    queryFn: () => isDosen
      ? dosenJadwalService.getWeekSchedule(params as DosenWeekJadwalParams)
      : jadwalMahasiswaService.getWeekJadwal(params as JadwalMahasiswaParams),
    staleTime: 2 * 60 * 1000,
    enabled: !!(params?.tanggal_awal && params?.tanggal_akhir),
  });
}
