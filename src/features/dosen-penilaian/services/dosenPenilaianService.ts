import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import type {
    TugasParams,
    TugasListResponse,
    TugasIndividuParams,
    TugasIndividuResponse,
    TugasKelompokParams,
    TugasKelompokResponse,
    UpdateNilaiIndividuBody,
    UpdateNilaiKelompokBody,
    GradingResponse,
    PraktikumListResponse,
    PraktikumDetailResponse,
    UpdatePrepostScoreBody,
    UpdateLaporanUjianBody,
} from "../types/dosenPenilaian";

const BASE = `${SERVICE_PATHS.AKADEMIK}/dosen`;

// Tugas Services
export const dosenTugasService = {
    // Get all tasks
    getListTugas: async (params?: TugasParams): Promise<TugasListResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/list-tugas-v2`, { params });
        return data;
    },

    // Get individual task submissions
    getListTugasIndividu: async (params?: TugasIndividuParams): Promise<TugasIndividuResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/list-tugas-individu`, { params });
        return data;
    },

    // Get group task submissions
    getListTugasKelompok: async (params?: TugasKelompokParams): Promise<TugasKelompokResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/list-tugas-kelompok`, { params });
        return data;
    },

    // Update individual task grade
    updateTugasIndividu: async (id: number, body: UpdateNilaiIndividuBody): Promise<GradingResponse> => {
        const { data } = await axiosInstance.post(`${BASE}/update-tugas-individu/${id}`, body);
        return data;
    },

    // Update group task grade
    updateTugasKelompok: async (id: number, body: UpdateNilaiKelompokBody): Promise<GradingResponse> => {
        const { data } = await axiosInstance.post(`${BASE}/update-tugas-kelompok/${id}`, body);
        return data;
    },
};

// Praktikum Services
export const dosenPraktikumService = {
    // Get all practicums
    getListPraktikum: async (params?: TugasParams): Promise<PraktikumListResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/list-jadwal-praktikum-v2`, { params });
        return data;
    },

    // Get praktikum detail
    getDetailPraktikum: async (id: number): Promise<PraktikumDetailResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/detail-jadwal-praktikum/${id}`);
        return data;
    },

    // Update pre/post test scores
    updatePrepostScore: async (id: number, body: UpdatePrepostScoreBody): Promise<GradingResponse> => {
        const { data } = await axiosInstance.post(`${BASE}/update-result-prepost-score/${id}`, body);
        return data;
    },

    // Update report/exam scores
    updateLaporanUjian: async (id: number, body: UpdateLaporanUjianBody): Promise<GradingResponse> => {
        const { data } = await axiosInstance.post(`${BASE}/update-praktikum-laporan-ujian/${id}`, body);
        return data;
    },
};

export const dosenPenilaianService = {
    ...dosenTugasService,
    ...dosenPraktikumService,
};
