import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { biodataService } from "../services/biodataService";
import type { UpdateBiodataBody } from "../types";

const KEY = "tugas-akhir-biodata";

export const useBiodata = () => {
    return useQuery({
        queryKey: [KEY],
        queryFn: () => biodataService.getBiodata(),
        staleTime: 2 * 60 * 1000,
    });
};

export const useUpdateBiodata = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (body: UpdateBiodataBody) => biodataService.updateBiodata(body),
        onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
    });
};
