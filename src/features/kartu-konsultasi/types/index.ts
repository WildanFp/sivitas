export interface KartuKonsultasi {
  idTugasAkhirBimbingan: number;
  idJudulTugasAkhir: number;
  idDosen: number;
  tanggal: string;
  materi: string;
  saran: string;
  namaMahasiswa?: string;
  nim?: string;
  judul?: string;
  namaDosen?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface KartuKonsultasiFilters {
  search: string;
  judulId: string;
}

export interface KartuKonsultasiEditFormData {
  tanggal: string;
  materi: string;
  saran: string;
}
