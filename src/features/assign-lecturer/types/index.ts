import { Dosen, DosenListParams, DosenListResponse } from "@/services/globalService";

export type { Dosen, DosenListParams, DosenListResponse };

export interface LecturerUi {
  id: string;
  name: string;
  title: string;
  department: string;
  activeCourses: number;
  totalCredits: number;
  rating: number;
  avatar: string;
  status: string;
}


export interface DosenDetailResponse {
  result: string;
  detail: string;
  path: string;
  date: string;
  code: number;
  version: string;
  data: Dosen;
}


export interface CreateDosenPayload {
  namaDosen: string;
  jenisKelamin: string;
  nip: string;
  nidn: string;
  jabatanStruktural: string;
  kewarganegaraan: string;
  tempatLahir: string;
  tanggalLahir: string; // yyyy-MM-dd
  nik: string;
  idAgama: number;
  domisiliJalan: string;
  domisiliRt: string;
  domisiliRw: string;
  domisiliDusun: string;
  domisiliKelurahan: string;
  domisiliKota: number;
  domisiliProvinsi: number;
  domisiliKodepos: string;
  noTelepon1: string;
  noTelepon2?: string | null;
  email: string;
  tanggalBergabung: string; // yyyy-MM-dd
  noSkCpns?: string | null;
  tanggalSkCpns?: string | null; // yyyy-MM-dd
  tanggalPengangkatan?: string | null; // yyyy-MM-dd
  noSkPengangkatan?: string | null;
  lembagaPengangkatan?: string | null;
  pangkat?: string | null;
  golongan?: string | null;
  idStatusPernikahan: number;
  lokasiKantor: string;
  status: number;
  idJeniskepegawaian: number;
  createdBy?: number;
}

export type UpdateDosenPayload = CreateDosenPayload;

export interface CreateDosenResponse {
  result: string;
  detail: string;
  code: number;
  data: Dosen;
}

export interface UpdateDosenResponse {
  result: string;
  detail: string;
  code: number;
  data: Dosen;
}

