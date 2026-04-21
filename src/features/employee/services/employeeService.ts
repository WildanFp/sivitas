import {
  PegawaiResponse,
  PegawaiParams,
  CreatePegawaiPayload,
  CreatePegawaiResponse,
  UpdatePegawaiPayload,
  UpdatePegawaiResponse,
  ListAgamaResponse,
  ListKotaResponse,
  ListProvinsiResponse,
  ListJenisKepegawaianResponse,
  ListStatusPernikahanResponse,
  DetailPegawaiResponse
} from "../types";
import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";

export const employeeService = {
  getPegawai: async (params?: PegawaiParams): Promise<PegawaiResponse> => {
    const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/pegawai/list-pegawai`, {
      params,
    });
    return data;
  },

  getPegawaiDetail: async (id: number): Promise<DetailPegawaiResponse> => {
    const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/pegawai/detail-pegawai/${id}`);
    return data;
  },

  createPegawai: async (payload: CreatePegawaiPayload): Promise<CreatePegawaiResponse> => {
    const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/pegawai/tambah-pegawai`, payload);
    return data;
  },

  updatePegawai: async (id: number, payload: UpdatePegawaiPayload): Promise<UpdatePegawaiResponse> => {
    const { data } = await axiosInstance.post(`${SERVICE_PATHS.AKADEMIK}/pegawai/update-pegawai/${id}`, payload);
    return data;
  },

  deletePegawai: async (id: number): Promise<void> => {
    await axiosInstance.delete(`${SERVICE_PATHS.AKADEMIK}/pegawai/delete-pegawai/${id}`);
  },


};
