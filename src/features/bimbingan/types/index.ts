export interface JadwalBimbingan {
    idJadwalBimbingan: number;
    idMahasiswa: number;
    idDosen: number;
    tahunAkademik: number;
    semester: number;
    tanggalBimbingan: string;
    jamMulai: string;
    jamSelesai: string;
    deskripsi?: string | null;
    masalah?: string | null;
    solusi?: string | null;
    status: number;
    namaDosen?: string;
    namaMahasiswa?: string;
    nim?: string;
}

export interface ListJadwalBimbinganParams {
    limit?: number;
    offset?: number;
    page?: number;
    status?: number;
    history?: boolean;
}

export interface ListJadwalBimbinganResponse {
    result: string;
    detail: string;
    data: JadwalBimbingan[];
    limit: number;
    page: number;
    total: number;
}

export interface CreateJadwalBimbinganBody {
    tanggalBimbingan: string;
    jamMulai: string;
    jamSelesai: string;
    deskripsi?: string;
    masalah?: string;
}
