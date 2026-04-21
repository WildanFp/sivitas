export interface AkademikBlok {
    idBlok: string | number; // JSON says "25170" (string), but typically IDs are numbers or strings. Be flexible.
    idMatakuliah: number;
    kodeBlok: string;
    namaBlok: string;
    tahunAkademik: string;
    semester: number;
    idDosen: number;
    reminderset: string | null;
    linkFolder: string | null;
    status: number;
    createdBy: string | null;
    updatedBy: string | null;
    createdAt: string;
    updatedAt: string;
    tanggalMulai: string | null;
    tanggalSelesai: string | null;
    idsSekretaris: string | null;
    idsAdmin: string | null;
    idsPic: string | null;
    deskripsi: string | null;
    totalPbl: number;
    namaDosen?: string;
    namaMatakuliah?: string; // Often added
}

export interface AkademikBlokParams {
    limit?: number;
    page?: number;
    search?: string;
}

export interface AkademikBlokResponse {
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
    data: AkademikBlok[];
}

export interface CreateAkademikBlokPayload {
    idMatakuliah: number;
    kodeBlok: string;
    namaBlok: string;
    deskripsi?: string;
    tujuanPembelajaran?: string;
    tahunAkademik: string;
    semester: number;
    idDosen: number;
    idsSekretaris: number[];
    idsAdmin: number[];
    reminderset?: string[];
    linkFolder?: string;
    status: number;
    tanggalMulai: string;
    tanggalSelesai: string;
    totalPbl?: number;
}

export interface CreateAkademikBlokResponse {
    result: string;
    detail: string;
    code: number;
    data: AkademikBlok; // Typically returns the created object
}

export interface DeleteAkademikBlokResponse {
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
    data: null;
}

// Blok Group Types
export interface BlokItem {
    nameBlok: string;
    bulan: string;
    minggu: number;
    idBlok: string;
}

export interface SemesterGroup {
    semester: number;
    blok: BlokItem[];
}

export interface YearGroup {
    year: string;
    semesters: SemesterGroup[];
}

export interface AkademikBlokGroupResponse {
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
    data: { [key: string]: YearGroup[] }; // e.g., "Ganjil": [...]
}

// Komponen Evaluasi Types
export interface KomponenEvaluasi {
    idKomponenevaluasi: number;
    idBlok: number;
    komponen: string;
    bobot: number;
    createdAt?: string;
    updatedAt?: string;
}

export interface KomponenEvaluasiListResponse {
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
    data: KomponenEvaluasi[];
}

export interface CreateKomponenEvaluasiPayload {
    idBlok: number;
    komponen: string;
    bobot: number;
}

export interface UpdateKomponenEvaluasiPayload {
    idBlok?: number;
    komponen?: string;
    bobot?: number;
}

export interface UpdateAkademikBlokPayload extends Partial<CreateAkademikBlokPayload> {
    updatedBy?: number;
}

// Jadwal Blok Types
export interface JadwalBlok {
    idJadwal: number;
    idBlok: number;
    idJeniskuliah: number;
    topikKuliah: string;
    tanggal: string;
    jamMulai: string;
    jamSelesai: string;
    idLokasi: number;
    idDosen?: number;
    idDosentamu?: number;
    idDosenKlinik?: number;
    idsBidangIlmu?: string[];
    kodeKelas?: string;
    kelompokpbls?: string;
    status: number;
    uniqueCode?: string;
    namaDosen?: string;
    namaJeniskuliah?: string;
    namaLokasi?: string;
}

export interface PblGroupItem {
    kelompokpbl: string | number | null;
    studentCount: number;
    tutor: {
        idDosen: number;
        namaDosen: string;
    } | null;
}

export interface PblGroupSummaryResponse {
    result: string;
    detail: string;
    data: {
        blockId: number;
        blockName: string;
        groups: PblGroupItem[];
    };
}


export interface JadwalMateri {
    id: number;
    idJadwal: number;
    judul: string;
    deskripsi?: string;
    fileUrl?: string;
    tipeFile?: string;
    createdAt?: string;
}

export interface KehadiranMahasiswa {
    id: number;
    idJadwal: number;
    idMahasiswa: number;
    namaMahasiswa: string;
    noIndukmahasiswa: string;
    statusKehadiran: number; // 0: Alpa, 1: Hadir, 2: Izin/Sakit
}

export interface CreateJadwalBlokPayload {
    idBlok: number;
    idJeniskuliah: number;
    idsBidangIlmu?: string | number[];
    topikKuliah: string;
    tanggal: string;
    jamMulai: string;
    jamSelesai: string;
    idLokasi: number;
    idDosen?: number | null;
    idDosentamu?: number | null;
    idDosenKlinik?: number | null;
    kodeKelas?: string | null;
    kelompokpbls?: string | null;
    kodeJadwal?: string | null;
    status?: number;
    themeColor?: string | null;
    reminderDate?: string | null;
    reminderTime?: string | null;
    linkSuratKesediaan?: string | null;
    suratKetersedian?: File; // For multipart upload
}

export interface UpdateJadwalBlokPayload extends Partial<CreateJadwalBlokPayload> {
    dosen_request?: boolean;
}



// Berkas Blok Types
export interface BlockFileMeta {
    id?: number;
    idBloktugasindividu?: number;
    idBloktugas?: number;
    idKelompok?: number;
    idPrakteklapangan?: number;
    idJadwal?: number;
    noUrut?: number;
    topikKuliah?: string;
    deskripsiTugas?: string;
    namaKelompok?: string;
    idMahasiswa?: number;
    namaMahasiswa?: string;
    nimMahasiswa?: string;
    tanggal?: string;
    updatedAt?: string;
    path: string;
    url: string;
    filename: string;
}

export interface BlockFiles {
    materi: BlockFileMeta[];
    jadwalMateri: BlockFileMeta[];
    jadwalSuratKesediaan: BlockFileMeta[];
    tugas: BlockFileMeta[];
    tugasKelompok: BlockFileMeta[];
    tugasIndividu: BlockFileMeta[];
    praktekLapangan: {
        filePengantar: BlockFileMeta[];
        fileLaporan: BlockFileMeta[];
    };
}

export interface GetBlockListBerkasBlokResponse {
    result: string;
    detail: string;
    path: string;
    date: string;
    code: number;
    version: string;
    data: BlockFiles;
}
