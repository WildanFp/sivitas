import { useQuery } from "@tanstack/react-query";
import { katalogService, ListAgamaResponse, ListKotaResponse, ListProvinsiResponse, ListJenisKepegawaianResponse, ListStatusPernikahanResponse, ListJalurPenerimaanResponse, ListKelompokMatakuliahResponse, ListMetodekuliahResponse, ListTaskTypeResponse, ListRsRekananResponse } from "@/services/katalogService";

export const useAgamaList = () => {
    return useQuery<ListAgamaResponse>({
        queryKey: ["katalog", "agama"],
        queryFn: () => katalogService.getAgama(),
        staleTime: 30 * 60 * 1000,
    });
};

export const useKotaList = () => {
    return useQuery<ListKotaResponse>({
        queryKey: ["katalog", "kota"],
        queryFn: () => katalogService.getKota(),
        staleTime: 30 * 60 * 1000,
    });
};

export const useProvinsiList = () => {
    return useQuery<ListProvinsiResponse>({
        queryKey: ["katalog", "provinsi"],
        queryFn: () => katalogService.getProvinsi(),
        staleTime: 30 * 60 * 1000,
    });
};

export const useJenisKepegawaianList = () => {
    return useQuery<ListJenisKepegawaianResponse>({
        queryKey: ["katalog", "jenis-kepegawaian"],
        queryFn: () => katalogService.getJenisKepegawaian(),
        staleTime: 30 * 60 * 1000,
    });
};

export const useStatusPernikahanList = () => {
    return useQuery<ListStatusPernikahanResponse>({
        queryKey: ["katalog", "status-pernikahan"],
        queryFn: () => katalogService.getStatusPernikahan(),
        staleTime: 30 * 60 * 1000,
    });
};

export const useJalurPenerimaanList = () => {
    return useQuery<ListJalurPenerimaanResponse>({
        queryKey: ["katalog", "jalur-penerimaan"],
        queryFn: () => katalogService.getJalurPenerimaan(),
        staleTime: 30 * 60 * 1000,
    });
};

export const useKelompokMatakuliahList = () => {
    return useQuery<ListKelompokMatakuliahResponse>({
        queryKey: ["katalog", "kelompok-matakuliah"],
        queryFn: () => katalogService.getKelompokMatakuliah(),
        staleTime: 30 * 60 * 1000,
    });
};

export const useMetodekuliahList = () => {
    return useQuery<ListMetodekuliahResponse>({
        queryKey: ["katalog", "metodekuliah"],
        queryFn: () => katalogService.getMetodekuliah(),
        staleTime: 30 * 60 * 1000,
    });
};

export const useJenisKuliahList = () => {
    return useQuery({
        queryKey: ["katalog", "jenis-kuliah"],
        queryFn: () => katalogService.getJenisKuliah(),
        staleTime: 30 * 60 * 1000,
    });
};

export const useLokasiList = () => {
    return useQuery({
        queryKey: ["katalog", "lokasi"],
        queryFn: () => katalogService.getLokasi(),
        staleTime: 30 * 60 * 1000,
    });
};

export const useBidangIlmuList = () => {
    return useQuery({
        queryKey: ["katalog", "bidang-ilmu"],
        queryFn: () => katalogService.getBidangIlmu(),
        staleTime: 30 * 60 * 1000,
    });
};

export const useDosenTamuList = () => {
    return useQuery({
        queryKey: ["katalog", "dosen-tamu"],
        queryFn: () => katalogService.getDosenTamu(),
        staleTime: 30 * 60 * 1000,
    });
};

export const useTaskTypeList = () => {
    return useQuery<ListTaskTypeResponse>({
        queryKey: ["katalog", "task-type"],
        queryFn: () => katalogService.getTaskType(),
        staleTime: 30 * 60 * 1000,
    });
};

export const useRsRekananList = () => {
    return useQuery<ListRsRekananResponse>({
        queryKey: ["katalog", "rs-rekanan"],
        queryFn: () => katalogService.getRsRekanan(),
        staleTime: 30 * 60 * 1000,
    });
};

