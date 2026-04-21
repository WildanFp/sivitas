import { useQuery } from '@tanstack/react-query';
import type { ListPengembalianUktParams, ListPengembalianUktResponse, PengembalianUktItem } from '../types';
import { pengembalianUktService } from '../services/pengembalianUktService';

export const usePengembalianUktList = (params: ListPengembalianUktParams) => {
    return useQuery<ListPengembalianUktResponse, Error, PengembalianUktItem[]>({
        queryKey: ['pengembalian-ukt', params],
        queryFn: async () => {
            const response = await pengembalianUktService.getPengembalianUkt(params);
            return response;
        },
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        select: (data) => data.data,
    });
};
