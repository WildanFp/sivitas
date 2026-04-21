import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";
import {
    AkademikBlokTugasProject,
    CreateTugasBlokPayload,
    TugasBlokListResponse,
    UpdateTugasBlokPayload
} from "../types/tugas";

export const tugasBlokService = {
    getTugasBlok: async (params: {
        idBlok?: number,
        idJadwal?: number,
        limit?: number,
        page?: number,
        offset?: number,
        keyword?: string
    }): Promise<TugasBlokListResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/list-tugas-blok`, {
            params,
        });
        return data;
    },

    getDetailTugas: async (id: number): Promise<AkademikBlokTugasProject> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/detail-tugas-blok/${id}`);
        return data.data;
    },

    createTugasBlok: async (payload: CreateTugasBlokPayload): Promise<AkademikBlokTugasProject> => {
        const formData = new FormData();

        // Append simple fields
        formData.append('idJadwal', String(payload.idJadwal));
        if (payload.deskripsiTugas) formData.append('deskripsiTugas', payload.deskripsiTugas);
        formData.append('kategoriTugasproject', String(payload.kategoriTugasproject));
        formData.append('idJenistugas', String(payload.idJenistugas));
        formData.append('bobot', String(payload.bobot));
        if (payload.targetSelesai) formData.append('targetSelesai', payload.targetSelesai);
        if (payload.jamTargetSelesai) formData.append('jamTargetSelesai', payload.jamTargetSelesai);

        // Boolean to string/number if backend expects 1/0 or 'true'/'false'
        // Based on backend interface expecting boolean | number, FormData sends string 'true'/'false' usually
        // Let's send 'true' or 'false' and backend z.coerce.boolean() handles it
        formData.append('adaKelompok', String(payload.adaKelompok));
        formData.append('adaPresentasi', String(payload.adaPresentasi));

        if (payload.file) {
            formData.append('file', payload.file);
        }

        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/tambah-tugas-blok`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return data.data;
    },

    updateTugasBlok: async ({ id, payload }: { id: number; payload: Omit<UpdateTugasBlokPayload, 'id'> }): Promise<AkademikBlokTugasProject> => {
        const formData = new FormData();

        if (payload.idJadwal) formData.append('idJadwal', String(payload.idJadwal));
        if (payload.deskripsiTugas !== undefined) formData.append('deskripsiTugas', payload.deskripsiTugas);
        if (payload.kategoriTugasproject) formData.append('kategoriTugasproject', String(payload.kategoriTugasproject));
        if (payload.idJenistugas) formData.append('idJenistugas', String(payload.idJenistugas));
        if (payload.bobot !== undefined) formData.append('bobot', String(payload.bobot));
        if (payload.targetSelesai) formData.append('targetSelesai', payload.targetSelesai);
        if (payload.jamTargetSelesai) formData.append('jamTargetSelesai', payload.jamTargetSelesai);

        if (payload.adaKelompok !== undefined) formData.append('adaKelompok', String(payload.adaKelompok));
        if (payload.adaPresentasi !== undefined) formData.append('adaPresentasi', String(payload.adaPresentasi));

        if (payload.file && typeof payload.file !== 'string') {
            formData.append('file', payload.file);
        }

        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/update-tugas-blok/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return data.data;
    },

    deleteTugasBlok: async (id: number): Promise<void> => {
        await axiosInstance.delete(`${SERVICE_PATHS.AKADEMIK}/blok/delete-tugas-blok/${id}`);
    }
};
