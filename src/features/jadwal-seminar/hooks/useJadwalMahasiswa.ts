import { useQuery } from "@tanstack/react-query";
import { jadwalMahasiswaService } from "@/features/schedules/services/jadwalMahasiswaService";
import { transformJadwalMahasiswaToUnified } from "../types/jadwal-mahasiswa";
import type { UnifiedJadwal, JadwalMahasiswa } from "../types/jadwal-mahasiswa";
import type { JadwalMahasiswaParams, JadwalMahasiswaResponse } from "@/features/schedules/types/jadwal";

// Extended response type with our custom JadwalMahasiswa data
export interface JadwalMahasiswaResponseExtended extends Omit<JadwalMahasiswaResponse, 'data'> {
  data: JadwalMahasiswa[];
}

/**
 * Fetch student schedule (jadwal mahasiswa)
 * @param params - Query parameters including idMahasiswa
 */
export function useJadwalMahasiswa(params?: JadwalMahasiswaParams) {
  return useQuery({
    queryKey: ["jadwal-mahasiswa", "list", params],
    queryFn: async () => {
      const response = await jadwalMahasiswaService.getListJadwal(params || {});
      // The API returns data with fields matching our JadwalMahasiswa type
      // We need to cast it since the existing type has different optional fields
      const data = response.data as unknown as JadwalMahasiswa[];
      return {
        ...response,
        data,
      } as JadwalMahasiswaResponseExtended;
    },
    enabled: !!params?.idMahasiswa,
    staleTime: 5 * 60 * 1000, // 5 minutes cache
  });
}

/**
 * Fetch student schedule detail
 * @param idJadwal - Schedule ID
 */
export function useJadwalMahasiswaDetail(idJadwal?: number) {
  return useQuery({
    queryKey: ["jadwal-mahasiswa", "detail", idJadwal],
    queryFn: () => jadwalMahasiswaService.getDetailJadwal(idJadwal!),
    enabled: !!idJadwal,
    staleTime: 5 * 60 * 1000, // 5 minutes cache
  });
}
