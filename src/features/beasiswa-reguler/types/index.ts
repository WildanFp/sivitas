export interface BeasiswaDetail {
    id: string;
    namaBeasiswa: string;
    penyelenggara: string;
    tahunAkademik: string;
    masaBeasiswa: string;
    kuota: string;
    minIpk: string;
    minSks: string;
    startSemester: string;
    akhirSemester: string;
    mulaiPendaftaran: string;
    selesaiPendaftaran: string;
    fileDeskripsi: string;
    status: string;
    createdBy: string;
    createdByName: string;
    updatedBy: string | null;
    updatedByName: string | null;
    createdAt: string;
    updatedAt: string | null;
    daftarDokumen: {
        id: string;
        idBeasiswa: string;
        namaDokumen: string;
        createdBy: string;
        createdByName: string;
        updatedBy: string | null;
        updatedByName: string | null;
        createdAt: string;
        updatedAt: string | null;
    }[];
}

export interface BeasiswaDetailResponse {
    result: string;
    detail: string;
    path: string;
    date: string;
    code: number;
    version: string;
    data: BeasiswaDetail;
}

export interface BeasiswaReguler {
    id: string;
    namaBeasiswa: string;
    penyelenggara: string;
    tahunAkademik: string;
    masaBeasiswa: string;
    kuota: string; // The API returns this as string "100"
    minIpk: string;
    minSks: string;
    startSemester: string;
    akhirSemester: string;
    mulaiPendaftaran: string;
    selesaiPendaftaran: string;
    fileDeskripsi: string;
    status: string;
    createdBy: string;
    createdByName: string;
    updatedBy: string | null;
    updatedByName: string | null;
    createdAt: string;
    updatedAt: string | null;
}

export interface BeasiswaRegulerListParams {
    page?: number;
    limit?: number;
    search?: string;
}

export interface BeasiswaRegulerListResponse {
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
    data: BeasiswaReguler[];
}

export interface CreateBeasiswaRegulerPayload {
    namaBeasiswa: string;
    penyelenggara: string;
    tahunAkademik: string;
    masaBeasiswa: string;
    kuota: string;
    minIpk: string;
    minSks: string;
    startSemester: string;
    akhirSemester: string;
    mulaiPendaftaran: string;
    selesaiPendaftaran: string;
    fileDeskripsi: File | null;
    status: string;
    daftarDokumen: string[];
}

export interface CreateBeasiswaRegulerResponse {
    result: string;
    detail: string;
    path: string;
    date: string;
    code: number;
    version: string;
    data: string; // The API might return an ID or object, but based on prompt "data": "string" is possible or just a message. Assuming success message or ID for now as string.
}

export * from "./registration";
