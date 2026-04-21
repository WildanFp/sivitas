export interface SuketItem {
    id: string;
    idMahasiswa?: string;
    dataMahasiswa?: string;
    keterangan?: string;
    periode?: string;
    tahunAkademik?: string;
    linkLampiran?: string | null;
    approvedBy?: string | null;
    approvedAt?: string | null;
    dataApprovedBy?: string | null;
    noSurat?: string | null;
    tanggalSurat?: string | null;
    idTemplate?: string | null;
    jabatanPenandatangan?: string | null;
    namaPenandatangan?: string | null;
    dataNamaPenandatangan?: string | null;
    idDosen?: string | null;
    idPegawai?: string | null;
    isGenerateQrcode?: boolean | null;
    qrcode?: string | null;
    linkSurat?: string | null;
    generatedBy?: string | null;
    generatedAt?: string | null;
    dataGeneratedBy?: string | null;
    status?: string;
    createdBy?: string | null;
    createdByName?: string | null;
    updatedBy?: string | null;
    updatedByName?: string | null;
    createdAt?: string | null;
    updatedAt?: string | null;
    statusApproval?: string;
    dataApproval_1?: string | null;
    dateApproval_1?: string | null;
    dataApproval_2?: string | null;
    dateApproval_2?: string | null;
    idTemplateFlow?: string | null;
    dataApproval_3?: string | null;
    dateApproval_3?: string | null;
    fileSuratApproval?: string | null;
    alasanPenolakan?: string | null;
    dataOrangTua?: string | null;
    dataApproval_4?: string | null;
    dateApproval_4?: string | null;
    dataApproval_5?: string | null;
    dateApproval_5?: string | null;
}

export interface ListSuketParams {
    page?: number;
    limit?: number;
    search?: string;
    tahunAkademik?: string;
    periode?: string;
    status?: string;
}

export interface ListSuketResponse {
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
    data: SuketItem[];
}
