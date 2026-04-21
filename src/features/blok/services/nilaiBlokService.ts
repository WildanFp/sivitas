import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";
import { NilaiBlokListResponse } from "../types/nilaiBlok";

export const nilaiBlokService = {
    getNilaiBlok: async (params: { idBlok: number; page?: number; limit?: number; keyword?: string }): Promise<NilaiBlokListResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/list-nilai-blok`, {
            params,
        });
        return data;
    },

    generateNilaiBlok: async (idBlok: number): Promise<any> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/generate-sync-nilai-blok`, {
            idBlok: idBlok
        });
        return data;
    }
};
