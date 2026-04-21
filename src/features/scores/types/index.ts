export interface KhsItem {
    kodeBlok: string;
    namaMatakuliah: string;
    sks: number;
    indexnilai: string;
    nilai: number;
    semester: number;
}

export interface ListKhsParams {
    idMahasiswa?: number;
    id_mahasiswa?: number;
    semester?: number;
    page?: number;
    limit?: number;
    offset?: number;
}

export interface ListKhsResponse {
    result: string;
    detail: string;
    data: KhsItem[];
    limit: number;
    page: number;
    total: number;
    totalPage: number;
}

export interface IpkResponse {
    result: string;
    detail: string;
    data: {
        ipk: number;
        totalSks: number;
        totalMatakuliah: number;
    };
}
