import { useQuery, useMutation } from '@tanstack/react-query';
import { BeasiswaDetailResponse, BeasiswaRegulerListParams, BeasiswaRegulerListResponse, CreateBeasiswaRegulerPayload, CreateBeasiswaRegulerResponse } from '../types';
import { beasiswaRegulerService } from '../services/beasiswaRegulerService';

export const useBeasiswaRegulerList = (params: BeasiswaRegulerListParams) => {
    return useQuery<BeasiswaRegulerListResponse>({
        queryKey: ['beasiswaReguler', params],
        queryFn: () => beasiswaRegulerService.getBeasiswaReguler(params),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};

export const useCreateBeasiswaReguler = () => {
    return useMutation<CreateBeasiswaRegulerResponse, Error, CreateBeasiswaRegulerPayload>({
        mutationFn: beasiswaRegulerService.createBeasiswaReguler,
    });
};

export const useBeasiswaDetail = (id: string) => {
    return useQuery<BeasiswaDetailResponse>({
        queryKey: ['beasiswaDetail', id],
        queryFn: () => beasiswaRegulerService.getBeasiswaDetail(id),
        enabled: !!id,
    });
};

