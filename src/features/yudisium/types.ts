export interface YudisiumStatusResponse {
    status: number;
    message: string;
    linkTranskripSementara?: string;
    dosenPa?: string;
    toeflScore?: string;
    tempatLahir?: string;
    tanggalLahir?: string;
    noHp?: string;
    email?: string;
    alamatKtp?: string;
    alamatDomisili?: string;
    target?: string;
}

export interface YudisiumSyaratItem {
    idYudisiumSyarat: number;
    idTahunYudisium: number;
    nomor: number;
    namaSyarat: string;
    jenis: number;
    tahunAkademik: number;
    statusTahunAkademik?: number;
    statusUpload: number;
    linkFile?: string;
    idMahasiswaYudisiumSyarat?: number;
}

export interface UploadSyaratForm {
    file: File | null;
    id_yudisium_syarat: number;
    tahun_akademik: number;
}
