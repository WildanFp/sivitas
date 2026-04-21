export interface TugasMahasiswaParams {
    limit?: number;
    offset?: number;
    semester?: number;
    id_blok?: number;
}

export interface KelompokField {
    namaMahasiswa: string;
    nim: string;
    photo: string;
    nilai: number;
    idKelompokpeer: number;
}

export interface TugasMahasiswaItem {
    idKelompok?: number;
    idBloktugas?: number;
    topikKuliah?: string;
    kodeBlok?: string;
    jenisTugas?: string;
    targetSelesai?: string;
    jamTargetSelesai?: string;
    nilai?: number | null;
    kode_jadwal?: string;
    nama_dosen?: string;
    adakelompok?: number;
    adapresentasi?: number;
    deskripsiTugas?: string;
    kelompok?: KelompokField[];
    jadwalKegiatan?: Array<{
        tanggalDiskusi: string;
        jamMulai: string;
        jamSelesai: string;
        namaLokasi: string;
        namaDosentutor: string;
        status: "checkin" | "done";
    }>;
    tanggal_presentasi?: string;
    jam_mulai_presentasi?: string;
    jam_selesai_presentasi?: string;
    lokasi_presentasi?: string;
    linkFile?: string;
    linkFileLaporan?: string;
}

export interface TugasMahasiswaResponse {
    code?: number;
    success?: boolean;
    data: TugasMahasiswaItem[];
    total_data?: number;
}
