import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import type {
    DosenJadwalParams,
    DosenJadwalResponse,
    DosenCalendarEventsResponse,
    DosenWeekJadwalParams,
} from "../types/dosenJadwal";

const BASE = `${SERVICE_PATHS.AKADEMIK}/dosen`;

export const dosenJadwalService = {
    // Get today's schedule (list-jadwal-blok)
    getTodaySchedule: async (params?: DosenJadwalParams): Promise<DosenJadwalResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/list-jadwal-blok`, { params });
        return data;
    },

    // Get weekly schedule
    getWeekSchedule: async (params?: DosenWeekJadwalParams): Promise<DosenJadwalResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/week-jadwal-blok`, { params });
        return data;
    },

    // Get calendar events
    getCalendarEvents: async (): Promise<DosenCalendarEventsResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/list-jadwal-events`);
        return data;
    },

    // Get detail jadwal blok
    getDetailJadwal: async (id: number): Promise<any> => {
        const { data } = await axiosInstance.get(`${BASE}/detail-jadwal-blok/${id}`);
        return data;
    },

    // Buka kelas (start class)
    bukaKelas: async (id: number): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE}/buka-kelas/${id}`);
        return data;
    },

    // Tutup kelas (end class)
    tutupKelas: async (id: number): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE}/tutup-kelas/${id}`);
        return data;
    },
};
