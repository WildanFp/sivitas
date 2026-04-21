// Types for Dosen Tugas Akhir Module
// Based on backend interfaces and following sivitas patterns

export interface Seminar {
    idTugasAkhirSeminar: number;
    idJudulTugasAkhir: number;
    jenis: 'usulan' | 'hasil';
    ruangan?: string;
    jadwal?: string;
    sumberDana?: string;
    status: 'pending' | 'submitted' | 'approved' | 'scheduled' | 'completed' | 'draft';
    terkunci?: boolean;
    fileTurnitin?: string;
    myRoles?: string[];
    createdAt: string;
    updatedAt: string;
    namaMahasiswa?: string;
    nim?: string;
    judul?: string;
}

export interface SeminarFilterParams {
    status?: string;
    type?: 'usulan' | 'hasil';
    startDate?: string;
    endDate?: string;
    keyword?: string;
}

export interface FormNilai {
    idFormNilai?: number;
    idSeminar: number;
    idJudulTugasAkhir: number;
    idDosen: number;
    formType: 'form9a' | 'form9b' | 'form11' | 'form17b' | 'form18' | 'form19';
    scores?: any;
    total?: number;
    average?: number;
    gradeLetter?: string;
    rawTotal?: number;
    createdAt: string;
    updatedAt: string;
    namaDosen?: string;
}

export interface Evaluasi {
    idEvaluasi: number;
    idSeminar: number;
    idJudulTugasAkhir: number;
    idDosen: number;
    halaman: string;
    jenis: string;
    keterangan: string;
    createdAt: string;
    updatedAt: string;
    namaDosen?: string;
}

export interface KartuKonsultasi {
    idTugasAkhirBimbingan: number;
    idJudulTugasAkhir: number;
    idDosen: number;
    tanggal: string;
    materi: string;
    saran: string;
    createdAt: string;
    updatedAt: string;
    namaDosen?: string;
    judul?: string;
    namaMahasiswa?: string;
    nim?: string;
}

export interface Bimbingan {
    idTugasAkhirBimbinganDosen: number;
    idSeminar: number;
    idJudulTugasAkhir: number;
    idDosen: number;
    komunikasi?: number;
    menghargai?: number;
    disiplin?: number;
    keaktifan?: number;
    average?: number;
    gradeLetter?: string;
    createdAt: string;
    updatedAt: string;
    namaDosen?: string;
    judul?: string;
    namaMahasiswa?: string;
    nim?: string;
}

export interface ThesisTitle {
    idTugasAkhirJudul: number;
    idMahasiswa: number;
    idPeriodeTugasAkhir?: number;
    judul: string;
    konsentrasi?: string;
    jenisPenelitian?: string;
    jenisSeminar?: 'usulan' | 'hasil';
    ipk?: number;
    sks?: number;
    idPembimbing1?: number;
    idPembimbing2?: number;
    idPenelaah?: number;
    idWakilKomisi?: number;
    idPembimbingAkademik?: number;
    status: 'draft' | 'submitted' | 'approved' | 'rejected';
    tanggalPengajuan?: string;
    tanggalDisetujui?: string;
    alasanDitolak?: string;
    createdAt: string;
    updatedAt: string;
    namaMahasiswa?: string;
    nim?: string;
    namaPembimbing1?: string;
    namaPembimbing2?: string;
}

// Form 9A - Seminar Usulan (Pembimbing)
export interface Form9AInput {
    idSeminar: number;
    idJudulTugasAkhir: number;
    idDosen: number;
    sikap: number;
    penyajian: number;
    kemampuan: number;
    penguasaan: number;
    ketSikap?: string;
    ketPenyajian?: string;
    ketKemampuan?: string;
    ketPenguasaan?: string;
}

// Form 9B - Seminar Usulan (Penelaah/Wakil Komisi)
export interface Form9BInput {
    idSeminar: number;
    idJudulTugasAkhir: number;
    idDosen: number;
    sikap: number;
    penyajian: number;
    formatPenulisan: number;
    tataTulisBahasa: number;
    ketSikap?: string;
    ketPenyajian?: string;
    ketFormatPenulisan?: string;
    ketTataTulisBahasa?: string;
}

// Form 11 - Seminar Usulan (Pembimbing Akademik)
export interface Form11Input {
    idSeminar: number;
    idJudulTugasAkhir: number;
    idDosen: number;
    judul: number;
    abstrak: number;
    pendahuluanLatar: number;
    pendahuluanTujuan: number;
    tinjauanKerangka: number;
    tinjauanHipotesis: number;
    metodeMateri: number;
    metodeKetepatan: number;
    metodeBatasan: number;
    metodeStatistik: number;
}

// Form 17B - Seminar Hasil (Penelaah/Wakil Komisi)
export interface Form17BInput {
    idSeminar: number;
    idJudulTugasAkhir: number;
    idDosen: number;
    sikap: number;
    penyajian: number;
    formatPenulisan: number;
    tataTulisBahasa: number;
    ketSikap?: string;
    ketPenyajian?: string;
    ketFormatPenulisan?: string;
    ketTataTulisBahasa?: string;
}

// Form 18 - Seminar Hasil (Pembimbing)
export interface Form18Input {
    idSeminar: number;
    idJudulTugasAkhir: number;
    idDosen: number;
    sikap: number;
    penyajian: number;
    kemampuan: number;
    penguasaan: number;
    ketSikap?: string;
    ketPenyajian?: string;
    ketKemampuan?: string;
    ketPenguasaan?: string;
}

// Form 19 - Seminar Hasil (Pembimbing Akademik)
export interface Form19Input {
    idSeminar: number;
    idJudulTugasAkhir: number;
    idDosen: number;
    judul: number;
    abstrak: number;
    pendahuluanLatar: number;
    pendahuluanTujuan: number;
    pendahuluanHipotesis: number;
    metodeMateri: number;
    metodeKetepatan: number;
    metodeBatasan: number;
    metodeStatistik: number;
    hasilRingkas: number;
    hasilPenyajian: number;
    hasilGambar: number;
    pembahasanMasalah: number;
    pembahasanKebulatan: number;
    pembahasanKeterbatasan: number;
    pembahasanBukti: number;
    daftarPustaka: number;
    tataBahasa: number;
    ketepatanWaktu: number;
}

// Thesis Evaluation (Surat Tugas)
export interface EvaluasiInput {
    idSeminar: number;
    idJudulTugasAkhir: number;
    idDosen: number;
    halaman: string;
    jenis: string;
    keterangan: string;
}

// Consultation Card (Kartu Konsultasi)
export interface KartuKonsultasiInput {
    idJudulTugasAkhir: number;
    idDosen: number;
    tanggal: string;
    materi: string;
    saran: string;
}

export interface KartuKonsultasiUpdate {
    idTugasAkhirBimbingan?: number;
    idDosen?: number;
    tanggal?: string;
    materi?: string;
    saran?: string;
}

// Guidance (Bimbingan Sempro/Semhas)
export interface BimbinganInput {
    idSeminar: number;
    idJudulTugasAkhir: number;
    idDosen: number;
    komunikasi?: number;
    menghargai?: number;
    disiplin?: number;
    keaktifan?: number;
}

export interface BimbinganUpdate {
    idJudulTugasAkhir?: number;
    idDosen?: number;
    idSeminar?: number;
    komunikasi?: number;
    menghargai?: number;
    disiplin?: number;
    keaktifan?: number;
}
