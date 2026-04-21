import { useQuery } from "@tanstack/react-query";
import { ujianBlokService } from "@/features/blok/services/ujianBlokService";
import { UjianBlokParams } from "@/features/blok/types/ujian";

export const useUjianBlokList = (params: UjianBlokParams) => {
    return useQuery({
        queryKey: ["ujian-blok", params],
        queryFn: () => ujianBlokService.getListUjian(params),
        enabled: !!params.idBlok,
    });
};

export const useUjianBlokDetail = (id: number | string) => {
    return useQuery({
        queryKey: ["ujian-blok-detail", id],
        queryFn: () => ujianBlokService.getDetailUjian(id),
        enabled: !!id,
    });
};
