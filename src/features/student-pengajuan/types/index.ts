// Student Pengajuan Judul Types — matches the API response from
// GET /akademik/mahasiswa/tugas-akhir/judul?idMahasiswa=XX

export interface StudentPengajuanJudul {
  idTugasAkhirJudul: number;
  idMahasiswa: number;
  idPeriodeTugasAkhir: number;
  judul: string;
  konsentrasi: string | null;
  jenisPenelitian: string | null;
  jenisSeminar: "usulan" | "hasil";
  ipk: string | null;
  sks: number | null;
  idPembimbing1: number | null;
  idPembimbing2: number | null;
  idPenelaah: number | null;
  idWakilKomisi: number | null;
  idPembimbingAkademik: number | null;
  status: "submitted" | "approved" | "rejected" | "draft";
  fileProposal: string | null;
  fileKhs: string | null;
  fileFormulirPendaftaran: string | null;
  tanggalPengajuan: string | null;
  tanggalDisetujui: string | null;
  alasanDitolak: string | null;
  createdAt: string;
  updatedAt: string;
  namaPembimbing1: string | null;
  namaPembimbing2: string | null;
  namaPeriode: string | null;
}

export interface StudentPengajuanFilters {
  search: string;
  status: string;
  jenisSeminar: string;
}

export interface CreatePengajuanBody {
  idPeriodeTugasAkhir: number;
  judul: string;
  konsentrasi?: string;
  jenisPenelitian?: string;
  jenisSeminar?: "usulan" | "hasil";
  ipk?: string;
  sks?: number;
  idPembimbing1: number;
  idPembimbing2?: number;
}

export interface StudentPengajuanApiResponse {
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
  data: StudentPengajuanJudul[];
}
