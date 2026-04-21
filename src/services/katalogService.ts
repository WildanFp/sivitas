import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";

// ── Types ─────────────────────────────────────────────────────────────

export interface BaseCatalogResponse<T> {
    result: string;
    detail: string;
    code: number;
    data: T[];
    message?: string;
}

export interface Agama {
    idAgama: number;
    namaAgama: string;
}

export interface Kota {
    idKota: number;
    namaKota: string;
    idProvinsi?: number;
    namaProvinsi?: string;
}

export interface Provinsi {
    idProvinsi: number;
    namaProvinsi: string;
}

export interface JenisKepegawaian {
    idJenisKepegawaian: number;
    namaJenisKepegawaian: string;
}

export interface StatusPernikahan {
    idStatuspernikahan: number;
    namaStatuspernikahan: string;
}

export interface JalurPenerimaan {
    idJalurpenerimaan: number;
    namaJalurpenerimaan: string;
}

export interface KelompokMatakuliah {
    idKelompokMatakuliah: number;
    deskripsi: string;
}

export interface Metodekuliah {
    idMetodekuliah: number;
    deskripsi: string;
}

export type ListAgamaResponse = BaseCatalogResponse<Agama>;
export type ListKotaResponse = BaseCatalogResponse<Kota>;
export type ListProvinsiResponse = BaseCatalogResponse<Provinsi>;
export type ListJenisKepegawaianResponse = BaseCatalogResponse<JenisKepegawaian>;
export type ListStatusPernikahanResponse = BaseCatalogResponse<StatusPernikahan>;
export type ListJalurPenerimaanResponse = BaseCatalogResponse<JalurPenerimaan>;
export type ListKelompokMatakuliahResponse = BaseCatalogResponse<KelompokMatakuliah>;
export type ListMetodekuliahResponse = BaseCatalogResponse<Metodekuliah>;

export interface RsRekanan {
    idRsrekanan: number;
    namaRs: string;
    alamat?: string;
}

export type ListRsRekananResponse = BaseCatalogResponse<RsRekanan>;

export interface TaskType {
    idJenistugas: number;
    nama: string;
    keterangan?: string | null;
}

export type ListTaskTypeResponse = BaseCatalogResponse<TaskType>;

// ── Service ───────────────────────────────────────────────────────────

export const katalogService = {
    getAgama: async (): Promise<ListAgamaResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/katalog/list-katalog-agama`
        );
        return data;
    },

    getKota: async (): Promise<ListKotaResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/katalog/list-katalog-kota`
        );
        return data;
    },

    getProvinsi: async (): Promise<ListProvinsiResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/katalog/list-katalog-provinsi`
        );
        return data;
    },

    getJenisKepegawaian: async (): Promise<ListJenisKepegawaianResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/katalog/list-katalog-jeniskepegawaian`
        );
        return data;
    },

    getStatusPernikahan: async (): Promise<ListStatusPernikahanResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/katalog/list-katalog-statuspernikahan`
        );
        return data;
    },

    getJalurPenerimaan: async (): Promise<ListJalurPenerimaanResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/katalog/list-katalog-jalurpenerimaan`
        );
        return data;
    },

    getKelompokMatakuliah: async (): Promise<ListKelompokMatakuliahResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/list-katalog-kelompok-mk`
        );
        return data;
    },

    getMetodekuliah: async (): Promise<ListMetodekuliahResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/list-katalog-metodekuliah`
        );
        return data;
    },

    getJenisKuliah: async (): Promise<any> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/list-katalog-jeniskuliah`
        );
        return data;
    },

    getLokasi: async (): Promise<any> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/katalog/list-katalog-lokasi`
        );
        return data;
    },

    getBidangIlmu: async (): Promise<any> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/katalog/list-katalog-bidangilmu`
        );
        return data;
    },

    getDosenTamu: async (): Promise<any> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/katalog/list-katalog-dosentamu`
        );
        return data;
    },

    getTaskType: async (): Promise<ListTaskTypeResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/katalog/list-katalog-jenistugas`
        );
        return data;
    },

    getRsRekanan: async (): Promise<ListRsRekananResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/katalog/list-katalog-rsrekanan`
        );
        return data;
    },
};


