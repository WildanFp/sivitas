export interface TranskripItem {
    id: number;
    idMahasiswa?: number;
    dataMahasiswa?: string;
    periode?: string;
    tahunAkademik?: string;
    fileLampiran?: string | null;
    status: string;
    statusApproval?: string;
    dataApprovedBy?: string | null;
    dataApproval_1?: string | null;
    dataApproval_2?: string | null;
    dataApproval_3?: string | null;
    dateApproval_1?: string | null;
    dateApproval_2?: string | null;
    dateApproval_3?: string | null;
    idTemplateFlow?: string | null;
    fileSuratApproval?: string | null;
    kepentinganUntuk?: string | null;
    noSurat?: string | null;
    linkSurat?: string | null;
    createdAt?: string | null;
    createdBy?: string | null;
    createdByName?: string | null;
    updatedBy?: string | null;
    updatedByName?: string | null;
    updatedAt?: string | null;
    fileDokumen?: string | null;
    keterangan?: string | null;
}

export interface ListTranskripResponse {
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
    data: TranskripItem[];
}

export interface ListTranskripParams {
    limit?: number;
    page?: number;
    search?: string;
    tahunAkademik?: string;
    periode?: string;
    status?: string;
}

export interface DetailTranskripResponse {
    result: string;
    detail: string;
    path: string;
    date: string;
    code: number;
    version: string;
    data: TranskripItem;
}
