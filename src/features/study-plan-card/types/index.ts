export interface Krs {
    idKrs: number;
    idMahasiswa: number;
    idMatakuliah: number;
    semester: number;
    tahunAkademik: string;
    idDosen: number | null;
    status: number;
    createdAt: string;
    updatedAt: string;
    kodeMatakuliah: string;
    namaMatakuliah: string;
    sksMatakuliah: number;
    namaDosen: string | null;
}

export interface ListKrsParams {
    semester?: number;
    tahunAkademik?: number;
    idMatakuliah?: number;
    status?: number;
    page?: number;
    limit?: number;
    search?: string;
    offset?: number;
}

export interface ListKrsResponse {
    result: string;
    detail: string;
    data: Krs[];
    limit: number;
    page: number;
    total: number;
    totalPage: number;
}
