import axiosInstance from "@/services/axiosInstance";
import type { ListUktParams, ListUktResponse, UktItem } from "../types";

const uktService = {
    getUkt: async (params: ListUktParams): Promise<ListUktResponse> => {
        const response = await axiosInstance.get("/layanan/admin/pengajuan-ukt/list", { params });
        return response.data;
    },

    getUktDetail: async (id: number) => {
        const response = await axiosInstance.get(`/layanan/admin/pengajuan-ukt/detail/${id}`);
        return response.data;
    },
};

export { uktService };
