export interface PraktekLapanganMember {
    idPrakteklapanganmahasiswa: number;
    idMahasiswa: number;
    idPrakteklapangan: number;
    namaMahasiswa: string;
    noIndukmahasiswa: string;
    foto: string | null;
    email: string;
    noTelepon1: string;
    nilaiLaporan: number | null;
    nilaiPresentasi: number | null;
    idPlpresentasi: number | null;
    tanggalPresentasi: string | null;
    jamMulai: string | null;
    jamSelesai: string | null;
    idLokasi: number | null;
    namaLokasi: string | null;
    idDosenpenilai: number | null;
    namaDosenpenilai: string | null;
}

export interface PraktekLapangan {
    idPrakteklapangan: number;
    idBlok: number;
    namaKelompok: string;
    idLokasipenempatan: number;
    idDosenpembimbing: number;
    kelompokpbl: number;
    linkFilepengantar: string | null;
    linkFilelaporan: string | null;
    tanggalPenilaianlaporan: string | null;
    idDosenpenilailaporan: number | null;
    status: number;
    tipePresentasi: 'individu' | 'kelompok';
    namaDosenpembimbing: string;
    namaDosenpenilailaporan: string | null;
    lokasiPenempatan: string;
    anggota: PraktekLapanganMember[];
}

export interface ListPraktekLapanganParams {
    idBlok?: number;
    keyword?: string;
    page?: number;
    limit?: number;
}

export interface ListPraktekLapanganResponse {
    result: string;
    detail: string;
    data: PraktekLapangan[];
    limit: number;
    page: number;
    total: number;
}

export interface CreatePraktekLapanganPayload {
    idBlok: number;
    namaKelompok: string;
    idLokasipenempatan: number;
    idDosenpembimbing: number;
    kelompokpbl: number;
    tipePresentasi: 'individu' | 'kelompok';
    status?: number;
}

export interface UpdatePraktekLapanganPayload extends Partial<CreatePraktekLapanganPayload> { }

export interface UpdatePresentasiPlPayload {
    tanggalPresentasi?: string;
    jamMulai?: string;
    jamSelesai?: string;
    idLokasi?: number;
    idDosenpenilai1?: number;
}

export interface UpdateNilaiPlPayload {
    nilaiLaporan?: number;
    nilaiPresentasi?: number;
}
