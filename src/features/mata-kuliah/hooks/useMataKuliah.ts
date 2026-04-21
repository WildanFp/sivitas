import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    ListMataKuliahResponse,
    ListMataKuliahParams,
    CreateMataKuliahPayload,
    CreateMataKuliahResponse,
    UpdateMataKuliahPayload,
    UpdateMataKuliahResponse,
} from '../types';
import { mataKuliahService } from '../services/matakuliahService';

export const useMataKuliahList = (params: ListMataKuliahParams) => {
    return useQuery<ListMataKuliahResponse>({
        queryKey: ['matakuliah', params],
        queryFn: () => mataKuliahService.getMataKuliah(params),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};

export const useCreateMataKuliah = () => {
    const queryClient = useQueryClient();

    return useMutation<CreateMataKuliahResponse, Error, CreateMataKuliahPayload>({
        mutationFn: (payload: CreateMataKuliahPayload) => mataKuliahService.createMataKuliah(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['matakuliah'] });
        }
    });
};

export const useUpdateMataKuliah = () => {
    const queryClient = useQueryClient();

    return useMutation<UpdateMataKuliahResponse, Error, { id: number; payload: UpdateMataKuliahPayload }>({
        mutationFn: ({ id, payload }) => mataKuliahService.updateMataKuliah(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['matakuliah'] });
        }
    });
};

export const useDeleteMataKuliah = () => {
    const queryClient = useQueryClient();

    return useMutation<void, Error, number>({
        mutationFn: (id: number) => mataKuliahService.deleteMataKuliah(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['matakuliah'] });
        }
    });
};

// Catalogs - Re-exported from global hooks
export {
    useKelompokMatakuliahList,
    useMetodekuliahList
} from "@/hooks/useKatalog";
