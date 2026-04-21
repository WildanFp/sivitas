import {
    ListMataKuliahResponse,
    ListMataKuliahParams,
    CreateMataKuliahPayload,
    CreateMataKuliahResponse,
    UpdateMataKuliahPayload,
    UpdateMataKuliahResponse,
} from "../types";
import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";

export const mataKuliahService = {
    getMataKuliah: async (params?: ListMataKuliahParams): Promise<ListMataKuliahResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/list-katalog-matakuliah`, {
            params,
        });
        return data;
    },

    createMataKuliah: async (payload: CreateMataKuliahPayload): Promise<CreateMataKuliahResponse> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/katalog/tambah-katalog-matakuliah`, payload);
        return data;
    },

    updateMataKuliah: async (id: number, payload: UpdateMataKuliahPayload): Promise<UpdateMataKuliahResponse> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/katalog/update-katalog-matakuliah/${id}`, payload);
        return data;
    },

    deleteMataKuliah: async (id: number): Promise<void> => {
        await axiosInstance.delete(`${SERVICE_PATHS.AKADEMIK}/katalog/delete-katalog-matakuliah/${id}`);
    },
};
