import {
    AkademikBlokResponse,
    AkademikBlokParams,
    CreateAkademikBlokPayload,
    CreateAkademikBlokResponse,
    AkademikBlokGroupResponse,
    DeleteAkademikBlokResponse,
    UpdateAkademikBlokPayload,
    KomponenEvaluasiListResponse,
    CreateKomponenEvaluasiPayload,
    UpdateKomponenEvaluasiPayload,
    AkademikBlok,
    CreateJadwalBlokPayload,
    UpdateJadwalBlokPayload,
    GetBlockListBerkasBlokResponse,
} from "../types";

import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";

export const blokService = {
    getBlok: async (params?: AkademikBlokParams): Promise<AkademikBlokResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/list-akademik-blok`, {
            params,
        });
        return data;
    },

    getBlokDetail: async (id: string | number): Promise<AkademikBlok> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/detail-akademik-blok/${id}`);
        return data.data;
    },

    getBlokGroup: async (params?: AkademikBlokParams): Promise<AkademikBlokGroupResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/list-akademik-blok-group`, {
            params,
        });
        return data;
    },

    createBlok: async (payload: CreateAkademikBlokPayload): Promise<CreateAkademikBlokResponse> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/tambah-akademik-blok`, payload);
        return data;
    },

    updateBlok: async ({ id, payload }: { id: string | number; payload: UpdateAkademikBlokPayload }): Promise<AkademikBlok> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/update-akademik-blok/${id}`, payload);
        return data.data;
    },

    deleteBlok: async (idBlok: string | number): Promise<DeleteAkademikBlokResponse> => {
        const { data } = await axiosInstance.delete(`${SERVICE_PATHS.AKADEMIK}/blok/delete-akademik-blok/${idBlok}`);
        return data;
    },

    // Komponen Evaluasi
    getKomponenEvaluasi: async (idBlok: string | number): Promise<KomponenEvaluasiListResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/list-komponenevaluasi-blok`, {
            params: { idBlok }
        });
        return data;
    },

    updateKomponenEvaluasi: async ({ id, payload }: { id: string | number; payload: UpdateKomponenEvaluasiPayload }): Promise<any> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/update-komponenevaluasi-blok/${id}`, {
            ...payload,
            bobot: payload.bobot !== undefined ? Number(payload.bobot) : undefined
        });
        return data;
    },

    createKomponenEvaluasi: async (payload: CreateKomponenEvaluasiPayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/tambah-komponenevaluasi-blok`, {
            ...payload,
            idBlok: Number(payload.idBlok),
            bobot: Number(payload.bobot)
        });
        return data;
    },

    // Jadwal Blok
    getJadwal: async (params: { idBlok: number | string }): Promise<any> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/list-jadwal-blok`, { params });
        return data;
    },

    getJadwalDetail: async (id: number | string): Promise<any> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/detail-jadwal-blok/${id}`);
        return data.data;
    },

    manualOpen: async (id: number | string): Promise<any> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/manual-open-jadwal-blok/${id}`);
        return data;
    },

    manualClose: async (id: number | string): Promise<any> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/manual-close-jadwal-blok/${id}`);
        return data;
    },

    updatePresensiStatus: async (payload: { idPresensi: number; statusKehadiran: number }): Promise<any> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/change-status-presence`, {
            idPresensi: payload.idPresensi,
            statusKehadiran: payload.statusKehadiran
        });
        return data;
    },

    getKehadiranList: async (idJadwal: number | string, type: string): Promise<any> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/list-kehadiran-blok`, {
            params: { idJadwal, type }
        });
        return data;
    },

    getMateriList: async (idJadwal: number | string): Promise<any> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/list-jadwal-blok-materi`, {
            params: { idJadwal }
        });
        return data;
    },

    addMateri: async (formData: FormData): Promise<any> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/tambah-jadwal-blok-materi`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return data;
    },

    deleteMateri: async (id: number | string): Promise<any> => {
        const { data } = await axiosInstance.delete(`${SERVICE_PATHS.AKADEMIK}/blok/delete-jadwal-blok-materi/${id}`);
        return data;
    },

    createJadwal: async (payload: CreateJadwalBlokPayload): Promise<any> => {
        const formData = new FormData();

        // Map camelCase to snake_case for the API
        const mapping: Record<string, string> = {
            idBlok: 'id_blok',
            idJeniskuliah: 'id_jeniskuliah',
            idsBidangIlmu: 'ids_bidang_ilmu',
            topikKuliah: 'topik_kuliah',
            jamMulai: 'jam_mulai',
            jamSelesai: 'jam_selesai',
            idLokasi: 'id_lokasi',
            idDosen: 'id_dosen',
            idDosentamu: 'id_dosentamu',
            idDosenKlinik: 'id_dosen_klinik',
            kodeKelas: 'kode_kelas',
            kelompokpbls: 'kelompokpbls',
            kodeJadwal: 'kode_jadwal',
            themeColor: 'theme_color',
            reminderDate: 'reminder_date',
            reminderTime: 'reminder_time',
            linkSuratKesediaan: 'link_surat_kesediaan',
            suratKetersedian: 'surat_ketersedian'
        };

        Object.keys(payload).forEach(key => {
            const val = (payload as any)[key];
            if (val !== undefined && val !== null) {
                const apiKey = mapping[key] || key;
                formData.append(apiKey, val);
            }
        });

        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/tambah-jadwal-blok`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return data;
    },

    updateJadwal: async ({ id, payload }: { id: number | string; payload: UpdateJadwalBlokPayload }): Promise<any> => {
        const formData = new FormData();

        // Map camelCase to snake_case for the API
        const mapping: Record<string, string> = {
            idBlok: 'id_blok',
            idJeniskuliah: 'id_jeniskuliah',
            idsBidangIlmu: 'ids_bidang_ilmu',
            topikKuliah: 'topik_kuliah',
            jamMulai: 'jam_mulai',
            jamSelesai: 'jam_selesai',
            idLokasi: 'id_lokasi',
            idDosen: 'id_dosen',
            idDosentamu: 'id_dosentamu',
            idDosenKlinik: 'id_dosen_klinik',
            kodeKelas: 'kode_kelas',
            kelompokpbls: 'kelompokpbls',
            kodeJadwal: 'kode_jadwal',
            themeColor: 'theme_color',
            reminderDate: 'reminder_date',
            reminderTime: 'reminder_time',
            linkSuratKesediaan: 'link_surat_kesediaan',
            suratKetersedian: 'surat_ketersedian'
        };

        Object.keys(payload).forEach(key => {
            const val = (payload as any)[key];
            if (val !== undefined && val !== null) {
                const apiKey = mapping[key] || key;
                formData.append(apiKey, val);
            }
        });

        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/update-jadwal-blok/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return data;
    },

    deleteJadwal: async (id: number | string): Promise<any> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/blok/delete-jadwal-blok/${id}`);
        return data;
    },
    getPblGroupSummary: async (idBlok: number | string): Promise<any> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/pbl-group-summary`, {
            params: { id_blok: idBlok }
        });
        return data;
    },

    getBlockFiles: async (idBlok: number | string): Promise<GetBlockListBerkasBlokResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/blok/list-berkas-blok`, {
            params: { idBlok }
        });
        return data;
    }
};



