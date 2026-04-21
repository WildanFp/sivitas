import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import type { TugasMahasiswaParams, TugasMahasiswaResponse } from "../types/tugas";

const BASE = `${SERVICE_PATHS.AKADEMIK}/mahasiswa`;

export interface UploadTugasResponse {
    code?: number;
    success?: boolean;
    data?: { link_file: string };
    message?: string;
}

export const tugasMahasiswaService = {
    getListTugas: async (params: TugasMahasiswaParams): Promise<TugasMahasiswaResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/tugas-project-v2`, { params });
        return data;
    },

    uploadLaporan: async (formData: FormData): Promise<UploadTugasResponse> => {
        const { data } = await axiosInstance.post(`${BASE}/upload-file-tugas`, formData, {
            headers: { "Content-Type": "multipart/form-data" } as Record<string, string>,
        });
        return data;
    },
};
