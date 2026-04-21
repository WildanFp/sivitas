export interface PengajuanJudul {
  idTugasAkhirJudul: number;
  nim: string;
  namaMahasiswa: string;
  email: string;
  periode: string;
  tanggalPengajuan: string;
  judul: string;
  jenisSeminar: "usulan" | "hasil";
  pembimbing1?: string;
  pembimbing2?: string;
  penelaah?: string;
  wakilKomisi?: string;
  pembimbingAkademik?: string;
  status: "diajukan" | "disetujui" | "ditolak";
  createdAt?: string;
  updatedAt?: string;
}

export interface PengajuanFilters {
  search: string;
  status: string;
  periode: string;
  jenisSeminar: string;
}

export interface ApproveRejectData {
  idTugasAkhirJudul: number;
  status: "disetujui" | "ditolak";
  alasan?: string;
}
