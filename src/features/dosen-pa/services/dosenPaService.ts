import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import type {
    JadwalBimbinganParams,
    JadwalBimbinganResponse,
    TambahJadwalBimbinganBody,
    TambahJadwalResponse,
    UpdateStatusBimbinganBody,
    UpdateStatusResponse,
    DosenBimbinganResponse,
} from "../types/dosenPa";

const BASE = `${SERVICE_PATHS.AKADEMIK}/dosen`;

export const dosenPaService = {
    // Get guidance schedules
    getJadwalBimbingan: async (
        params?: JadwalBimbinganParams
    ): Promise<JadwalBimbinganResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/list-jadwal-bimbingan`, {
            params,
        });
        return data;
    },

    // Add new guidance schedule
    tambahJadwalBimbingan: async (
        body: TambahJadwalBimbinganBody
    ): Promise<TambahJadwalResponse> => {
        const { data } = await axiosInstance.post(
            `${BASE}/tambah-jadwal-bimbingan`,
            body
        );
        return data;
    },

    // Update guidance status
    updateStatusBimbingan: async (
        body: UpdateStatusBimbinganBody
    ): Promise<UpdateStatusResponse> => {
        const { data } = await axiosInstance.post(`${BASE}/status-jadwal-bimbingan`, body);
        return data;
    },

    // Get PA students (guidance relations)
    getDosenBimbingan: async (): Promise<DosenBimbinganResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/dosen-bimbingan`);
        return data;
    },

    // Count guidance
    countJadwalBimbingan: async (): Promise<any> => {
        const { data } = await axiosInstance.get(`${BASE}/count-jadwal-bimbingan`);
        return data;
    },

    // Count PA students
    countMahasiswaBimbingan: async (): Promise<any> => {
        const { data } = await axiosInstance.get(`${BASE}/count-mahasiswa-bimbingan`);
        return data;
    },
};
