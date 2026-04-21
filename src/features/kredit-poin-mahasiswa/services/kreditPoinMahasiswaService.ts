import {
    KreditPoinMahasiswaListParams,
    KreditPoinMahasiswaListResponse,
    NamaBidangCpListResponse,
} from "../types";
import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";

export const kreditPoinMahasiswaService = {
    getKreditPoinMahasiswa: async (
        params?: KreditPoinMahasiswaListParams,
    ): Promise<KreditPoinMahasiswaListResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.LAYANAN}/admin/kredit-poin/list`,
            {
                params,
            },
        );
        return data;
    },

    getNamaBidangCp: async (): Promise<NamaBidangCpListResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.LAYANAN}/nama-bidang-cp/list`,
        );
        return data;
    },
};
