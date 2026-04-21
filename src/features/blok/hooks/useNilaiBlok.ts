import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { nilaiBlokService } from "../services/nilaiBlokService";
import { toast } from "sonner";

export const useNilaiBlokList = (params: { idBlok: number; page?: number; limit?: number; keyword?: string }) => {
    return useQuery({
        queryKey: ["nilai-blok-list", params],
        queryFn: () => nilaiBlokService.getNilaiBlok(params),
        placeholderData: (previousData) => previousData,
    });
};

export const useGenerateNilaiBlok = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (idBlok: number) => nilaiBlokService.generateNilaiBlok(idBlok),
        onSuccess: (data) => {
            toast.success(data.message || "Nilai berhasil dihitung ulang");
            queryClient.invalidateQueries({ queryKey: ["nilai-blok-list"] });
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || "Gagal menghitung ulang nilai");
        }
    });
};
