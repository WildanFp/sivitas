export const queryKeys = {
  kegiatan: {
    all: ["kegiatan"] as const,
    levelKegiatan: (params?: { limit?: number }) =>
      [...queryKeys.kegiatan.all, "level-kegiatan", params] as const,
  },
  dosen: {
    all: ["dosen"] as const,
    listDosen: (params?: { limit?: number; page?: number }) =>
      [...queryKeys.dosen.all, "list-dosen", params] as const,
  },
  beasiswa: {
    all: ["beasiswa"] as const,
    list: (params?: { limit?: number; page?: number }) =>
      [...queryKeys.beasiswa.all, "list", params] as const,
  },
};
