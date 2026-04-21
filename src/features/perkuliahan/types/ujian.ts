export interface UjianMahasiswaParams {
    limit?: number;
    offset?: number;
    semester?: number;
    blok?: string;
}

export interface UjianMahasiswaItem {
    id?: number;
    idBlok?: number;
    chapterType?: number;
    start?: string;
    end?: string;
    startTime?: string;
    remediable?: boolean;
    namaBlok?: string;
    jenisUjian?: string;
    jamMulai?: string;
    jamSelesai?: string;
    tanggalUjian?: string;
    remedial?: boolean;
}

export interface UjianMahasiswaResponse {
    result?: string;
    detail?: string;
    path?: string;
    date?: string;
    code?: number;
    version?: string;
    limit?: number;
    page?: number;
    total?: number;
    totalPage?: number;
    data: UjianMahasiswaItem[];
}
