export interface PengembalianUktItem {
    id: number;
    idMahasiswa?: number;
    dataMahasiswa?: string;
    jenisPengembalian?: "Reguler" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8";
    periode?: string;
    tahunAkademik?: string;
    bank?: string | null;
    noRekening?: string | null;
    namaRekening?: string | null;
    linkLampiran?: string | null;
    linkBuktiPengembalian?: string | null;
    approvedBy?: string | null;
    approvedAt?: string | null;
    dataApprovedBy?: string | null;
    status: string;
    statusApproval?: string;
    dataApproval_1?: string | null;
    dataApproval_2?: string | null;
    dataApproval_3?: string | null;
    dateApproval_1?: string | null;
    dateApproval_2?: string | null;
    dateApproval_3?: string | null;
    idTemplateFlow?: string | null;
    fileSuratApproval?: string | null;
    alasanPengajuan?: string | null;
    noSurat?: string | null;
    lainnya?: string | null;
    linkSurat?: string | null;
    createdAt?: string | null;
    createdBy?: string | null;
    createdByName?: string | null;
    updatedBy?: string | null;
    updatedByName?: string | null;
    updatedAt?: string | null;
    dataOrangTua?: string | null;
}

export interface ListPengembalianUktParams {
    page?: number;
    limit?: number;
    tahunAkademik?: string;
    periode?: string;
    status?: string;
    jenisPengembalian?: string;
}

export interface ListPengembalianUktResponse {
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
    data: PengembalianUktItem[];
}

export interface PengembalianUktDetailResponse {
    result: string;
    detail: string;
    data: PengembalianUktItem;
}
