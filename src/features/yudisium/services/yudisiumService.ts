import axios from "axios";
import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import type {
    YudisiumStatusResponse,
    YudisiumSyaratItem,
} from "../types";

const BASE = `${SERVICE_PATHS.AKADEMIK}/mahasiswa`;

export const yudisiumService = {
    getStatus: async (
        params?: Record<string, unknown>
    ): Promise<YudisiumStatusResponse> => {
        try {
            const { data } = await axiosInstance.get(`${BASE}/yudisium-status`, {
                params: params ?? {},
            });
            const res = data?.data ?? data ?? {};
            return {
                status: res.status ?? 0,
                message: res.message ?? "",
                linkTranskripSementara: res.linkTranskripSementara,
                dosenPa: res.dosenPa,
                toeflScore: res.toeflScore,
                tempatLahir: res.tempatLahir,
                tanggalLahir: res.tanggalLahir,
                noHp: res.noHp,
                email: res.email,
                alamatKtp: res.alamatKtp,
                alamatDomisili: res.alamatDomisili,
                target: res.target,
            };
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response?.status) {
                const detail =
                    (err.response?.data as { detail?: string })?.detail ??
                    err.message ??
                    "Jadwal Yudisium Belum Dibuka";
                return {
                    status: 0,
                    message: String(detail),
                };
            }
            throw err;
        }
    },

    regist: async (): Promise<void> => {
        await axiosInstance.post(`${BASE}/yudisium-regist`);
    },

    getListUpload: async (
        params?: Record<string, unknown>
    ): Promise<YudisiumSyaratItem[]> => {
        const { data } = await axiosInstance.get(
            `${BASE}/yudisium-list-upload`,
            { params: params ?? {} }
        );
        const res = data?.data ?? data ?? [];
        return Array.isArray(res) ? res : [];
    },

    uploadSyarat: async (formData: FormData): Promise<void> => {
        await axiosInstance.post(`${BASE}/isi-syarat-yudisium`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    },

    reupload: async (id: number, formData: FormData): Promise<void> => {
        await axiosInstance.post(`${BASE}/reupload-ulang/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    },
};
