import {
    IzinListParams,
    IzinListResponse,
    IzinItem,
} from "../types";
import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";

interface IzinDetailApiResponse {
    result: string;
    detail: string;
    path: string;
    date: string;
    code: number;
    version: string;
    data: IzinItem;
}

export const layananIzinService = {
    getIzinList: async (
        params?: IzinListParams
    ): Promise<IzinListResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.LAYANAN}/admin/izin/list`,
            { params }
        );
        return data;
    },

    getIzinDetail: async (id: string): Promise<IzinItem> => {
        const { data } = await axiosInstance.get<IzinDetailApiResponse>(
            `${SERVICE_PATHS.LAYANAN}/admin/izin/get/${id}`
        );

        if (data.code !== 200 || !data.data) {
            throw new Error(data.detail ?? "Data izin tidak ditemukan.");
        }

        return data.data;
    },
};
