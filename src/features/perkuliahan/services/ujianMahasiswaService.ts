import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import type { UjianMahasiswaParams, UjianMahasiswaResponse } from "../types/ujian";

const BASE = `${SERVICE_PATHS.AKADEMIK}/mahasiswa`;

export const ujianMahasiswaService = {
    getListUjian: async (params: UjianMahasiswaParams): Promise<UjianMahasiswaResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/list-jadwal-ujian`, { params });
        return data;
    },
};
