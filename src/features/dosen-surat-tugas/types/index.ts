export interface SuratTugas {
  idTugasAkhirSeminar: number;
  idJudulTugasAkhir: number;
  nim: string;
  namaMahasiswa: string;
  judul: string;
  jenis: "usulan" | "hasil";
  status: "pending" | "submitted" | "approved" | "scheduled" | "completed" | "draft";
  myRoles?: string[];
  ruangan?: string;
  jadwal?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SuratTugasFilters {
  search: string;
  jenis: string;
  status: string;
  startDate: string;
  endDate: string;
}
