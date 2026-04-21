export interface DataMahasiswa {
    nama: string;
    nim: string;
    email: string;
}

export interface KreditPoinMahasiswa {
    id: string;
    idMahasiswa: string;
    dataMahasiswa: string | DataMahasiswa;
    periode: string | null;
    tahunAkademik: string | null;
    idNamaBidangCp: string;
    idRincianKegiatanCp: string;
    idLevelCp: string;
    namaKegiatan: string;
    lokasiKegiatan: string;
    tanggalMulai: string;
    tanggalBerakhir: string;
    deskripsiKegiatan: string;
    linkLampiran: string | null;
    approvedBy: string | null;
    approvedAt: string | null;
    dataApprovedBy: string | null;
    status: string;
    createdBy: string | null;
    createdByName: string | null;
    updatedBy: string | null;
    updatedByName: string | null;
    statusApproval: string | null;
    dataApproval_1: string | null;
    dateApproval_1: string | null;
    dataApproval_2: string | null;
    dateApproval_2: string | null;
    dataApproval_3: string | null;
    dateApproval_3: string | null;
    idTemplateFlow: string | null;
    fileSuratApproval: string | null;
    alasanPenolakan: string | null;
    noSurat: string | null;
    linkSurat: string | null;
    createdAt: string;
    updatedAt: string | null;
    dokumens: any[];
}

export interface KreditPoinMahasiswaListParams {
    page?: number;
    limit?: number;
    search?: string;
    idNamaBidangCp?: string;
    status?: string;
}

export interface KreditPoinMahasiswaListResponse {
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
    data: KreditPoinMahasiswa[];
}

export interface NamaBidangCp {
    id: string;
    nama: string;
    status: string;
    createdBy: string;
    createdByName: string;
    updatedBy: string | null;
    updatedByName: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface NamaBidangCpListResponse {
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
    data: NamaBidangCp[];
}
