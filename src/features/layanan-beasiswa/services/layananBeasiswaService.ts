import {
    BeasiswaPengajuanListParams,
    BeasiswaPengajuanListResponse,
} from "../types";
import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";

export const layananBeasiswaService = {
    getBeasiswaPengajuanList: async (
        params?: BeasiswaPengajuanListParams
    ): Promise<BeasiswaPengajuanListResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.LAYANAN}/admin/beasiswa/list`,
            { params }
        );
        return data;
    },
};
