export interface NilaiBlok {
    idBlokNilai: number;
    idBlok: number;
    idMahasiswa: number;
    noIndukmahasiswa: string;
    namaMahasiswa?: string;
    namaBlok?: string;
    bobotNilaiKehadiran: number;
    bobotNilaiUjian: number;
    bobotNilaiTugas: number;
    bobotNilaiPraktikum: number;
    bobotNilaiLaporanPl: number;
    bobotNilaiPresentasiPl: number;
    nilaiKehadiran: number;
    nilaiUjian: number;
    nilaiTugas: number;
    nilaiPraktikum: number;
    nilaiLaporanPl: number;
    nilaiPresentasiPl: number;
    nilaiAkhir: number;
    ratingNilaiAkhir: string;
    status: number;
}

export interface NilaiBlokListResponse {
    status: string;
    message: string;
    data: NilaiBlok[];
    paginate?: {
        currentPage: number;
        perPage: number;
        total: number;
    };
}
