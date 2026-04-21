import axiosInstance from '@/services/axiosInstance';
import { SERVICE_PATHS } from '@/constants/services';
import type {
    Seminar,
    SeminarFilterParams,
    FormNilai,
    Evaluasi,
    KartuKonsultasi,
    Bimbingan,
    ThesisTitle,
} from '../types/dosenTugasAkhir';

const BASE = `${SERVICE_PATHS.AKADEMIK}/dosen/tugas-akhir`;

export interface ApiResponseWrapper<T> {
    code?: number;
    success?: boolean;
    data?: T;
    message?: string;
}

export interface SeminarListResponse extends ApiResponseWrapper<Seminar[]> {}
export interface SeminarDetailResponse extends ApiResponseWrapper<Seminar> {}
export interface FormsListResponse extends ApiResponseWrapper<FormNilai[]> {}
export interface EvaluasiListResponse extends ApiResponseWrapper<Evaluasi[]> {}
export interface KartuKonsultasiListResponse extends ApiResponseWrapper<KartuKonsultasi[]> {}
export interface KartuKonsultasiDetailResponse extends ApiResponseWrapper<KartuKonsultasi> {}
export interface GuidanceResponse extends ApiResponseWrapper<Bimbingan> {}
export interface ThesisTitlesResponse extends ApiResponseWrapper<ThesisTitle[]> {}

export const dosenTugasAkhirService = {
    // ==================
    // 1. SEMINAR TUGAS AKHIR
    // ==================

    getSeminarsScheduled: async (): Promise<SeminarListResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/seminar-scheduled`);
        return data;
    },

    getSeminars: async (params?: SeminarFilterParams): Promise<SeminarListResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/seminar`, { params });
        return data;
    },

    getSeminarById: async (idSeminar: number): Promise<SeminarDetailResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/seminar/${idSeminar}`);
        return data;
    },

    // ==================
    // 2. FORM NILAI
    // ==================

    getForm9aBySeminar: async (idSeminar: number): Promise<FormsListResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/form9a/${idSeminar}`);
        return data;
    },

    submitForm9a: async (payload: any): Promise<ApiResponseWrapper<any>> => {
        const { data } = await axiosInstance.post(`${BASE}/form9a`, payload);
        return data;
    },

    getForm9bBySeminar: async (idSeminar: number): Promise<FormsListResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/form9b/${idSeminar}`);
        return data;
    },

    submitForm9b: async (payload: any): Promise<ApiResponseWrapper<any>> => {
        const { data } = await axiosInstance.post(`${BASE}/form9b`, payload);
        return data;
    },

    getForm11BySeminar: async (idSeminar: number): Promise<FormsListResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/form11/${idSeminar}`);
        return data;
    },

    submitForm11: async (payload: any): Promise<ApiResponseWrapper<any>> => {
        const { data } = await axiosInstance.post(`${BASE}/form11`, payload);
        return data;
    },

    getForm17bBySeminar: async (idSeminar: number): Promise<FormsListResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/form17b/${idSeminar}`);
        return data;
    },

    submitForm17b: async (payload: any): Promise<ApiResponseWrapper<any>> => {
        const { data } = await axiosInstance.post(`${BASE}/form17b`, payload);
        return data;
    },

    getForm18BySeminar: async (idSeminar: number): Promise<FormsListResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/form18/${idSeminar}`);
        return data;
    },

    submitForm18: async (payload: any): Promise<ApiResponseWrapper<any>> => {
        const { data } = await axiosInstance.post(`${BASE}/form18`, payload);
        return data;
    },

    getForm19BySeminar: async (idSeminar: number): Promise<FormsListResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/form19/${idSeminar}`);
        return data;
    },

    submitForm19: async (payload: any): Promise<ApiResponseWrapper<any>> => {
        const { data } = await axiosInstance.post(`${BASE}/form19`, payload);
        return data;
    },

    // ==================
    // 3. THESIS EVALUATION
    // ==================

    getEvaluationsBySeminar: async (idSeminar: number): Promise<EvaluasiListResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/evaluasi/${idSeminar}`);
        return data;
    },

    createEvaluation: async (payload: any): Promise<ApiResponseWrapper<any>> => {
        const { data } = await axiosInstance.post(`${BASE}/evaluasi`, payload);
        return data;
    },

    deleteEvaluation: async (idEvaluasi: number): Promise<ApiResponseWrapper<any>> => {
        const { data } = await axiosInstance.delete(`${BASE}/evaluasi/${idEvaluasi}`);
        return data;
    },

    // ==================
    // 4. KARTU KONSULTASI
    // ==================

    getKartuKonsultasi: async (idJudul?: number): Promise<KartuKonsultasiListResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/kartu-konsultasi`, { params: { idJudul } });
        return data;
    },

    getKartuKonsultasiById: async (idKartuKonsultasi: number): Promise<KartuKonsultasiDetailResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/kartu-konsultasi/${idKartuKonsultasi}`);
        return data;
    },

    createKartuKonsultasi: async (payload: any): Promise<ApiResponseWrapper<any>> => {
        const { data } = await axiosInstance.post(`${BASE}/kartu-konsultasi/create`, payload);
        return data;
    },

    updateKartuKonsultasi: async (idKartuKonsultasi: number, payload: any): Promise<ApiResponseWrapper<any>> => {
        const { data } = await axiosInstance.put(`${BASE}/kartu-konsultasi/${idKartuKonsultasi}`, payload);
        return data;
    },

    // ==================
    // 5. BIMBINGAN SEMPRO (GUIDANCE FOR SEMPRO)
    // ==================

    getGuidanceSemproBySeminar: async (idSeminar: number): Promise<GuidanceResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/bimbingan-sempro/${idSeminar}`);
        return data;
    },

    submitGuidanceSempro: async (payload: any): Promise<ApiResponseWrapper<any>> => {
        const { data } = await axiosInstance.post(`${BASE}/bimbingan-sempro`, payload);
        return data;
    },

    updateGuidanceSempro: async (payload: any): Promise<ApiResponseWrapper<any>> => {
        const { data } = await axiosInstance.put(`${BASE}/bimbingan-sempro`, payload);
        return data;
    },

    // ==================
    // 6. BIMBINGAN SEMHAS (GUIDANCE FOR SEMHAS)
    // ==================

    getGuidanceSemhasBySeminar: async (idSeminar: number): Promise<GuidanceResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/bimbingan-semhas/${idSeminar}`);
        return data;
    },

    submitGuidanceSemhas: async (payload: any): Promise<ApiResponseWrapper<any>> => {
        const { data } = await axiosInstance.post(`${BASE}/bimbingan-semhas`, payload);
        return data;
    },

    updateGuidanceSemhas: async (payload: any): Promise<ApiResponseWrapper<any>> => {
        const { data } = await axiosInstance.put(`${BASE}/bimbingan-semhas`, payload);
        return data;
    },

    // ==================
    // 7. THESIS TITLES (SUPERVISOR THESIS TITLES)
    // ==================

    getJudulSaya: async (): Promise<ThesisTitlesResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/judul-saya`);
        return data;
    },
};
