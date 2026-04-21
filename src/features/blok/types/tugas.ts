export interface AkademikBlokTugasProject {
    idBloktugas: number;
    idJadwal: number;
    linkFile?: string | null;
    deskripsiTugas: string;
    kategoriTugasproject: number;
    idJenistugas: number;
    bobot?: number | null;
    targetSelesai?: string | null;
    jamTargetSelesai?: string | null;
    adaKelompok: boolean | number;
    adaPresentasi: boolean | number;
    status?: number;
    createdBy?: number;
    updatedBy?: number;
    createdAt?: string;
    updatedAt?: string;

    // Relations (Partial)
    topikKuliah?: string;
    kodeKelas?: string;
    jenisTugas?: string;
    idBlok?: number;
    namaDosen?: string;
    // ... possibly others
}

export interface CreateTugasBlokPayload {
    idJadwal: number;
    deskripsiTugas?: string;
    kategoriTugasproject: number;
    idJenistugas: number;
    bobot: number;
    targetSelesai?: string;
    jamTargetSelesai?: string;
    adaKelompok: boolean;
    adaPresentasi: boolean;
    file?: File;
}

export interface UpdateTugasBlokPayload extends Partial<Omit<CreateTugasBlokPayload, 'file'>> {
    id: number;
    file?: File | string;
}

export interface TugasBlokListResponse {
    result: string;
    detail: string;
    data: AkademikBlokTugasProject[];
    limit: number;
    page: number;
    total: number;
}
