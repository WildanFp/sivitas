export interface PanumInformasiItem {
    idMahasiswaCoass: number;
    idMahasiswa: number;
    noIndukmahasiswa: string;
    tanggalDaftar: string;
    statusPendaftaran: number;
    idKelompokCoass: number;
    nilaiPanum: string;
    catatanPanum: string;
    idKelompokCoassPanum: number;
    namaKelompokPanum: string;
    tanggalMulaiPanum: string;
    tanggalSelesaiPanum: string;
    namaMahasiswa: string;
    nimProfesi: string;
}

export interface JadwalRotasiPanumItem {
    idJadwalrotasiPanum: number;
    idKelompokCoassPanum: number;
    idStase: number;
    tanggalKegiatan: string;
    namaJadwal: string;
    jamMulai: string;
    jamSelesai: string;
    status: number;
    namaLokasi: string;
    namaKelompokPanum: string;
    namaStase: string;
    namaMahasiswa: string;
    idMahasiswa: number;
    idMahasiswaCoass: number;
    file?: string;
}

export interface LogbookPanumItem {
    catatanLogbook?: string;
    idJadwalrotasiPanum: number;
    idKegiatanCoass: number;
    idLogbookPanum: number;
    idMahasiswaCoass: number;
    idStase: number;
    kasus: string;
    lampiran?: string;
    namaKegiatanCoass: string;
    nimCoass: string;
    penilaianLogbook?: number;
    status: 0 | 1;
    tanggal: string;
    tanggalPenilaian?: string;
    tanggalValidasi?: string;
}

export interface KelompokRekananPanumItem {
    idMahasiswa: number;
    idMahasiswaCoass: number;
    namaMahasiswa: string;
    nimProfesi: string;
}

export interface GroubActivityItem {
    idKelompokCoass: number;
    idPeriodeCoass: number;
    namaKelompokCoass: string;
    tanggalMulaiPanum: string;
    tanggalSelesaiPanum: string;
}

export interface GetJadwalPanumParams {
    limit?: number;
    offset?: number;
    keyword?: string;
}

export interface GetPanumLogbookParams {
    limit?: number;
    offset?: number;
    idJadwalrotasiPanum?: number;
    id_jadwalrotasi_panum?: number;
}

export interface PostLogbookPanumBody {
    id_kegiatan_coass?: number | null;
    id_jadwalrotasi_panum: number | null;
    id_stase?: number | null;
    tanggal: string;
    kasus: string;
    file?: File | null;
    status?: 0;
}
