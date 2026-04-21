// Student Schedule Types
// Based on API: /akademik/mahasiswa/list-jadwal-mahasiswa

export interface JadwalMahasiswa {
  idJadwal: number;
  idBlok: number;
  idJeniskuliah: number;
  idsBidangIlmu: string[];
  kelompokpbls: string[] | null;
  kodeJadwal: string;
  kodeKelas: string | null;
  topikKuliah: string;
  tanggal: string;
  jamMulai: string;
  jamSelesai: string;
  idDosen: number;
  idDosentamu: number | null;
  idLokasi: number;
  status: number;
  themeColor: string | null;
  uniqueCode: string | null;
  namaMatakuliah: string;
  kodeBlok: string;
  semester: number;
  namaLokasi: string;
  namaDosen: string;
  namaDosentamu: string | null;
  namaDosenklinik: string | null;
  jenisKuliah: string;
  kelompokPbls: string | null;
  hari: string;
  startAble: number;
  qrAbsen: string | null;
}

export interface JadwalMahasiswaResponse {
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
  data: JadwalMahasiswa[];
}

// Unified type that can be used by components
export interface UnifiedJadwal {
  id: number;
  jenis: string;
  ruangan?: string;
  jadwal: string;
  status: string;
  title: string;
  subtitle?: string;
  description?: string;
  // For seminar
  namaMahasiswa?: string;
  nim?: string;
  judul?: string;
  // For mahasiswa
  namaMatakuliah?: string;
  namaDosen?: string;
  jenisKuliah?: string;
  kodeJadwal?: string;
}

// Transform student API data to unified format
export function transformJadwalMahasiswaToUnified(item: JadwalMahasiswa): UnifiedJadwal {
  const dateTime = new Date(`${item.tanggal.split('T')[0]}T${item.jamMulai}`);
  return {
    id: item.idJadwal,
    jenis: item.jenisKuliah,
    ruangan: item.namaLokasi,
    jadwal: dateTime.toISOString(),
    status: item.status === 1 ? 'scheduled' : 'pending',
    title: item.topikKuliah || item.namaMatakuliah,
    subtitle: item.kodeJadwal,
    description: item.namaMatakuliah,
    namaMatakuliah: item.namaMatakuliah,
    namaDosen: item.namaDosen,
    jenisKuliah: item.jenisKuliah,
    kodeJadwal: item.kodeJadwal,
  };
}
