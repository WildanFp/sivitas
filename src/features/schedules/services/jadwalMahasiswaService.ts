import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import type {
    JadwalMahasiswaParams,
    JadwalMahasiswaResponse,
    JadwalMahasiswaItem,
    JadwalEventsParams,
    JadwalEventsResponse,
} from "../types/jadwal";

const BASE = `${SERVICE_PATHS.AKADEMIK}/mahasiswa`;

export const jadwalMahasiswaService = {
    getListJadwal: async (params: JadwalMahasiswaParams): Promise<JadwalMahasiswaResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/list-jadwal-mahasiswa`, { params });
        return data;
    },

    getDetailJadwal: async (id: number | string): Promise<{ data: JadwalMahasiswaItem }> => {
        const { data } = await axiosInstance.get(`${BASE}/detail-jadwal-blok/${id}`);
        return data;
    },

    getJadwalEvents: async (params: JadwalEventsParams): Promise<JadwalEventsResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/list-jadwal-events`, { params });
        return data;
    },

    getWeekJadwal: async (params: JadwalMahasiswaParams): Promise<JadwalMahasiswaResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/week-jadwal-blok`, { params });
        return data;
    },
};
