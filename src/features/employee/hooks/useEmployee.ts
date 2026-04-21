import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { employeeService } from '../services/employeeService';
import {
    PegawaiParams,
    CreatePegawaiPayload,
    UpdatePegawaiPayload,
    CreatePegawaiResponse,
    UpdatePegawaiResponse,
    PegawaiResponse,
    ListAgamaResponse,
    ListKotaResponse,
    ListProvinsiResponse,
    ListJenisKepegawaianResponse,
    ListStatusPernikahanResponse,
    DetailPegawaiResponse
} from '../types';

export const useEmployeeList = (params?: PegawaiParams) => {
    return useQuery<PegawaiResponse>({
        queryKey: ['employee', params],
        queryFn: () => employeeService.getPegawai(params),
        staleTime: 5 * 60 * 1000,
    });
};

export const useEmployeeDetail = (id: number | null) => {
    return useQuery<DetailPegawaiResponse>({
        queryKey: ['employee', id],
        queryFn: () => employeeService.getPegawaiDetail(id!),
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
    });
};

export const useCreateEmployee = () => {
    const queryClient = useQueryClient();
    return useMutation<CreatePegawaiResponse, Error, CreatePegawaiPayload>({
        mutationFn: (payload) => employeeService.createPegawai(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['employee'] });
        }
    });
};

export const useUpdateEmployee = () => {
    const queryClient = useQueryClient();
    return useMutation<UpdatePegawaiResponse, Error, { id: number; payload: UpdatePegawaiPayload }>({
        mutationFn: ({ id, payload }) => employeeService.updatePegawai(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['employee'] });
        }
    });
};

export const useDeleteEmployee = () => {
    const queryClient = useQueryClient();
    return useMutation<void, Error, number>({
        mutationFn: (id) => employeeService.deletePegawai(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['employee'] });
        }
    });
};

// Catalogs
// Catalogs - Re-exported from global hooks
export {
    useAgamaList,
    useKotaList,
    useProvinsiList,
    useJenisKepegawaianList,
    useStatusPernikahanList
} from "@/hooks/useKatalog";
