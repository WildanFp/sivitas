import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";
import { DosenListParams, DosenListResponse, globalService } from "@/services/globalService";
import type {
  CreateDosenPayload,
  CreateDosenResponse,
  DosenDetailResponse,
  UpdateDosenPayload,
  UpdateDosenResponse,
} from "../types";

export const dosenService = {
  getDosen: (params?: DosenListParams): Promise<DosenListResponse> => {
    return globalService.getDosen(params);
  },

  getDosenDetail: async (id: number): Promise<DosenDetailResponse> => {
    const { data } = await axiosInstance.get(
      `${SERVICE_PATHS.AKADEMIK}/dosen/detail-dosen/${id}`,
    );
    return data;
  },

  createDosen: async (payload: CreateDosenPayload): Promise<CreateDosenResponse> => {
    const { data } = await axiosInstance.post(
      `${SERVICE_PATHS.AKADEMIK}/dosen/tambah-dosen`,
      payload,
    );
    return data;
  },

  updateDosen: async (
    id: number,
    payload: UpdateDosenPayload,
  ): Promise<UpdateDosenResponse> => {
    const { data } = await axiosInstance.post(
      `${SERVICE_PATHS.AKADEMIK}/dosen/update-dosen/${id}`,
      payload,
    );
    return data;
  },

  deleteDosen: async (id: number): Promise<void> => {
    await axiosInstance.delete(`${SERVICE_PATHS.AKADEMIK}/dosen/delete-dosen/${id}`);
  },
};

