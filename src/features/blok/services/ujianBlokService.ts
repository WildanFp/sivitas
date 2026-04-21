import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";
import { UjianBlokParams, UjianBlokListResponse, UjianBlokDetailResponse } from "../types/ujian";

export const ujianBlokService = {
    getListUjian: async (params: UjianBlokParams): Promise<UjianBlokListResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/list-jadwal-ujian`, {
            params,
        });
        return data;
    },

    getDetailUjian: async (id: number | string): Promise<UjianBlokDetailResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/detail-jadwal-ujian/${id}`);
        return data;
    },
};
