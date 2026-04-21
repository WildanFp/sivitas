import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    ListMahasiswaResponse,
    ListMahasiswaParams,
    CreateMahasiswaPayload,
    CreateMahasiswaResponse,
    UpdateMahasiswaPayload,
    UpdateMahasiswaResponse,
    ListJalurPenerimaanResponse,
    ListAgamaResponse,
    ListKotaResponse,
    ListProvinsiResponse,
    DetailMahasiswaResponse
} from '../types';
import { mahasiswaService } from '../services/mahasiswaService';

export const useMahasiswaList = (params: ListMahasiswaParams) => {
    return useQuery<ListMahasiswaResponse>({
        queryKey: ['mahasiswa', params],
        queryFn: () => mahasiswaService.getMahasiswa(params),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};

export const useMahasiswaDetail = (id: number | null) => {
    return useQuery<DetailMahasiswaResponse>({
        queryKey: ['mahasiswa', id],
        queryFn: () => mahasiswaService.getMahasiswaDetail(id!),
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
    });
};

export const useCreateMahasiswa = () => {
    const queryClient = useQueryClient();

    return useMutation<CreateMahasiswaResponse, Error, CreateMahasiswaPayload>({
        mutationFn: (payload: CreateMahasiswaPayload) => mahasiswaService.createMahasiswa(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['mahasiswa'] });
        }
    });
};

export const useUpdateMahasiswa = () => {
    const queryClient = useQueryClient();

    return useMutation<UpdateMahasiswaResponse, Error, { id: number; payload: UpdateMahasiswaPayload }>({
        mutationFn: ({ id, payload }) => mahasiswaService.updateMahasiswa(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['mahasiswa'] });
        }
    });
};

export const useDeleteMahasiswa = () => {
    const queryClient = useQueryClient();

    return useMutation<void, Error, number>({
        mutationFn: (id: number) => mahasiswaService.deleteMahasiswa(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['mahasiswa'] });
        }
    });
};

// Catalogs - Re-exported from global hooks
export {
    useJalurPenerimaanList,
    useAgamaList,
    useKotaList,
    useProvinsiList
} from "@/hooks/useKatalog";
