import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { praktikumBlokService } from "@/features/blok/services/praktikumBlokService";
import {
    PrePostAssignmentPayload,
    PraktikumScoreUpdatePayload,
    PraktikumLaporanUpdatePayload,
    PraktikumNilaiAkhirPayload
} from "@/features/blok/types/praktikum";

export const usePraktikumBlokList = (params: { idBlok?: number; limit?: number; page?: number; offset?: number; keyword?: string }) => {
    return useQuery({
        queryKey: ["praktikum-blok", params],
        queryFn: () => praktikumBlokService.getPraktikumBlok(params),
        enabled: !!params.idBlok,
    });
};

export const usePraktikumNilaiList = (idBlok: number) => {
    return useQuery({
        queryKey: ["praktikum-nilai-blok", idBlok],
        queryFn: () => praktikumBlokService.getNilaiPraktikum(idBlok),
        enabled: !!idBlok,
    });
};

export const useAssignPrePost = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: PrePostAssignmentPayload) => praktikumBlokService.assignPrePost(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["praktikum-blok"] });
        },
    });
};

export const useUpdatePrepostScore = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ idPretestResult, payload }: { idPretestResult: number; payload: PraktikumScoreUpdatePayload }) =>
            praktikumBlokService.updatePrepostScore(idPretestResult, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["praktikum-blok"] });
            queryClient.invalidateQueries({ queryKey: ["praktikum-nilai-blok"] });
        },
    });
};

export const useUpdateLaporanUjian = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ idJadwal, payload }: { idJadwal: number; payload: PraktikumLaporanUpdatePayload }) =>
            praktikumBlokService.updateLaporanUjian(idJadwal, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["praktikum-blok"] });
            queryClient.invalidateQueries({ queryKey: ["praktikum-nilai-blok"] });
        },
    });
};

export const useUpdateNilaiAkhir = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ idPraktikumNilai, payload }: { idPraktikumNilai: number; payload: PraktikumNilaiAkhirPayload }) =>
            praktikumBlokService.updateNilaiAkhir(idPraktikumNilai, payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["praktikum-nilai-blok"] });
        },
    });
};
