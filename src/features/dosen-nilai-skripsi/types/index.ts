export interface NilaiSkripsi {
  idNilaiSkripsi: number;
  nim: string;
  namaMahasiswa: string;
  email: string;
  periode: string;
  judul: string;
  konsentrasi?: string;
  pembimbing1?: string;
  pembimbing2?: string;
  penelaah?: string;
  pembimbingAkademik?: string;
  nilaiSemproPembimbing?: number;
  nilaiSemproPenguji?: number;
  nilaiSemproPA?: number;
  nilaiSemhasPembimbing?: number;
  nilaiSemhasPenguji?: number;
  nilaiSemhasPA?: number;
  nilaiAkhir?: number;
  hurufMutu?: string;
  status: "pending" | "completed" | "revisi";
  tanggalUjian?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface NilaiSkripsiFilters {
  search: string;
  status: string;
  periode: string;
  hurufMutu: string;
}
