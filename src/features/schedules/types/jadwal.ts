export interface JadwalMahasiswaParams {
    limit?: number;
    offset?: number;
    tanggal?: string;
    tanggal_awal?: string;
    tanggal_akhir?: string;
    idMahasiswa?: number;
    id_mahasiswa?: number;
}

export interface JadwalMahasiswaItem {
    id?: number;
    kodeBlok?: string;
    deskripsi?: string;
    jamMulai?: string;
    jamSelesai?: string;
    kodeJadwal?: string;
    kodeKelas?: string;
    lokasi?: string | null;
    semester?: number;
    tahunAkademik?: number;
    tanggal?: string;
    type?: string;
    namaDosen?: string;
    namaMatakuliah?: string;
    topikKuliah?: string;
}

export interface JadwalMahasiswaResponse {
    code?: number;
    success?: boolean;
    message?: string;
    data: JadwalMahasiswaItem[];
    total_data?: number;
}

export interface JadwalEventsParams {
    offset?: number;
    limit?: number;
    tanggal_awal?: string;
    tanggal_akhir?: string;
}

export interface JadwalEventsItem {
    id?: number | string;
    idJadwal?: number | string;
    title?: string;
    nama?: string;
    namaDosen?: string;
    namaMatakuliah?: string;
    date?: string;
    tanggal?: string;
    timeStart?: string;
    timeEnd?: string;
    jamMulai?: string;
    jamSelesai?: string;
    topikKuliah?: string;
    type?: string;
    start?: string;
    end?: string;
}

export interface JadwalEventsResponse {
    code?: number;
    success?: boolean;
    data: JadwalEventsItem[];
    total_data?: number;
}
