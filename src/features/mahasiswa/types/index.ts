import { Mahasiswa, ListMahasiswaParams, ListMahasiswaResponse } from "@/services/globalService";

export type { Mahasiswa, ListMahasiswaParams, ListMahasiswaResponse };

export interface CreateMahasiswaPayload {
    namaMahasiswa: string;
    noIndukmahasiswa: string;
    noInduksiswanasional: string;

    jenisKelamin: string;
    periodePenerimaan: number;
    idJalurpenerimaan: number;
    noRegistrasipenerimaan: string;
    status: number;

    kewarganegaraan: string;
    tempatLahir: string;
    tanggalLahir: string;
    nik: string;
    idAgama: number;
    email: string;
    noTelepon1: string;

    penerimaKps: number;
    kebutuhanKhusus: string;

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
    domisiliKecamatan: string;
    domisiliKodepos: string;
    domisiliKota: number;
    domisiliProvinsi: number;
    keteranganDomisili: string;
}

export interface CreateMahasiswaResponse {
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
    data: Mahasiswa;
}

export interface UpdateMahasiswaPayload {
    namaMahasiswa: string;
    noIndukmahasiswa: string;
    noInduksiswanasional: string;

    jenisKelamin: string;
    periodePenerimaan: number;
    idJalurpenerimaan: number;
    noRegistrasipenerimaan: string;
    status: number;

    kewarganegaraan: string;
    tempatLahir: string;
    tanggalLahir: string;
    nik: string;
    idAgama: number;
    email: string;
    noTelepon1: string;

    penerimaKps: number;
    kebutuhanKhusus: string;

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
    domisiliKecamatan: string;
    domisiliKodepos: string;
    domisiliKota: number;
    domisiliProvinsi: number;
    keteranganDomisili: string;
}

export interface UpdateMahasiswaResponse {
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
    data: Mahasiswa;
}



export interface DetailMahasiswaResponse {
    result: string;
    detail: string;
    path: string;
    date: string;
    code: number;
    version: string;
    data: Mahasiswa;
}

// ── Katalog Types ───────────────────────────────────────────────────────

export interface JalurPenerimaan {
    idJalurpenerimaan: number;
    namaJalurpenerimaan: string;
    createdAt: string;
    updatedAt: string;
}

export interface ListJalurPenerimaanResponse {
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
    data: JalurPenerimaan[];
}

export interface Agama {
    idAgama: number;
    namaAgama: string;
    createdAt: string;
    updatedAt: string;
}

export interface ListAgamaResponse {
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
    data: Agama[];
}

export interface Kota {
    idKota: number;
    idProvinsi: number;
    namaKota: string;
    namaProvinsi: string;
    createdAt: string;
    updatedAt: string;
}

export interface ListKotaResponse {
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
    data: Kota[];
}

export interface Provinsi {
    idProvinsi: number;
    namaProvinsi: string;
    createdAt: string;
    updatedAt: string;
}

export interface ListProvinsiResponse {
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
    data: Provinsi[];
}
