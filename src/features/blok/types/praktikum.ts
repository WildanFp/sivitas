export interface Praktikum {
    idJadwal: number;
    idBlok: number;
    tanggal: string;
    jamMulai: string;
    jamSelesai: string;
    kodeJadwal: string;
    kelompokPbl?: string;
    topik: string;
    lokasi?: string;
    idPreposttest?: number | null;
}

export interface PraktikumNilai {
    idPraktikumnilai: number;
    idBlok: number;
    idMahasiswa: number;
    idDosenpenilai?: number | null;
    nilaiPraktikum: number | string;
    namaMahasiswa?: string;
    noIndukmahasiswa?: string;
    totalPresen?: number;
    allPresen?: number;
}

export interface PraktikumListResponse {
    status: boolean;
    message: string;
    data: Praktikum[];
    perPage: number;
    currentPage: number;
    total: number;
}

export interface PraktikumNilaiResponse {
    status: boolean;
    message: string;
    data: PraktikumNilai[];
}

export interface PrePostAssignmentPayload {
    idJadwal: number;
    idPreposttest: number;
}

export interface PraktikumScoreUpdatePayload {
    skorPretest: number;
    skorPosttest: number;
}

export interface PraktikumLaporanUpdatePayload {
    nilaiLaporan?: number | null;
    ujianIdentifikasi?: number | null;
    remidiUjianIdentifikasi?: number | null;
    idMahasiswa: number;
}

export interface PraktikumNilaiAkhirPayload {
    nilaiPraktikum: number;
}
