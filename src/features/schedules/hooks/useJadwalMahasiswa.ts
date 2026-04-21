import { useQuery } from "@tanstack/react-query";
import { jadwalMahasiswaService } from "../services/jadwalMahasiswaService";
import type { JadwalMahasiswaParams, JadwalEventsParams } from "../types/jadwal";

export function useJadwalByDate(params: JadwalMahasiswaParams) {
    return useQuery({
        queryKey: ["jadwal-mahasiswa", "list", params],
        queryFn: () => jadwalMahasiswaService.getListJadwal(params),
        staleTime: 2 * 60 * 1000,
        enabled: !!params.tanggal,
    });
}

export function useJadwalEvents(params: JadwalEventsParams) {
    return useQuery({
        queryKey: ["jadwal-mahasiswa", "events", params],
        queryFn: () => jadwalMahasiswaService.getJadwalEvents(params),
        staleTime: 2 * 60 * 1000,
        enabled: !!params.tanggal_awal && !!params.tanggal_akhir,
    });
}

export function useWeekJadwal(params: JadwalMahasiswaParams) {
    return useQuery({
        queryKey: ["jadwal-mahasiswa", "week", params],
        queryFn: () => jadwalMahasiswaService.getWeekJadwal(params),
        staleTime: 2 * 60 * 1000,
        enabled: !!params.tanggal_awal && !!params.tanggal_akhir,
    });
}
