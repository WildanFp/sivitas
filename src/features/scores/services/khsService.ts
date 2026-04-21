import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import { ListKhsParams, ListKhsResponse, IpkResponse } from "../types";

export interface SyncKhsResponse {
    result: string;
    detail: string;
    data?: { inserted: number };
}

export const khsService = {
    getKhsList: async (params?: ListKhsParams): Promise<ListKhsResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/mahasiswa/khs-list`, { params });
        return data;
    },

    getIpk: async (): Promise<IpkResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/mahasiswa/ipk`);
        return data;
    },

    syncKhs: async (): Promise<SyncKhsResponse> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/mahasiswa/sync-khs-krs`);
        return data;
    },
};
