import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import type {
  SeminarDetailResponse,
  UpdateSeminarStatusBody,
  UpdateSeminarStatusResponse,
} from "../types";

const BASE = `${SERVICE_PATHS.AKADEMIK}/dosen/tugas-akhir`;

export const jadwalSeminarService = {
  /**
   * Fetch seminar detail including dosen information
   */
  getSeminarDetail: async (idSeminar: number): Promise<SeminarDetailResponse> => {
    const { data } = await axiosInstance.get(`${BASE}/seminar/${idSeminar}`);
    return data;
  },

  /**
   * Update seminar status
   */
  updateSeminarStatus: async (
    body: UpdateSeminarStatusBody
  ): Promise<UpdateSeminarStatusResponse> => {
    const { data } = await axiosInstance.post(`${BASE}/seminar/status`, body);
    return data;
  },
};
