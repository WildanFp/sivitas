import axiosInstance from "@/services/axiosInstance";
import type { ListTranskripParams, ListTranskripResponse, DetailTranskripResponse } from "../types";

const transkripService = {
    getList: async (params: ListTranskripParams): Promise<ListTranskripResponse> => {
        const response = await axiosInstance.get("/layanan/admin/transkrip/list", { params });
        return response.data;
    },

    getDetail: async (id: number) => {
        const response = await axiosInstance.get(`/layanan/admin/transkrip/detail/${id}`);
        return response.data;
    },
};

export { transkripService };
