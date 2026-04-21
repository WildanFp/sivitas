import { useQuery } from '@tanstack/react-query';
import type { TranskripItem } from '../types';
import { transkripService } from '../services/transkripService';

export const useTranskripDetail = (id: number | null) => {
    return useQuery<TranskripItem>({
        queryKey: ['transkrip', id],
        queryFn: async () => {
            const response = await transkripService.getDetail(id!);
            // API returns { result: "success", detail: TranskripItem }
            return response.detail || null;
        },
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};
