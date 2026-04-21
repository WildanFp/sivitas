import { useQuery } from '@tanstack/react-query';
import type { ListUktResponse, ListUktParams, UktItem } from '../types';
import { uktService } from '../services/uktService';

export const useUktList = (params: ListUktParams) => {
    return useQuery<UktItem[]>({
        queryKey: ['ukt', params],
        queryFn: async () => {
            const response = await uktService.getUkt(params);
            return response.data || [];
        },
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};
