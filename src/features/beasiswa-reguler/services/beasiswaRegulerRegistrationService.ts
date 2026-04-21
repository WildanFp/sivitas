import type { BeasiswaRegulerRegistrationDetail } from "../types";
import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";

interface BeasiswaRegulerRegistrationDetailApiResponse {
    result: string;
    detail: string;
    path: string;
    date: string;
    code: number;
    version: string;
    data: BeasiswaRegulerRegistrationDetail;
}

export const beasiswaRegulerRegistrationService = {
    getRegistrationDetail: async (id: string): Promise<BeasiswaRegulerRegistrationDetail> => {
        const { data } = await axiosInstance.get<BeasiswaRegulerRegistrationDetailApiResponse>(
            `${SERVICE_PATHS.LAYANAN}/admin/beasiswa-reguler/get/${id}`
        );
        if (data.code !== 200 || !data.data) {
            throw new Error(data.detail ?? "Data pendaftaran tidak ditemukan.");
        }
        return data.data;
    },
};

