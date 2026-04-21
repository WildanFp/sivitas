import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { dosenJadwalService } from "../services/dosenJadwalService";
import type { DosenJadwalParams, DosenWeekJadwalParams } from "../types/dosenJadwal";

export function useDosenTodaySchedule(params?: DosenJadwalParams) {
    return useQuery({
        queryKey: ["dosen-jadwal", "today", params],
        queryFn: () => dosenJadwalService.getTodaySchedule(params),
        staleTime: 2 * 60 * 1000,
    });
}

export function useDosenWeekSchedule(params?: DosenWeekJadwalParams) {
    return useQuery({
        queryKey: ["dosen-jadwal", "week", params],
        queryFn: () => dosenJadwalService.getWeekSchedule(params),
        staleTime: 5 * 60 * 1000,
    });
}

export function useDosenCalendarEvents() {
    return useQuery({
        queryKey: ["dosen-jadwal", "events"],
        queryFn: () => dosenJadwalService.getCalendarEvents(),
        staleTime: 10 * 60 * 1000,
    });
}

export function useDosenDetailJadwal(id: number) {
    return useQuery({
        queryKey: ["dosen-jadwal", "detail", id],
        queryFn: () => dosenJadwalService.getDetailJadwal(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
    });
}

// Mutations
export function useBukaKelas() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => dosenJadwalService.bukaKelas(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["dosen-jadwal"] });
        },
    });
}

export function useTutupKelas() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => dosenJadwalService.tutupKelas(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["dosen-jadwal"] });
        },
    });
}
