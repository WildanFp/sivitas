import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import {
    PblGroupSummaryResponse,
    MahasiswaBlokListResponse,
    CreateMahasiswaBlokPayload,
    UpdateMahasiswaBlokPayload,
    DosenPblListResponse,
    CreateDosenPblPayload,
    UpdateDosenPblPayload,
    DosenTrainerListResponse,
    CreateDosenTrainerPayload,
    UpdateDosenTrainerPayload,
    KehadiranBlokItem,
    KehadiranType,
} from "../types/mahasiswaBlok";

const BASE = SERVICE_PATHS.AKADEMIK;

export const mahasiswaBlokService = {
    // ── PBL Group Summary ──────────────────────────────────────────────
    getPblGroupSummary: async (idBlok: number, keyword?: string): Promise<PblGroupSummaryResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/blok/pbl-group-summary`, {
            params: { id_blok: idBlok, keyword },
        });
        return data;
    },

    // ── Mahasiswa Blok ─────────────────────────────────────────────────
    getMahasiswaBlok: async (params: { idBlok: number; limit?: number; page?: number; keyword?: string }): Promise<MahasiswaBlokListResponse> => {
        const { idBlok: id_blok, ...rest } = params;
        const { data } = await axiosInstance.get(`${BASE}/blok/list-mahasiswa-blok`, {
            params: { id_blok, ...rest }
        });
        return data;
    },

    createMahasiswaBlok: async (payload: CreateMahasiswaBlokPayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE}/blok/tambah-mahasiswa-blok`, {
            id_blok: payload.idBlok,
            id_mahasiswa: payload.idMahasiswa,
            kelompokpbl: payload.kelompokpbl,
            semester: payload.semester
        });
        return data;
    },

    updateMahasiswaBlok: async (id: number, payload: UpdateMahasiswaBlokPayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE}/blok/update-mahasiswa-blok/${id}`, payload);
        return data;
    },

    deleteMahasiswaBlok: async (id: number): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE}/blok/delete-mahasiswa-blok/${id}`, {});
        return data;
    },

    // ── Dosen PBL ──────────────────────────────────────────────────────
    getDosenPbl: async (params: { idBlok: number; limit?: number; page?: number; keyword?: string }): Promise<DosenPblListResponse> => {
        const { idBlok: id_blok, ...rest } = params;
        const { data } = await axiosInstance.get(`${BASE}/blok/list-dosen-pbl`, {
            params: { id_blok, ...rest }
        });
        return data;
    },

    createDosenPbl: async (payload: CreateDosenPblPayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE}/blok/tambah-dosen-pbl`, {
            id_blok: payload.idBlok,
            id_dosen: payload.idDosen,
            kelompokpbl: payload.kelompokpbl
        });
        return data;
    },

    updateDosenPbl: async (id: number, payload: UpdateDosenPblPayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE}/blok/update-dosen-pbl/${id}`, {
            id_dosen: payload.idDosen,
            kelompokpbl: payload.kelompokpbl
        });
        return data;
    },

    deleteDosenPbl: async (id: number): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE}/blok/delete-dosen-pbl/${id}`, {});
        return data;
    },

    // ── Dosen Trainer ──────────────────────────────────────────────────
    getDosenTrainer: async (params: { idBlok: number; limit?: number; page?: number; keyword?: string }): Promise<DosenTrainerListResponse> => {
        const { idBlok: id_blok, ...rest } = params;
        const { data } = await axiosInstance.get(`${BASE}/blok/list-dosen-trainer`, {
            params: { id_blok, ...rest }
        });
        return data;
    },

    createDosenTrainer: async (payload: CreateDosenTrainerPayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE}/blok/tambah-dosen-trainer`, {
            id_blok: payload.idBlok,
            id_dosen: payload.idDosen,
            kelompokpbl: payload.kelompokpbl
        });
        return data;
    },

    updateDosenTrainer: async (id: number, payload: UpdateDosenTrainerPayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE}/blok/update-dosen-trainer/${id}`, {
            id_dosen: payload.idDosen,
            kelompokpbl: payload.kelompokpbl
        });
        return data;
    },

    deleteDosenTrainer: async (id: number): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE}/blok/delete-dosen-trainer/${id}`, {});
        return data;
    },

    // ── Kehadiran ──────────────────────────────────────────────────────
    getKehadiranBlok: async (idBlok: number, type: KehadiranType): Promise<{ data: KehadiranBlokItem[] }> => {
        const { data } = await axiosInstance.get(`${BASE}/blok/list-kehadiran-blok`, {
            params: { id_blok: idBlok, type },
        });
        return data;
    },
};
