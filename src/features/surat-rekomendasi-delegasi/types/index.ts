export interface SuratPengesahanItem {
    id: number;
    id_mahasiswa: string;
    data_mahasiswa: string;
    keterangan: string;
    periode: string;
    tahun_akademik: string;
    link_lampiran: string | null;
    approved_by: string | null;
    approved_at: string | null;
    data_approved_by: string | null;
    no_surat: string | null;
    tanggal_surat: string | null;
    id_template: string | null;
    jabatan_penandatangan: string | null;
    nama_penandatangan: string | null;
    data_nama_penandatangan: string | null;
    id_dosen: string | null;
    id_pegawai: string | null;
    is_generate_qrcode: string | null;
    qrcode: string | null;
    link_surat: string | null;
    generated_by: string | null;
    generated_at: string | null;
    data_generated_by: string | null;
    status: string;
    created_by: string | null;
    created_by_name: string | null;
    updated_by: string | null;
    updated_by_name: string | null;
    status_approval: string | null;
    data_approval_1: string | null;
    date_approval_1: string | null;
    data_approval_2: string | null;
    date_approval_2: string | null;
    data_approval_3: string | null;
    date_approval_3: string | null;
    date_approval_4: string | null;
    data_approval_4: string | null;
    date_approval_5: string | null;
    data_approval_5: string | null;
    id_template_flow: number | null;
    file_surat_approval: string | null;
    alasan_penolakan: string | null;
    created_at: string;
    updated_at: string;
    jenis_surat: string | null;
    waktu_mulai: string | null;
    waktu_selesai: string | null;
    lokasi_kegiatan: string | null;
}

export interface SuratPengesahanListParams {
    page?: number;
    limit?: number;
    search?: string;
    tahun_akademik?: string;
    periode?: string;
    status?: string;
}

export interface SuratPengesahanListResponse {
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
    data: SuratPengesahanItem[];
}
