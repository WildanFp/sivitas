import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import type {
    PraktikumMahasiswaParams,
    PraktikumMahasiswaResponse,
} from "../types/praktikum";

const BASE = `${SERVICE_PATHS.AKADEMIK}/mahasiswa`;

export const praktikumMahasiswaService = {
    getListPraktikum: async (
        params: PraktikumMahasiswaParams,
    ): Promise<PraktikumMahasiswaResponse> => {
        const { data } = await axiosInstance.get(`${BASE}/list-praktikum-blok`, {
            params,
        });
        return data;
    },
};
