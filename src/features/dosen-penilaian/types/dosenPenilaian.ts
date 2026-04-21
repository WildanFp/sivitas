// Dosen Penilaian Types - Tugas & Praktikum

// Tugas Types
export interface TugasParams {
    limit?: number;
    offset?: number;
    keyword?: string;
}

export interface TugasMahasiswa {
    idMahasiswa: number;
    namaMahasiswa: string;
    nim: string;
    photo?: string;
    nilai: number;
}

export interface KelompokMahasiswa {
    idKelompok: number;
    namaKelompok: string;
    anggota: TugasMahasiswa[];
    nilai: number;
}

export interface TugasItem {
    idBloktugas: number;
    idJadwal: number;
    deskripsiTugas?: string;
    linkFile?: string;
    kategoriTugasproject?: number;
    idJenistugas?: number;
    bobot?: string;
    targetSelesai?: string;
    jamTargetSelesai?: string;
    batasPengumpulan?: string;
    jenisTugas?: string;
    kategoriTugas?: string;
    adapresentasi?: number;
    adakelompok?: number;
    daftarMahasiswa?: TugasMahasiswa[];
    daftarKelompok?: KelompokMahasiswa[];
    kodeBlok?: string;
    topikKuliah?: string;
    kodeKelas?: string;
    kelompokpbls?: string;
    namaDosen?: string;
}

export interface TugasListResponse {
    code?: number;
    success?: boolean;
    data: TugasItem[];
    total_data?: number;
}

export interface TugasIndividuParams {
    id_bloktugas?: number;
    limit?: number;
    offset?: number;
}

export interface TugasIndividuResponse {
    code?: number;
    success?: boolean;
    data: TugasMahasiswa[];
}

export interface TugasKelompokParams {
    id_bloktugas?: number;
    limit?: number;
    offset?: number;
}

export interface TugasKelompokResponse {
    code?: number;
    success?: boolean;
    data: KelompokMahasiswa[];
}

// Grading Types
export interface UpdateNilaiIndividuBody {
    id_bloktugas: number;
    id_mahasiswa: number;
    nilai: number;
}

export interface UpdateNilaiKelompokBody {
    id_bloktugas: number;
    id_kelompok: number;
    nilai: number;
}

export interface GradingResponse {
    code?: number;
    success?: boolean;
    message?: string;
    data?: any;
}

// Praktikum Types
export interface PraktikumNilaiIndividu {
    id_mahasiswa?: number;
    nama_mahasiswa?: string;
    nim?: string;
    foto?: string;
    nilai?: number;
    skor_pretest?: number;
    skor_posttest?: number;
    nilai_laporan?: number;
    ujian_identifikasi?: number;
}

export interface PraktikumItem {
    id?: number;
    semester?: number;
    kodeBlok?: string;
    topikKuliah?: string;
    kelompokpbls?: string;
    tahunAkademik?: number;
    kodeKelas?: string;
    paketSoal?: string;
    tanggal?: string;
    jamMulai?: string;
    jamSelesai?: string;
    nilai?: PraktikumNilaiIndividu[];
    status?: number;
}

export interface PraktikumListResponse {
    code?: number;
    success?: boolean;
    data: PraktikumItem[];
    total_data?: number;
}

export interface PraktikumDetailResponse {
    code?: number;
    success?: boolean;
    data: PraktikumItem;
}

// Update Score Types
export interface UpdatePrepostScoreBody {
    skor_pretest: number;
    skor_posttest: number;
}

export interface UpdateLaporanUjianBody {
    nilai_laporan: number;
    ujian_identifikasi: number;
    id_jadwal: number;
    id_mahasiswa: number;
}
