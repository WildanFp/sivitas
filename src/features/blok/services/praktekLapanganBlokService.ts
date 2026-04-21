import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";
import {
    ListPraktekLapanganParams,
    ListPraktekLapanganResponse,
    CreatePraktekLapanganPayload,
    UpdatePraktekLapanganPayload,
    UpdatePresentasiPlPayload,
    UpdateNilaiPlPayload
} from "../types/praktekLapangan";

const BASE_PATH = `${SERVICE_PATHS.AKADEMIK}/blok`;

export const praktekLapanganBlokService = {
    getList: async (params: ListPraktekLapanganParams): Promise<ListPraktekLapanganResponse> => {
        const { data } = await axiosInstance.get(`${BASE_PATH}/list-blok-pl`, { params });
        return data;
    },

    create: async (payload: CreatePraktekLapanganPayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE_PATH}/tambah-blok-pl`, payload);
        return data;
    },

    update: async (id: number, payload: UpdatePraktekLapanganPayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE_PATH}/update-blok-pl/${id}`, payload);
        return data;
    },

    delete: async (id: number): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE_PATH}/delete-blok-pl/${id}`);
        return data;
    },

    updatePresentasiBlok: async (id: number, payload: UpdatePresentasiPlPayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE_PATH}/update-presentasi-blok-pl/${id}`, payload);
        return data;
    },

    updatePresentasiIndividu: async (id: number, payload: UpdatePresentasiPlPayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE_PATH}/update-presentasi-individu-blok-pl/${id}`, payload);
        return data;
    },

    updateNilai: async (id: number, payload: UpdateNilaiPlPayload): Promise<any> => {
        const { data } = await axiosInstance.post(`${BASE_PATH}/update-nilai-pl/${id}`, payload);
        return data;
    },
};
