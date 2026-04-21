export interface MonitoringSkripsi {
  idTugasAkhirJudul: number;
  nim: string;
  namaMahasiswa: string;
  email: string;
  periode: string;
  judul: string;
  konsentrasi?: string;
  jenisSeminar: "usulan" | "hasil" | null;
  statusSeminarUsulan: "pending" | "scheduled" | "completed" | null;
  statusSeminarHasil: "pending" | "scheduled" | "completed" | null;
  statusJudul: "diajukan" | "disetujui" | "ditolak";
  pembimbing1?: string;
  pembimbing2?: string;
  progress?: number;
  tanggalPengajuan?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface MonitoringSkripsiFilters {
  search: string;
  statusJudul: string;
  jenisSeminar: string;
  statusSeminar: string;
  periode: string;
}
