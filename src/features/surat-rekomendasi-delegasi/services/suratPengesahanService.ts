import {
    SuratPengesahanListParams,
    SuratPengesahanListResponse,
    SuratPengesahanItem,
} from "../types";
import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";

interface SuratPengesahanDetailApiResponse {
    result: string;
    detail: string;
    path: string;
    date: string;
    code: number;
    version: string;
    data: SuratPengesahanItem;
}

export const suratPengesahanService = {
    getSuratPengesahanList: async (
        params?: SuratPengesahanListParams
    ): Promise<SuratPengesahanListResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.LAYANAN}/admin/surat-pengesahan/list`,
            { params }
        );
        return data;
    },

    getSuratPengesahanDetail: async (
        id: string
    ): Promise<SuratPengesahanItem> => {
        const { data } = await axiosInstance.get<SuratPengesahanDetailApiResponse>(
            `${SERVICE_PATHS.LAYANAN}/admin/surat-pengesahan/detail/${id}`
        );

        if (data.code !== 200 || !data.data) {
            throw new Error(data.detail ?? "Data surat pengesahan tidak ditemukan.");
        }

        return data.data;
    },
};
