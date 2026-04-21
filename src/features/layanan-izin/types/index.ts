export interface IzinItem {
    id: string;
    idMahasiswa: string;
    dataMahasiswa: string;
    jenisIjin: string;
    keterangan: string;
    ijinMulai: string;
    ijinBerakhir: string;
    lampiranLink: string | null;
    lainnya: string | null;
    approvedBy: string | null;
    approvedAt: string | null;
    dataApprovedBy: string | null;
    status: "Menunggu" | "Disetujui" | "Ditolak" | (string & {});
    createdBy: string;
    createdByName: string;
    updatedBy: string;
    updatedByName: string;
    createdAt: string;
    updatedAt: string;
    alasanPenolakan: string | null;
}

export interface IzinListParams {
    page?: number;
    limit?: number;
}

export interface IzinListResponse {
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
    data: IzinItem[];
}
