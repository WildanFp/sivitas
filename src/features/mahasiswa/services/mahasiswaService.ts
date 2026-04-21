import {
    CreateMahasiswaPayload,
    CreateMahasiswaResponse,
    UpdateMahasiswaPayload,
    UpdateMahasiswaResponse,
    DetailMahasiswaResponse
} from "../types";
import { ListMahasiswaParams, ListMahasiswaResponse, globalService } from "@/services/globalService";
import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";

export const mahasiswaService = {
    getMahasiswa: (params?: ListMahasiswaParams): Promise<ListMahasiswaResponse> => {
        return globalService.getMahasiswa(params);
    },

    getMahasiswaDetail: async (id: number): Promise<DetailMahasiswaResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/mahasiswa/detail-mahasiswa/${id}`);
        return data;
    },

    createMahasiswa: async (payload: CreateMahasiswaPayload): Promise<CreateMahasiswaResponse> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/mahasiswa/tambah-mahasiswa`, payload);
        return data;
    },

    updateMahasiswa: async (id: number, payload: UpdateMahasiswaPayload): Promise<UpdateMahasiswaResponse> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/mahasiswa/update-mahasiswa/${id}`, payload);
        return data;
    },

    deleteMahasiswa: async (id: number): Promise<void> => {
        await axiosInstance.delete(`${SERVICE_PATHS.AKADEMIK}/mahasiswa/delete-mahasiswa/${id}`);
    },


};
