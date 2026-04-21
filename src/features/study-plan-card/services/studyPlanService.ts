import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import { ListKrsParams, ListKrsResponse } from "../types";

export const studyPlanService = {
    getKrsList: async (params?: ListKrsParams): Promise<ListKrsResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/mahasiswa/krs-list`, { params });
        return data;
    },

    getSemesters: async (): Promise<{ result: string; data: number[] }> => {
        // Assuming there will be an endpoint or we can derive it
        // The backend has getSemesterMahasiswa, let's verify if there's a route for it
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/mahasiswa/krs-semesters`);
        return data;
    },

    syncKrs: async (): Promise<{ result: string; detail: string }> => {
        const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/mahasiswa/sync-khs-krs`);
        return data;
    }
};
