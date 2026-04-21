/** Parsed structure from dataMahasiswa JSON string */
export interface DataMahasiswa {
    idMahasiswa: number;
    namaMahasiswa: string;
    nim: string;
    nisn?: string;
    jenisKelamin?: string;
    periode?: number;
    kewarganegaraan?: string;
    tempatLahir?: string;
    tanggalLahir?: string;
    email?: string;
    noTlp1?: string;
    status?: number;
    ipk?: number;
    sks?: number;
    semester?: number;
    tahunAkademik?: string;
}

export interface BeasiswaPengajuanItem {
    id: string;
    idMahasiswa: string;
    dataMahasiswa: string;
    periode: string;
    tahunAkademik: string;
    tipeBeasiswa: string;
    status: string;
    idBeasiswa: string;
    approvedBy: string | null;
    approvedAt: string | null;
    dataApprovedBy: string | null;
    linkLampiran: string;
    namaBeasiswa: string;
    penyelenggara: string;
    masaBeasiswa: string;
    mulaiSemester: string;
    selesaiSemester: string;
    createdBy: string;
    createdByName: string;
    updatedBy: string;
    updatedByName: string;
    createdAt: string;
    updatedAt: string;
    ipk: string;
    jumlahSks: string;
    tahun: string;
    deskripsi: string | null;
    alasanPenolakan: string | null;
}

export interface BeasiswaPengajuanListParams {
    page?: number;
    limit?: number;
}

export interface BeasiswaPengajuanListResponse {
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
    data: BeasiswaPengajuanItem[];
}
