// Dosen Pembimbing Akademik (PA) Types

export interface JadwalBimbinganParams {
    limit?: number;
    offset?: number;
    keyword?: string;
    period_start?: string;
    period_end?: string;
    status?: number;
}

export interface MahasiswaBimbingan {
    id_mahasiswa: number;
    nama_mahasiswa: string;
    nim: string;
    foto?: string;
    status?: number;
    solusi?: string;
    alasan_ditolak?: string;
}

export interface JadwalBimbinganItem {
    id_jadwal_bimbingan: number;
    id_mahasiswa: number;
    id_dosen: number;
    tahun_akademik: number;
    semester: number;
    tanggal_bimbingan: string;
    jam_mulai: string;
    jam_selesai: string;
    deskripsi: string;
    status: number; // 1=belum bimbingan, 2=tidak bimbingan, 3=selesai
    solusi?: string;
    alasan_ditolak?: string;
    nama_mahasiswa?: string;
    nim?: string;
    nama_dosen?: string;
}

export interface JadwalBimbinganResponse {
    code?: number;
    success?: boolean;
    data: JadwalBimbinganItem[];
    total_data?: number;
}

// Add Guidance
export interface TambahJadwalBimbinganBody {
    id_mahasiswa: number;
    id_dosen: number;
    tahun_akademik: string;
    semester: number;
    tanggal_bimbingan: string;
    jam_mulai: string;
    jam_selesai: string;
    deskripsi: string;
    status?: number; // Default 1=belum bimbingan
}

export interface TambahJadwalResponse {
    code?: number;
    success?: boolean;
    message?: string;
    data?: any;
}

// Update Status
export interface UpdateStatusBimbinganBody {
    id_jadwal_bimbingan: number;
    status: number; // 1=terima, 2=tidak bimbingan, 3=selesai
    solusi?: string;
    alasan_ditolak?: string;
}

export interface UpdateStatusResponse {
    code?: number;
    success?: boolean;
    message?: string;
    data?: any;
}

// Guidance Relations (list of PA students)
export interface BimbinganRelation {
    id_mahasiswa?: number;
    nama_mahasiswa?: string;
    nim?: string;
    status?: number;
}

export interface DosenBimbinganResponse {
    code?: number;
    success?: boolean;
    data: BimbinganRelation[];
}
