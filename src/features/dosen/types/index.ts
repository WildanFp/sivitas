// Dosen types - exported from globalService.ts and added payload types

// Core Entity Type (from globalService.ts)
export interface Dosen {
  idDosen: number;
  namaDosen: string;
  jenisKelamin: string;
  nip: string;
  nidn: string;
  jabatanStruktural: string;
  kewarganegaraan: string;
  tempatLahir: string;
  tanggalLahir: string;
  nik: string;
  idAgama: number;
  domisiliJalan: string;
  domisiliRt: string;
  domisiliRw: string;
  domisiliDusun: string;
  domisiliKelurahan: string;
  domisiliKota: number;
  domisiliProvinsi: number;
  domisiliKodepos: string | number;
  noTelepon1: string;
  noTelepon2: string | null;
  email: string;
  tanggalBergabung: string;
  noSkCpns: string | null;
  tanggalSkCpns: string | null;
  tanggalPengangkatan: string | null;
  noSkPengangkatan: string | null;
  lembagaPengangkatan: string | null;
  pangkat: string | null;
  golongan: string | null;
  idStatusPernikahan: number;
  lokasiKantor: string;
  status: number;
  foto: string | null;
  createdAt: string;
  namaJeniskepegawaian?: string;
  namaStatuspernikahan?: string;
  namaAgama?: string;
  namaKota?: string;
  namaProvinsi?: string;
  akademikBlok?: unknown[];
  totalMahasiswaBimbingan?: string;
  penjadwalanStatus?: boolean;
  jabatanFungsional?: string;
  idJeniskepegawaian?: number;
}

// Response Types (from globalService.ts)
export interface DosenListResponse {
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
  data: Dosen[];
}

export interface DosenDetailResponse {
  result: string;
  detail: string;
  path: string;
  date: string;
  code: number;
  version: string;
  data: Dosen;
}

// Mutation Response Types
export interface CreateDosenResponse {
  result: string;
  detail: string;
  code: number;
  data: Dosen;
}

export interface UpdateDosenResponse {
  result: string;
  detail: string;
  code: number;
  data: Dosen;
}

// Parameter Types
export interface DosenListParams {
  limit?: number;
  page?: number;
}

// Payload Types for Mutations
export interface CreateDosenPayload {
  namaDosen: string;
  nip: string;
  nidn: string;
  nik: string;
  jenisKelamin: string;
  tempatLahir: string;
  tanggalLahir: string;
  kewarganegaraan: string;
  idAgama: number;
  idJeniskepegawaian: number;
  jabatanStruktural: string;
  jabatanFungsional?: string;
  lokasiKantor: string;
  tanggalBergabung: string;
  status: number;
  email: string;
  noTelepon1: string;
  noTelepon2?: string;
  idStatusPernikahan: number;
  domisiliJalan: string;
  domisiliRt: string;
  domisiliRw: string;
  domisiliDusun: string;
  domisiliKelurahan: string;
  domisiliKodepos: string;
  domisiliKota: number;
  domisiliProvinsi: number;
  noSkCpns?: string;
  tanggalSkCpns?: string;
  tanggalPengangkatan?: string;
  noSkPengangkatan?: string;
  lembagaPengangkatan?: string;
  pangkat?: string;
  golongan?: string;
  foto?: string;
}

export interface UpdateDosenPayload extends CreateDosenPayload {}
