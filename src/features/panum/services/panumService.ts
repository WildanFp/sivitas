import axios from "axios";
import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import type {
    PanumInformasiItem,
    JadwalRotasiPanumItem,
    LogbookPanumItem,
    KelompokRekananPanumItem,
    GroubActivityItem,
    GetJadwalPanumParams,
    GetPanumLogbookParams,
} from "../types";

const BASE = `${SERVICE_PATHS.AKADEMIK}/mahasiswa`;

export interface GetInformasiPanumResponse {
    data: PanumInformasiItem[];
    total_data?: number;
}

export interface GetInformasiKelompokPanumResponse {
    data: GroubActivityItem[];
    kelompok_rekanan_panum: KelompokRekananPanumItem[];
}

export interface GetJadwalPanumResponse {
    data: JadwalRotasiPanumItem[];
}

export interface GetPanumLogbookResponse {
    data: LogbookPanumItem[];
}

const emptyInformasiPanum: GetInformasiPanumResponse = {
    data: [],
    total_data: 0,
};
const emptyInformasiKelompokPanum: GetInformasiKelompokPanumResponse = {
    data: [],
    kelompok_rekanan_panum: [],
};

export const panumService = {
    getInformasiPanum: async (
        params?: { limit?: number; offset?: number }
    ): Promise<GetInformasiPanumResponse> => {
        try {
            const { data } = await axiosInstance.get(`${BASE}/informasi-panum`, {
                params: params ?? { limit: 10, offset: 0 },
            });
            const res = data?.data ?? data ?? [];
            const arr = Array.isArray(res) ? res : res?.data ?? [];
            return {
                data: arr,
                total_data: data?.total_data ?? data?.total ?? arr.length,
            };
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response?.status === 404) {
                return emptyInformasiPanum;
            }
            throw err;
        }
    },

    getInformasiKelompokPanum: async (
        params?: { limit?: number; offset?: number }
    ): Promise<GetInformasiKelompokPanumResponse> => {
        try {
            const { data } = await axiosInstance.get(
                `${BASE}/informasi-kelompok-panum`,
                { params: params ?? { limit: 10, offset: 0 } }
            );
            return {
                data: data?.data ?? data ?? [],
                kelompok_rekanan_panum:
                    data?.kelompok_rekanan_panum ?? data?.kelompokRekananPanum ?? [],
            };
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response?.status === 404) {
                return emptyInformasiKelompokPanum;
            }
            throw err;
        }
    },

    getJadwalPanum: async (
        params?: GetJadwalPanumParams
    ): Promise<JadwalRotasiPanumItem[]> => {
        try {
            const { data } = await axiosInstance.get(`${BASE}/jadwal-panum`, {
                params: params ?? { limit: 25, offset: 0 },
            });
            const res = data?.data ?? data ?? [];
            return Array.isArray(res) ? res : [];
        } catch (err: unknown) {
            if (axios.isAxiosError(err) && err.response?.status === 404) {
                return [];
            }
            throw err;
        }
    },

    getPanumLogbook: async (
        params: GetPanumLogbookParams
    ): Promise<LogbookPanumItem[]> => {
        const q = {
            limit: params.limit ?? 1000,
            offset: params.offset ?? 0,
            idJadwalrotasiPanum:
                params.idJadwalrotasiPanum ?? params.id_jadwalrotasi_panum,
        };
        const { data } = await axiosInstance.get(`${BASE}/panum-logbook`, {
            params: q,
        });
        const res = data?.data ?? data ?? [];
        return Array.isArray(res) ? res : [];
    },

    getKegiatanCoassList: async (): Promise<
        { idKegiatancoass: number; nama: string }[]
    > => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/katalog/list-katalog-jeniskcoass`,
            { params: { limit: 500, offset: 0 } }
        );
        const res = data?.data ?? data ?? [];
        const arr = Array.isArray(res) ? res : res?.data ?? [];
        return arr.map((d: Record<string, unknown>) => ({
            idKegiatancoass: Number(d.idKegiatancoass ?? d.id_kegiatancoass ?? 0),
            nama: String(d.nama ?? d.nama_kegiatan ?? ""),
        }));
    },

    postPengisianLogbook: async (
        formData: FormData
    ): Promise<{ idLogbookPanum?: number }> => {
        const { data } = await axiosInstance.post(
            `${BASE}/pengisian-panum-logbook`,
            formData,
            {
                headers: { "Content-Type": "multipart/form-data" },
            }
        );
        return data?.data ?? data ?? {};
    },
};
