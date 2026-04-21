export interface LevelKegiatan {
  id: string;
  namaLevelkegiatan: string;
  createdBy: string | null;
  createdByName: string | null;
  updatedBy: string | null;
  updatedByName: string | null;
  createdAt: string;
  updatedAt: string | null;
}

export interface LevelKegiatanResponse {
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
  data: LevelKegiatan[];
}

export interface LevelKegiatanParams {
  limit?: number;
  page?: number;
}
