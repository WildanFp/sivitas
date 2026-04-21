import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { tugasBlokService } from "@/features/blok/services/tugasBlokService";
import { CreateTugasBlokPayload, UpdateTugasBlokPayload } from "@/features/blok/types/tugas";

export const useTugasBlokList = (params: { idBlok?: number; idJadwal?: number; limit?: number; page?: number; offset?: number; keyword?: string }) => {
    return useQuery({
        queryKey: ["tugas-blok", params],
        queryFn: () => tugasBlokService.getTugasBlok(params),
        enabled: !!params.idBlok || !!params.idJadwal,
    });
};

export const useTugasBlokDetail = (id: number) => {
    return useQuery({
        queryKey: ["tugas-blok-detail", id],
        queryFn: () => tugasBlokService.getDetailTugas(id),
        enabled: !!id,
    });
};

export const useCreateTugasBlok = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: CreateTugasBlokPayload) => tugasBlokService.createTugasBlok(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tugas-blok"] });
        },
    });
};

export const useUpdateTugasBlok = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: Omit<UpdateTugasBlokPayload, 'id'> }) =>
            tugasBlokService.updateTugasBlok({ id, payload }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tugas-blok"] });
            queryClient.invalidateQueries({ queryKey: ["tugas-blok-detail"] });
        },
    });
};

export const useDeleteTugasBlok = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => tugasBlokService.deleteTugasBlok(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tugas-blok"] });
        },
    });
};
