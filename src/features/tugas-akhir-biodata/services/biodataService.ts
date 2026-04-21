import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import type { TugasAkhirBiodata, UpdateBiodataBody } from "../types";

const BASE = `${SERVICE_PATHS.AKADEMIK}/mahasiswa/tugas-akhir/biodata`;

export const biodataService = {
    getBiodata: async (): Promise<TugasAkhirBiodata | null> => {
        const { data } = await axiosInstance.get(BASE);
        const result = data?.data ?? data;
        return result ?? null;
    },

    updateBiodata: async (body: UpdateBiodataBody): Promise<TugasAkhirBiodata> => {
        const { data } = await axiosInstance.put(BASE, body);
        return data?.data ?? data;
    },
};
