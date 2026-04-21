import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import {
    ListJadwalBimbinganParams,
    ListJadwalBimbinganResponse,
    CreateJadwalBimbinganBody,
} from "../types";

export const bimbinganService = {
    getListJadwalBimbingan: async (
        params?: ListJadwalBimbinganParams
    ): Promise<ListJadwalBimbinganResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/mahasiswa/list-jadwal-bimbingan`,
            { params }
        );
        return data;
    },

    getHistoryBimbingan: async (
        params?: ListJadwalBimbinganParams
    ): Promise<ListJadwalBimbinganResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/mahasiswa/list-history-bimbingan`,
            { params: { ...params, history: true } }
        );
        return data;
    },

    createJadwalBimbingan: async (
        body: CreateJadwalBimbinganBody
    ): Promise<{ result: string; detail: string; data: { idJadwalBimbingan: number } }> => {
        const { data } = await axiosInstance.post(
            `${SERVICE_PATHS.AKADEMIK}/mahasiswa/tambah-jadwal-bimbingan`,
            body
        );
        return data;
    },
};
