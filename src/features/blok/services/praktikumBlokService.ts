import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";
import {
    PraktikumListResponse,
    PraktikumNilaiResponse,
    PrePostAssignmentPayload,
    PraktikumScoreUpdatePayload,
    PraktikumLaporanUpdatePayload,
    PraktikumNilaiAkhirPayload
} from "../types/praktikum";

export const praktikumBlokService = {
    getPraktikumBlok: async (params: {
        idBlok?: number,
        limit?: number,
        page?: number,
        offset?: number,
        keyword?: string
    }): Promise<PraktikumListResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/list-praktikum-blok`, {
            params,
        });
        return data;
    },

    getNilaiPraktikum: async (idBlok: number): Promise<PraktikumNilaiResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/list-nilai-praktikum-blok`, {
            params: { idBlok }
        });
        return data; // using API response format
    },

    assignPrePost: async (payload: PrePostAssignmentPayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/choose-prepost`, payload);
        return data;
    },

    updatePrepostScore: async (idPretestResult: number, payload: PraktikumScoreUpdatePayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/update-result-prepost-score/${idPretestResult}`, payload);
        return data;
    },

    updateLaporanUjian: async (idJadwal: number, payload: PraktikumLaporanUpdatePayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/update-praktikum-laporan-ujian/${idJadwal}`, payload);
        return data;
    },

    updateNilaiAkhir: async (idPraktikumNilai: number, payload: PraktikumNilaiAkhirPayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/update-nilai-praktikum-blok/${idPraktikumNilai}`, payload);
        return data;
    }
};
