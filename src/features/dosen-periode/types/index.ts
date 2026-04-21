export interface Periode {
  id: number;
  namaPeriode: string;
  tanggalMulai: string;
  tanggalSelesai: string;
  status: 'aktif' | 'non-aktif' | 'mendatang' | 'selesai';
  createdAt?: string;
  updatedAt?: string;
}

export interface PeriodeFormData {
  namaPeriode: string;
  tanggalMulai: string;
  tanggalSelesai: string;
}

export interface PeriodeFilters {
  search: string;
  status: string;
}
