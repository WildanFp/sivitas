import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import type { CounterResponse } from "../types/dosenDashboard";

const BASE = `${SERVICE_PATHS.AKADEMIK}/dosen`;

export const dosenDashboardService = {
    // Count mahasiswa bimbingan
    getMahasiswaBimbingan: async (): Promise<CounterResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/count-mahasiswa-bimbingan`);
        return data;
    },

    // Count data logbook
    getDataLogbook: async (): Promise<CounterResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/count-data-logbook`);
        return data;
    },

    // Count jadwal bimbingan
    getJadwalBimbingan: async (): Promise<CounterResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/count-jadwal-bimbingan`);
        return data;
    },
};
