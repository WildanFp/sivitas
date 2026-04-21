export interface PeriodeTugasAkhir {
    idPeriodeTugasAkhir: number;
    nama: string;
    tanggalMulai?: string;
    tanggalSelesai?: string;
    status?: string;
}

export interface TugasAkhirJudul {
    idTugasAkhirJudul: number;
    idMahasiswa: number;
    idPeriodeTugasAkhir: number;
    judul: string;
    konsentrasi?: string;
    jenisPenelitian?: string;
    jenisSeminar?: "usulan" | "hasil";
    ipk?: number;
    sks?: number;
    idPembimbing1: number;
    idPembimbing2?: number;
    idPenelaah?: number;
    idWakilKomisi?: number;
    idPembimbingAkademik?: number;
    status: "draft" | "submitted" | "approved" | "rejected";
    alasanDitolak?: string;
    fileProposal?: string;
    fileKhs?: string;
    fileFormulirPendaftaran?: string;
    tanggalPengajuan?: string;
    tanggalDisetujui?: string;
    createdAt?: string;
    updatedAt?: string;
    namaPembimbing1?: string;
    namaPembimbing2?: string;
    namaPeriode?: string;
}

export interface TugasAkhirSeminar {
    idTugasAkhirSeminar: number;
    idJudulTugasAkhir: number;
    jenis: "usulan" | "hasil";
    ruangan?: string;
    jadwal?: string;
    sumberDana?: string;
    status: string;
    terkunci?: boolean;
    fileTurnitin?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface TugasAkhirBimbingan {
    idTugasAkhirBimbingan: number;
    idJudulTugasAkhir: number;
    idDosen: number;
    tanggal: string;
    materi: string;
    saran: string;
    createdAt?: string;
    updatedAt?: string;
    namaDosen?: string;
    judulTugasAkhir?: string;
}

export interface CreateJudulBody {
    idPeriodeTugasAkhir: number;
    judul: string;
    jenisSeminar?: "usulan" | "hasil";
    konsentrasi?: string;
    jenisPenelitian?: string;
    ipk?: number;
    sks?: number;
    idPembimbing1: number;
    idPembimbing2?: number;
    idPenelaah?: number;
    idWakilKomisi?: number;
    idPembimbingAkademik?: number;
}

export interface CreateSeminarBody {
    idJudulTugasAkhir: number;
    jenis: "usulan" | "hasil";
    ruangan?: string;
    jadwal?: string;
    sumberDana?: string;
}

export interface CreateBimbinganBody {
    idJudulTugasAkhir: number;
    idDosen: number;
    tanggal: string;
    materi: string;
    saran: string;
}
