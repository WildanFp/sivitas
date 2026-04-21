export interface MataKuliah {
    idMatakuliah: number;
    idKelompokMatakuliah: number;
    idMetodekuliah: number;
    kodeMatakuliah: string;
    namaMatakuliah: string;
    sks: number;
    sksTatapmuka: number;
    sksPrakteklapangan: number;
    sksSimulasi: number;
    tanggalMulaiEfektif: string;
    tanggalAkhirEfektif: string;
    createdBy: string | null;
    updatedBy: string | null;
    createdAt: string;
    updatedAt: string;
    kodeNim: string | null;
    kurikulum: number | null;
    courseName: string | null;
    namaKelompokMatakuliah: string | null;
    namaMetodeKuliah: string | null;
}

export interface CreateMataKuliahPayload {
    idKelompokMatakuliah: number;
    idMetodekuliah: number;
    kodeMatakuliah: string;
    namaMatakuliah: string;
    sks: number;
    sksTatapmuka: number;
    sksPrakteklapangan: number;
    sksSimulasi: number;
    tanggalMulaiEfektif: string;
    tanggalAkhirEfektif: string;
}

export interface CreateMataKuliahResponse {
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
    data: MataKuliah;
}

export interface UpdateMataKuliahPayload extends CreateMataKuliahPayload { }

export interface UpdateMataKuliahResponse {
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
    data: MataKuliah;
}

export interface ListMataKuliahParams {
    limit?: number;
    page?: number;
    search?: string;
}

export interface ListMataKuliahResponse {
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
    data: MataKuliah[];
}

export interface DetailMataKuliahResponse {
    result: string;
    detail: string;
    path: string;
    date: string;
    code: number;
    version: string;
    data: MataKuliah;
}

// Catalogs
export type {
    ListKelompokMatakuliahResponse,
    ListMetodekuliahResponse
} from "@/services/katalogService";
