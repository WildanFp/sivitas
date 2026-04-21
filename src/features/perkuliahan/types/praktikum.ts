export interface PraktikumMahasiswaParams {
    limit?: number;
    offset?: number;
    id_matakuliah?: number;
    semester?: number;
    tanggal?: string;
}

export interface PraktikumMahasiswaItem {
    idJadwal?: number;
    idBlok?: number;
    topik?: string;
    topikKuliah?: string;
    tanggal?: string;
    jamMulai?: string;
    jamSelesai?: string;
    lokasi?: string;
    namaLokasi?: string;
    namaDosen?: string;
    kodeKelas?: string;
    kodeJadwal?: string;
    themeColor?: string;
    nilai?: unknown;
    status?: "checkin" | "done" | "absen";
}

export interface PraktikumMahasiswaResponse {
    code?: number;
    success?: boolean;
    data: PraktikumMahasiswaItem[];
    total_data?: number;
}
