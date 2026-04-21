import { useQuery } from '@tanstack/react-query';
import type { ListSuketResponse, ListSuketParams, SuketItem } from '../types';
import { suketService } from '../services/suketService';

export const useSuketList = (params: ListSuketParams) => {
    return useQuery<SuketItem[]>({
        queryKey: ['suket', params],
        queryFn: async () => {
            const response = await suketService.getSuket(params);
            return response.data || [];
        },
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};
