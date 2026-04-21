export interface UjianBlokItem {
    id: number;
    idBlok: number;
    namaBlok?: string;
    chapterName: string;
    subjectName: string;
    chapterType: number;
    jenisUjian: string;
    start: string;
    end: string;
    startTime: string;
    jamMulai: string;
    jamSelesai: string;
    tanggalUjian: string;
    remediable: boolean;
    remedial: boolean;
    status: string;
    lokasi?: string;
    listMahasiswa?: any[];
}

export interface UjianBlokListResponse {
    result: string;
    detail: string;
    code: number;
    limit: number;
    page: number;
    total: number;
    totalPage: number;
    data: UjianBlokItem[];
}

export interface UjianBlokDetailResponse {
    result: string;
    detail: string;
    code: number;
    data: UjianBlokItem;
}

export interface UjianBlokParams {
    idBlok?: number | string;
    limit?: number;
    page?: number;
    keyword?: string;
}
