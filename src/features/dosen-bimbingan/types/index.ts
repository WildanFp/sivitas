export interface BimbinganDosen {
  idTugasAkhirSeminar: number;
  idJudulTugasAkhir: number;
  nim: string;
  namaMahasiswa: string;
  judul: string;
  jenis: "usulan" | "hasil";
  status: "pending" | "submitted" | "approved" | "scheduled" | "completed" | "draft";
  ruangan?: string;
  jadwal?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BimbinganDosenFilters {
  search: string;
  status: string;
}
