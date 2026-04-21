import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { praktekLapanganBlokService } from "@/features/blok/services/praktekLapanganBlokService";
import {
    ListPraktekLapanganParams,
    CreatePraktekLapanganPayload,
    UpdatePraktekLapanganPayload,
    UpdatePresentasiPlPayload,
    UpdateNilaiPlPayload
} from "@/features/blok/types/praktekLapangan";

export const usePraktekLapanganList = (params: ListPraktekLapanganParams) => {
    return useQuery({
        queryKey: ["praktek-lapangan-blok", params],
        queryFn: () => praktekLapanganBlokService.getList(params),
        enabled: !!params.idBlok,
    });
};

export const useCreatePraktekLapangan = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: CreatePraktekLapanganPayload) => praktekLapanganBlokService.create(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["praktek-lapangan-blok"] });
        },
    });
};

export const useUpdatePraktekLapangan = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: UpdatePraktekLapanganPayload }) =>
            praktekLapanganBlokService.update(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["praktek-lapangan-blok"] });
        },
    });
};

export const useDeletePraktekLapangan = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => praktekLapanganBlokService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["praktek-lapangan-blok"] });
        },
    });
};

export const useUpdatePresentasiBlokPl = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: UpdatePresentasiPlPayload }) =>
            praktekLapanganBlokService.updatePresentasiBlok(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["praktek-lapangan-blok"] });
        },
    });
};

export const useUpdatePresentasiIndividuPl = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: UpdatePresentasiPlPayload }) =>
            praktekLapanganBlokService.updatePresentasiIndividu(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["praktek-lapangan-blok"] });
        },
    });
};

export const useUpdateNilaiPl = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: UpdateNilaiPlPayload }) =>
            praktekLapanganBlokService.updateNilai(id, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["praktek-lapangan-blok"] });
        },
    });
};
