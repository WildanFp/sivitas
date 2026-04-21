import axiosInstance from "@/services/axiosInstance";
import type {
    ListPengembalianUktParams,
    ListPengembalianUktResponse,
    PengembalianUktDetailResponse,
} from "../types";

const pengembalianUktService = {
    getPengembalianUkt: async (params: ListPengembalianUktParams): Promise<ListPengembalianUktResponse> => {
        const response = await axiosInstance.get("/layanan/admin/ukt/list", { params });
        return response.data;
    },

    getPengembalianUktDetail: async (id: number): Promise<PengembalianUktDetailResponse> => {
        const response = await axiosInstance.get(`/layanan/admin/ukt/detail/${id}`);
        return response.data;
    },
};

export { pengembalianUktService };
