export interface SeminarUsulan {
  idTugasAkhirSeminar: number;
  idJudulTugasAkhir: number;
  nim: string;
  namaMahasiswa: string;
  judul: string;
  jenis: "usulan";
  ruangan?: string;
  jadwal?: string;
  sumberDana?: string;
  status: "pending" | "submitted" | "approved" | "scheduled" | "completed" | "draft";
  terkunci?: boolean;
  fileTurnitin?: string;
  myRoles?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SeminarUsulanFilters {
  search: string;
  status: string;
  startDate: string;
  endDate: string;
}
