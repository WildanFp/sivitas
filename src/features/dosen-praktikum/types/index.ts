export interface PraktikumDosen {
  idJadwal: number;
  idBlok: number;
  tanggal: string;
  jamMulai: string;
  jamSelesai: string;
  kodeJadwal: string;
  kelompokPbl: string;
  topik: string;
  lokasi: string;
}

export interface Mahasiswa {
  idMahasiswa: number;
  nim: string;
  nama: string;
  email: string;
  kehadiran?: 'hadir' | 'tidak_hadir' | 'izin';
  nilai?: number;
  keterangan?: string;
}

export interface Penilaian {
  idPenilaian: number;
  idMahasiswa: number;
  nim: string;
  nama: string;
  nilai: number;
  keterangan?: string;
  tanggal: string;
}

export interface PraktikumFilters {
  search: string;
  mataKuliah: string;
  status: string;
  semester: string;
}

export interface NilaiFormData {
  nilai: number;
  keterangan: string;
}
