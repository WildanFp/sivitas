import { useQuery } from '@tanstack/react-query';
import type { SuketItem } from '../types';
import { suketService } from '../services/suketService';

export const useSuketDetail = (id: string | null) => {
    return useQuery<SuketItem>({
        queryKey: ['suket', id],
        queryFn: async () => {
            const response = await suketService.getSuketDetail(id!);
            return response.detail || null;
        },
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};
