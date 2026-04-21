export interface BeasiswaRegulerRegistrationDocument {
    id: string;
    idLayananBeasiswa: string;
    idDokumenBeasiswa: string;
    linkLampiran: string;
    createdBy: string;
    createdByName: string;
    updatedBy: string | null;
    updatedByName: string | null;
    createdAt: string;
    updatedAt: string;
    namaDokumen: string;
}

export interface MahasiswaSnapshot {
    idMahasiswa: number;
    namaMahasiswa: string;
    nim: string;
    nisn?: string;
    jenisKelamin?: string;
    periode?: number;
    kewarganegaraan?: string;
    tempatLahir?: string;
    tanggalLahir?: string;
    email?: string;
    noTlp1?: string;
    status?: number;
    ipk?: number;
    sks?: number;
    semester?: number;
    tahunAkademik?: string;
}

export interface ApprovedBySnapshot {
    nama?: string;
}

export type BeasiswaRegistrationStatus = "Approved" | "Pending" | "Rejected" | (string & {});

export interface BeasiswaRegulerRegistrationDetail {
    id: string;
    idMahasiswa: string;
    dataMahasiswa: string;
    periode: string;
    tahunAkademik: string;
    tipeBeasiswa: string;
    status: BeasiswaRegistrationStatus;
    idBeasiswa: string;
    approvedBy: string | null;
    approvedAt: string | null;
    dataApprovedBy: string | null;
    linkLampiran: string | null;
    namaBeasiswa: string;
    penyelenggara: string;
    masaBeasiswa: string;
    mulaiSemester: string;
    selesaiSemester: string;
    createdBy: string;
    createdByName: string;
    updatedBy: string | null;
    updatedByName: string | null;
    createdAt: string;
    updatedAt: string;
    ipk: string;
    jumlahSks: string;
    tahun: string;
    deskripsi: string | null;
    alasanPenolakan: string | null;
    documents: BeasiswaRegulerRegistrationDocument[];
}

