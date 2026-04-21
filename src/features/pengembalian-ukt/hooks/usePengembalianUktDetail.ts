import { useQuery } from '@tanstack/react-query';
import type { PengembalianUktDetailResponse, PengembalianUktItem } from '../types';
import { pengembalianUktService } from '../services/pengembalianUktService';

export const usePengembalianUktDetail = (id: number) => {
    return useQuery<PengembalianUktDetailResponse, Error, PengembalianUktItem>({
        queryKey: ['pengembalian-ukt-detail', id],
        queryFn: async () => {
            const response = await pengembalianUktService.getPengembalianUktDetail(id);
            return response;
        },
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
        select: (data) => data.data,
    });
};
