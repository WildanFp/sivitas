import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";

import { AssignPAData, DeletePAData, DefaultResponse } from "../types";

export const thesisAdvisorService = {
    assignPA: async (payload: AssignPAData): Promise<DefaultResponse> => {
        const { data } = await axiosInstance.post(
            `${SERVICE_PATHS.AKADEMIK}/mahasiswa/assign-pa-mahasiswa`,
            payload
        );
        return data;
    },

    deletePA: async (payload: DeletePAData): Promise<DefaultResponse> => {
        const { data } = await axiosInstance.post(
            `${SERVICE_PATHS.AKADEMIK}/mahasiswa/delete-pa-mahasiswa`,
            payload
        );
        return data;
    },
};
