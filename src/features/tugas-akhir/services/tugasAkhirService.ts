import axiosInstance from "@/services/axiosInstance";
import { SERVICE_PATHS } from "@/constants/services";
import type {
    PeriodeTugasAkhir,
    TugasAkhirJudul,
    TugasAkhirSeminar,
    TugasAkhirBimbingan,
    CreateJudulBody,
    CreateSeminarBody,
    CreateBimbinganBody,
} from "../types";

const DOSEN_BASE = `${SERVICE_PATHS.AKADEMIK}/dosen`;
const MAHASISWA_BASE = `${SERVICE_PATHS.AKADEMIK}/mahasiswa/tugas-akhir`;

export interface DosenOption {
    idDosen: number;
    namaDosen: string;
    nip?: string;
}

export const tugasAkhirService = {
    getListDosen: async (): Promise<DosenOption[]> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/dosen/list-dosen`,
            { params: { limit: 500, offset: 0 } }
        );
        const arr = data?.data ?? data ?? [];
        const list = Array.isArray(arr) ? arr : [];
        return list.map((d: Record<string, unknown>) => ({
            idDosen: Number(d.idDosen ?? d.id_dosen ?? 0),
            namaDosen: String(d.namaDosen ?? d.nama_dosen ?? ""),
            nip: (d.nip ?? d.noIndukPegawai ?? d.no_induk_pegawai) as string | undefined,
        }));
    },

    getPeriodeAktif: async (): Promise<PeriodeTugasAkhir[]> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/dosen/periode`);
        return data?.data ?? data ?? [];
    },

    getMyJudul: async (idMahasiswa: number): Promise<TugasAkhirJudul[]> => {
        const { data } = await axiosInstance.get(`${MAHASISWA_BASE}/judul`, {
            params: { idMahasiswa }
        });
        return data?.data ?? data ?? [];
    },

    createJudul: async (
        body: CreateJudulBody,
        files?: {
            proposal_file?: File;
            khs_file?: File;
            application_form_file?: File;
        }
    ): Promise<{ idTugasAkhirJudul: number }> => {
        const formData = new FormData();
        Object.entries(body).forEach(([k, v]) => {
            if (v !== undefined && v !== null) formData.append(k, String(v));
        });
        if (files?.proposal_file) formData.append("proposal_file", files.proposal_file);
        if (files?.khs_file) formData.append("khs_file", files.khs_file);
        if (files?.application_form_file) formData.append("application_form_file", files.application_form_file);

        const { data } = await axiosInstance.post(`${MAHASISWA_BASE}/judul`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return data?.data ?? data ?? {};
    },

    updateJudul: async (
        id: number,
        body: Partial<CreateJudulBody>,
        files?: {
            proposal_file?: File;
            khs_file?: File;
            application_form_file?: File;
        }
    ): Promise<void> => {
        const formData = new FormData();
        Object.entries(body).forEach(([k, v]) => {
            if (v !== undefined && v !== null) formData.append(k, String(v));
        });
        if (files?.proposal_file) formData.append("proposal_file", files.proposal_file);
        if (files?.khs_file) formData.append("khs_file", files.khs_file);
        if (files?.application_form_file) formData.append("application_form_file", files.application_form_file);

        await axiosInstance.post(`${MAHASISWA_BASE}/judul/${id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    },

    submitJudul: async (id: number): Promise<void> => {
        await axiosInstance.post(`${MAHASISWA_BASE}/judul/${id}/submit`);
    },

    getSeminarsByJudul: async (idJudul: number): Promise<TugasAkhirSeminar[]> => {
        const { data } = await axiosInstance.get(`${MAHASISWA_BASE}/seminar/${idJudul}`);
        return data?.data ?? data ?? [];
    },

    createSeminar: async (
        body: CreateSeminarBody,
        turnitinFile?: File
    ): Promise<{ idTugasAkhirSeminar: number }> => {
        const formData = new FormData();
        Object.entries(body).forEach(([k, v]) => {
            if (v !== undefined && v !== null) formData.append(k, String(v));
        });
        if (turnitinFile) formData.append("turnitin_file", turnitinFile);

        const { data } = await axiosInstance.post(`${MAHASISWA_BASE}/seminar`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return data?.data ?? data ?? {};
    },

    getMyBimbingan: async (): Promise<TugasAkhirBimbingan[]> => {
        const { data } = await axiosInstance.get(`${MAHASISWA_BASE}/bimbingan`);
        return data?.data ?? data ?? [];
    },

    createBimbingan: async (body: CreateBimbinganBody): Promise<{ idTugasAkhirBimbingan: number }> => {
        const { data } = await axiosInstance.post(`${MAHASISWA_BASE}/bimbingan`, body);
        return data?.data ?? data ?? {};
    },

    updateBimbingan: async (
        id: number,
        body: Partial<CreateBimbinganBody>
    ): Promise<void> => {
        await axiosInstance.post(`${MAHASISWA_BASE}/bimbingan/${id}`, body);
    },

    deleteBimbingan: async (id: number): Promise<void> => {
        await axiosInstance.post(`${MAHASISWA_BASE}/bimbingan/${id}/delete`);
    },
};
