export interface TugasDosen {
  idBloktugas: string;
  idJadwal: number;
  deskripsiTugas: string;
  linkFile?: string;
  kategoriTugasproject?: number;
  idJenistugas?: number;
  bobot?: number | null;
  targetSelesai: string;
  jamTargetSelesai?: string;
  adakelompok: number;
  adapresentasi: number;
  topikKuliah: string;
  kodeKelas: string;
  jenisTugas?: string | null;
  idBlok: string;
  namaDosen?: string;
  createdBy?: string | null;
  updatedBy?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TugasFilters {
  search: string;
}

export interface PaginatedResponse {
  data: TugasDosen[];
  total: number;
  totalPage: number;
  page: number;
  limit: number;
}
