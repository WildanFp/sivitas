import { SERVICE_PATHS } from "@/constants/services";
import axiosInstance from "@/services/axiosInstance";

// ── Types ─────────────────────────────────────────────────────────────

export interface Mahasiswa {
    idMahasiswa: number;
    noIndukmahasiswa: string;
    noInduksiswanasional: string;
    namaMahasiswa: string;
    jenisKelamin: string;
    periodePenerimaan: number;
    idJalurpenerimaan: number;
    noRegistrasipenerimaan: string;
    kewarganegaraan: string;
    tempatLahir: string;
    tanggalLahir: string;
    nik: string;
    idAgama: number;
    ktpJalan: string;
    ktpRt: string;
    ktpRw: string;
    ktpDusun: string;
    ktpKelurahan: string;
    ktpKodepos: string;
    ktpKota: number;
    ktpProvinsi: number;
    domisiliJalan: string;
    domisiliRt: string;
    domisiliRw: string;
    domisiliDusun: string;
    domisiliKelurahan: string;
    domisiliKodepos: string;
    domisiliKecamatan: string;
    domisiliKota: number;
    domisiliProvinsi: number;
    keteranganDomisili: string;
    noTelepon1: string;
    noTelepon2: string | null;
    email: string;
    penerimaKps: number;
    noKps: string | null;
    kebutuhanKhusus: string;
    namaKontakdarurat: string | null;
    noteleponKontakdarurat: string | null;
    modaTransportasi: string | null;
    transferAsalpt: string | null;
    transferProdi: string | null;
    idDosenpa: string | number | null;
    hobby: string | null;
    status: number;
    foto: string | null;
    uniquecode: string | null;
    updatedBy: string | null;
    createdBy: string | null;
    createdAt: string | null;
    updatedAt: string | null;
    emailunsoed: string | null;
    skorToefl: string | null;
    emailPribadi: string | null;
    statusUpdate: string | null;
    namaJalurpenerimaan?: string;
    namaAgama?: string;
    namaDomisiliKota?: string;
    namaDomisiliProvinsi?: string;
    namaKtpKota?: string | null;
    namaKtpProvinsi?: string | null;
    namaDosenpa?: string | null;
    semester?: number | null;
    tahunAkademik?: string | null;
}

export interface ListMahasiswaParams {
    limit?: number;
    page?: number;
    search?: string;
}

export interface ListMahasiswaResponse {
    result: string;
    detail: string;
    path: string;
    date: string;
    code: number;
    version: string;
    limit: number;
    page: number;
    total: number;
    totalPage: number;
    data: Mahasiswa[];
}

export interface Dosen {
    idDosen: number;
    namaDosen: string;
    jenisKelamin: string;
    nip: string;
    nidn: string;
    jabatanStruktural: string;
    kewarganegaraan: string;
    tempatLahir: string;
    tanggalLahir: string;
    nik: string;
    idAgama: number;
    domisiliJalan: string;
    domisiliRt: string;
    domisiliRw: string;
    domisiliDusun: string;
    domisiliKelurahan: string;
    domisiliKota: number;
    domisiliProvinsi: number;
    domisiliKodepos: string | number;
    noTelepon1: string;
    noTelepon2: string | null;
    email: string;
    tanggalBergabung: string;
    noSkCpns: string | null;
    tanggalSkCpns: string | null;
    tanggalPengangkatan: string | null;
    noSkPengangkatan: string | null;
    lembagaPengangkatan: string | null;
    pangkat: string | null;
    golongan: string | null;
    idStatusPernikahan: number;
    lokasiKantor: string;
    status: number;
    foto: string | null;
    createdAt: string;
    namaJeniskepegawaian?: string;
    namaStatuspernikahan?: string;
    namaAgama?: string;
    namaKota?: string;
    namaProvinsi?: string;
    akademikBlok?: unknown[];
    totalMahasiswaBimbingan?: string;
    penjadwalanStatus?: boolean;
}

export interface DosenListParams {
    limit?: number;
    page?: number;
    search?: string;
}

export interface DosenListResponse {
    result: string;
    detail: string;
    path: string;
    date: string;
    code: number;
    version: string;
    limit: number;
    page: number;
    total: number;
    totalPage: number;
    data: Dosen[];
}

import { PegawaiParams, PegawaiResponse } from "@/features/employee/types";

// ── Service ───────────────────────────────────────────────────────────

export const globalService = {
    getMahasiswa: async (params?: ListMahasiswaParams): Promise<ListMahasiswaResponse> => {
        const { data } = await axiosInstance.get(`${SERVICE_PATHS.AKADEMIK}/mahasiswa/list-mahasiswa`, {
            params,
        });
        return data;
    },

    getDosen: async (params?: DosenListParams): Promise<DosenListResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/dosen/list-dosen`,
            { params }
        );
        return data;
    },

    getPegawai: async (params?: PegawaiParams): Promise<PegawaiResponse> => {
        const { data } = await axiosInstance.get(
            `${SERVICE_PATHS.AKADEMIK}/pegawai/list-pegawai`,
            { params }
        );
        return data;
    },
};
