import { useQuery } from '@tanstack/react-query';
import type { UktItem } from '../types';
import { uktService } from '../services/uktService';

export const useUktDetail = (id: number | null) => {
    return useQuery<UktItem>({
        queryKey: ['ukt', id],
        queryFn: async () => {
            const response = await uktService.getUktDetail(id!);
            // API returns { result: "success", detail: UktItem }
            return response.detail || null;
        },
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};
