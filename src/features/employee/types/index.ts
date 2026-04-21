export interface JenisKepegawaian {
  idJenisKepegawaian: number;
  namaJenisKepegawaian: string;
}

export interface StatusPernikahan {
  idStatuspernikahan: number;
  namaStatuspernikahan: string;
}

export interface Agama {
  idAgama: number;
  namaAgama: string;
}

export interface Kota {
  idKota: number;
  namaKota: string;
}

export interface Provinsi {
  idProvinsi: number;
  namaProvinsi: string;
}

export interface Pegawai {
  idPegawai: number;
  namaPegawai: string;
  jenisKelamin: string;
  noIndukPegawai: string;
  jabatanFungsional: string | null;
  jabatanStruktural: string;
  kewarganegaraan: string;
  tempatLahir: string;
  tanggalLahir: string;
  nik: string;
  idAgama: number;
  domisiliJalan: string;
  domisiliRw: string;
  domisiliRt: string;
  domisiliDusun: string;
  domisiliKelurahan: string;
  domisiliKota: number;
  domisiliProvinsi: number;
  domisiliKodepos: string;
  noTelepon1: string;
  noTelepon2: string;
  email: string;
  idJenisKepegawaian: number;
  tanggalBergabung: string;
  idStatusPernikahan: number;
  lokasiKantor: string;
  status: number;
  foto: string | null;
  uniqueCode: string | null;
  idUnitKerja: number | null;
  createdAt: string;
  updatedAt: string;
  updatedBy: number | null;
  createdBy: number | null;
  // Optional Display Names (for Table/Detail)
  namaAgama?: string;
  namaJenisKepegawaian?: string;
  namaStatusPernikahan?: string;
  namaKota?: string;
  namaProvinsi?: string;
}

export interface PegawaiResponse {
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
  data: Pegawai[];
}

export interface DetailPegawaiResponse {
  result: string;
  detail: string;
  path: string;
  date: string;
  code: number;
  version: string;
  data: Pegawai;
}

export interface PegawaiParams {
  limit?: number;
  page?: number;
}

export interface CreatePegawaiPayload {
  namaPegawai: string;
  jenisKelamin: string;
  noIndukPegawai: string;
  jabatanFungsional: string | null;
  jabatanStruktural: string;
  kewarganegaraan: string;
  tempatLahir: string;
  tanggalLahir: string;
  nik: string;
  idAgama: number;
  domisiliJalan: string;
  domisiliRw: string;
  domisiliRt: string;
  domisiliDusun: string;
  domisiliKelurahan: string;
  domisiliKota: number;
  domisiliProvinsi: number;
  domisiliKodepos: string;
  noTelepon1: string;
  noTelepon2: string;
  email: string;
  idJenisKepegawaian: number;
  tanggalBergabung: string;
  idStatusPernikahan: number;
  lokasiKantor: string;
  status: number;
  foto: string | null;
}

export interface UpdatePegawaiPayload extends CreatePegawaiPayload { }

export interface CreatePegawaiResponse {
  result: string;
  detail: string;
  code: number;
  data: Pegawai;
}

export interface UpdatePegawaiResponse {
  result: string;
  detail: string;
  code: number;
  data: Pegawai;
}

// Catalog Types
export interface ListAgamaResponse {
  result: string;
  detail: string;
  code: number;
  data: Agama[];
}

export interface ListKotaResponse {
  result: string;
  detail: string;
  code: number;
  data: Kota[];
}

export interface ListProvinsiResponse {
  result: string;
  detail: string;
  code: number;
  data: Provinsi[];
}

export interface ListJenisKepegawaianResponse {
  result: string;
  detail: string;
  code: number;
  data: JenisKepegawaian[];
}

export interface ListStatusPernikahanResponse {
  result: string;
  detail: string;
  code: number;
  data: StatusPernikahan[];
}
