import { BeasiswaDetailResponse, BeasiswaRegulerListParams, BeasiswaRegulerListResponse, CreateBeasiswaRegulerPayload, CreateBeasiswaRegulerResponse } from "../types";
import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";

export const beasiswaRegulerService = {
    getBeasiswaReguler: async (params?: BeasiswaRegulerListParams): Promise<BeasiswaRegulerListResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.LAYANAN}/admin/beasiswa/katalog/list`, {
            params,
        });
        return data;
    },

    getBeasiswaDetail: async (id: string): Promise<BeasiswaDetailResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.LAYANAN}/admin/beasiswa/katalog/get/${id}`);
        return data;
    },

    createBeasiswaReguler: async (payload: CreateBeasiswaRegulerPayload): Promise<CreateBeasiswaRegulerResponse> => {
        const formData = new FormData();

        Object.entries(payload).forEach(([key, value]) => {
            if (value === null || value === undefined) return;

            if (key === 'daftarDokumen' && Array.isArray(value)) {
                value.forEach((item) => formData.append('daftarDokumen[]', item));
            } else if (value instanceof File) {
                formData.append(key, value);
            } else {
                formData.append(key, String(value));
            }
        });

        const { data } = await axiosInstance.post(`${SERVICE_PATHS.LAYANAN}/admin/beasiswa/katalog/create`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return data;
    },
};
