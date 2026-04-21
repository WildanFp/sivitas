// ── PBL Group Summary ─────────────────────────────────────────────────

export interface PblStudent {
    // API actual fields
    id: number;              // idBlokMahasiswa
    idMahasiswa: number;
    nim: string;             // noIndukmahasiswa
    nama: string;            // namaMahasiswa
    semester: string | number | null;
    email?: string;
    multipleRoles?: unknown[];
    // Legacy aliases (kept for backward compat)
    idBlokMahasiswa?: number;
    namaMahasiswa?: string;
    noIndukmahasiswa?: string;
    kelompokpbl?: number;
}

export interface PblTutor {
    idBlokDosen: number;
    idDosen: number;
    namaDosen: string;
    nidn: string;
    email?: string;
}

export interface PblGroup {
    kelompokpbl: number;
    studentCount?: number;
    tutor?: PblTutor;
    students: PblStudent[];
}

export interface PblGroupSummary {
    blockId?: number;
    blockName?: string;
    idBlok?: number;
    totalGroups?: number;
    totalStudents?: number;
    updatedAt?: string;
    groups: PblGroup[];
}

export interface PblGroupSummaryResponse {
    result: string;
    detail: string;
    code: number;
    data: PblGroupSummary;
}

// ── Mahasiswa Blok CRUD ───────────────────────────────────────────────

export interface MahasiswaBlokItem {
    idBlokMahasiswa: number;
    idBlok: number;
    idMahasiswa: number;
    namaMahasiswa: string;
    noIndukmahasiswa: string;
    kelompokpbl: number | null;
    semester: number | null;
}

export interface MahasiswaBlokListResponse {
    result: string;
    detail: string;
    code: number;
    limit: number;
    page: number;
    total: number;
    totalPage: number;
    data: MahasiswaBlokItem[];
}

export interface CreateMahasiswaBlokPayload {
    idBlok: number;
    idMahasiswa: number;
    kelompokpbl?: number | string | null;
    semester?: number | null;
}

export interface UpdateMahasiswaBlokPayload {
    kelompokpbl?: number | string | null;
    semester?: number | null;
}

// ── Dosen PBL ─────────────────────────────────────────────────────────

export interface DosenPblItem {
    idBlokDosen: number | string;
    idBlok: number | string;
    idDosen: number | string;
    namaDosen: string;
    nip: string;
    nidn?: string;
    kelompokpbl: number;
    createdAt?: string | null;
    updatedAt?: string | null;
}

export interface DosenPblListResponse {
    result: string;
    detail: string;
    code: number;
    limit: number;
    page: number;
    total: number;
    totalPage: number;
    data: DosenPblItem[];
}

export interface CreateDosenPblPayload {
    idBlok: number;
    idDosen: number;
    kelompokpbl: number | string;
}

export interface UpdateDosenPblPayload {
    idDosen?: number;
    kelompokpbl?: number | string;
}

// ── Dosen Trainer ─────────────────────────────────────────────────────

export interface DosenTrainerDosenItem {
    idDosen: number;
    namaDosen: string;
    nidn?: string;
    nip?: string;
    foto?: string;
}

export interface DosenTrainerItem {
    // API actual fields
    idBlokTrainer: number;   // note: API uses 'idBlokTrainer' (not 'idBlokTraner')
    idBlok: number;
    kelompokpbl: number;
    idsDosen?: number[];
    dosen?: DosenTrainerDosenItem[];  // array of dosen
    createdAt?: string | null;
    updatedAt?: string | null;
    // Computed/derived (for display)
    idDosen?: number;        // from dosen[0].idDosen
    namaDosen?: string;      // from dosen[0].namaDosen
    nip?: string;            // from dosen[0].nip or nidn
    // Legacy alias
    idBlokTraner?: number;
}

export interface DosenTrainerListResponse {
    result: string;
    detail: string;
    code: number;
    limit: number;
    page: number;
    total: number;
    totalPage: number;
    data: DosenTrainerItem[];
}

export interface CreateDosenTrainerPayload {
    idBlok: number;
    idDosen: number;
    kelompokpbl: number | string;
}

export interface UpdateDosenTrainerPayload {
    idDosen?: number;
    kelompokpbl?: number | string;
}

// ── Kehadiran Blok ────────────────────────────────────────────────────

export interface KehadiranPresence {
    studentName: string;
    studentNim: string;
    attendence: number; // 0 = tidak hadir, 1 = hadir
}

export interface KehadiranBlokItem {
    idJadwal: number;
    roomName: string | null;
    topic: string | null;
    lecture: string | null;
    tanggal: string;
    jamMulai: string;
    jamSelesai: string;
    presence: KehadiranPresence[];
}

export type KehadiranType = 'pbl' | 'praktikum' | 'kuliah';
