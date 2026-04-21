import { useQuery } from '@tanstack/react-query';
import type { TranskripItem, ListTranskripParams } from '../types';
import { transkripService } from '../services/transkripService';

export const useTranskripList = (params: ListTranskripParams) => {
    return useQuery<TranskripItem[]>({
        queryKey: ['transkrip', params],
        queryFn: async () => {
            const response = await transkripService.getList(params);
            return response.data || [];
        },
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};

export const useTranskripListWithMeta = (params: ListTranskripParams) => {
    return useQuery({
        queryKey: ['transkrip', 'meta', params],
        queryFn: async () => {
            const response = await transkripService.getList(params);
            return response;
        },
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};
