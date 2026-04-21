export interface JadwalSeminar {
  idTugasAkhirSeminar: number;
  idJudulTugasAkhir: number;
  jenis: 'usulan' | 'hasil';
  ruangan?: string;
  jadwal: string;
  sumberDana?: string;
  status: 'pending' | 'submitted' | 'approved' | 'scheduled' | 'completed' | 'draft';
  namaMahasiswa?: string;
  nim?: string;
  judul?: string;
  createdAt?: string;
  updatedAt?: string;

  // Dosen-related fields
  idPembimbing1?: number;
  idPembimbing2?: number;
  idPenelaah?: number;
  idWakilKomisi?: number;
  idPembimbingAkademik?: number;
  namaPembimbing1?: string;
  namaPembimbing2?: string;
  namaPenelaah?: string;
  namaWakilKomisi?: string;
  namaPembimbingAkademik?: string;
}

export interface JadwalSeminarFilters {
  search: string;
  type: string;
  status: string;
}

export interface JadwalSeminarView {
  mode: 'calendar' | 'list';
}

// API Response and Request types
export interface SeminarDetailResponse {
  data?: JadwalSeminar;
  code?: number;
  message?: string;
}

export interface UpdateSeminarStatusBody {
  id: number;
  status: 'pending' | 'submitted' | 'approved' | 'scheduled' | 'completed' | 'draft';
}

export interface UpdateSeminarStatusResponse {
  code?: number;
  message?: string;
  data?: any;
}
