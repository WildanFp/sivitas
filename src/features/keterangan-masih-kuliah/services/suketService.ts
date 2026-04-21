import axiosInstance from "@/services/axiosInstance";
import type { ListSuketParams, ListSuketResponse, SuketItem } from "../types";

const suketService = {
    getSuket: async (params: ListSuketParams): Promise<ListSuketResponse> => {
        const response = await axiosInstance.get("/layanan/admin/suket/list", { params });
        return response.data;
    },

    getSuketDetail: async (id: string) => {
        const response = await axiosInstance.get(`/layanan/admin/suket/detail/${id}`);
        return response.data;
    },
};

export { suketService };
