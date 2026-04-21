import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    AkademikBlokResponse,
    AkademikBlokParams,
    CreateAkademikBlokPayload,
    CreateAkademikBlokResponse,
    AkademikBlokGroupResponse,
    DeleteAkademikBlokResponse,
    UpdateAkademikBlokPayload,
    KomponenEvaluasiListResponse,
    UpdateKomponenEvaluasiPayload,
    AkademikBlok,
    CreateJadwalBlokPayload,
    UpdateJadwalBlokPayload,
    GetBlockListBerkasBlokResponse,
} from '../types';

import { blokService } from '../services/blokService';

export const useBlokList = (params?: AkademikBlokParams) => {
    return useQuery<AkademikBlokResponse>({
        queryKey: ['blok', params],
        queryFn: () => blokService.getBlok(params),
        staleTime: 5 * 60 * 1000,
    });
};

export const useBlokDetail = (id: string | number) => {
    return useQuery({
        queryKey: ['blok', id],
        queryFn: () => blokService.getBlokDetail(id),
        enabled: !!id,
    });
};

export const useBlokGroupList = (params?: AkademikBlokParams) => {
    return useQuery<AkademikBlokGroupResponse>({
        queryKey: ['blok-group', params],
        queryFn: () => blokService.getBlokGroup(params),
        staleTime: 5 * 60 * 1000,
    });
};

export const useCreateBlok = () => {
    const queryClient = useQueryClient();

    return useMutation<CreateAkademikBlokResponse, Error, CreateAkademikBlokPayload>({
        mutationFn: (payload: CreateAkademikBlokPayload) => blokService.createBlok(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blok'] });
            queryClient.invalidateQueries({ queryKey: ['blok-group'] });
        }
    });
};

export const useUpdateBlok = () => {
    const queryClient = useQueryClient();

    return useMutation<AkademikBlok, Error, { id: string | number; payload: UpdateAkademikBlokPayload }>({
        mutationFn: (data) => blokService.updateBlok(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blok'] });
            queryClient.invalidateQueries({ queryKey: ['blok-group'] });
        }
    });
};

export const useDeleteBlok = () => {
    const queryClient = useQueryClient();

    return useMutation<DeleteAkademikBlokResponse, Error, string | number>({
        mutationFn: (idBlok: string | number) => blokService.deleteBlok(idBlok),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blok'] });
            queryClient.invalidateQueries({ queryKey: ['blok-group'] });
        }
    });
};

// Komponen Evaluasi Hooks
export const useKomponenEvaluasiList = (idBlok?: string | number) => {
    return useQuery<KomponenEvaluasiListResponse>({
        queryKey: ['komponen-evaluasi', idBlok],
        queryFn: () => blokService.getKomponenEvaluasi(idBlok!),
        enabled: !!idBlok,
    });
};

export const useUpdateKomponenEvaluasi = () => {
    const queryClient = useQueryClient();

    return useMutation<any, Error, { id: string | number; payload: UpdateKomponenEvaluasiPayload; idBlok: string | number }>({
        mutationFn: ({ id, payload }) => blokService.updateKomponenEvaluasi({ id, payload }),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['komponen-evaluasi', variables.idBlok] });
        }
    });
};



// Jadwal Blok Hooks
export const useJadwalList = (idBlok: number | string) => {
    return useQuery({
        queryKey: ['jadwal-blok', idBlok],
        queryFn: () => blokService.getJadwal({ idBlok }),
        enabled: !!idBlok,
    });
};

export const useJadwalDetail = (id: number | string) => {
    return useQuery({
        queryKey: ['jadwal-blok-detail', id],
        queryFn: () => blokService.getJadwalDetail(id),
        enabled: !!id,
    });
};

export const useManualOpen = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: number | string) => blokService.manualOpen(id),
        onSuccess: (_, id) => {
            queryClient.invalidateQueries({ queryKey: ['jadwal-blok-detail', id] });
            queryClient.invalidateQueries({ queryKey: ['jadwal-blok'] });
        }
    });
};

export const useManualClose = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: number | string) => blokService.manualClose(id),
        onSuccess: (_, id) => {
            queryClient.invalidateQueries({ queryKey: ['jadwal-blok-detail', id] });
            queryClient.invalidateQueries({ queryKey: ['jadwal-blok'] });
        }
    });
};

export const useUpdatePresensiStatus = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: { idPresensi: number; statusKehadiran: number; idJadwal: number | string }) =>
            blokService.updatePresensiStatus({ idPresensi: payload.idPresensi, statusKehadiran: payload.statusKehadiran }),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['kehadiran-list', variables.idJadwal] });
        }
    });
};

export const useKehadiranList = (idJadwal: number | string, type: string) => {
    return useQuery({
        queryKey: ['kehadiran-list', idJadwal, type],
        queryFn: () => blokService.getKehadiranList(idJadwal, type),
        enabled: !!idJadwal && !!type,
    });
};

export const useMateriList = (idJadwal: number | string) => {
    return useQuery({
        queryKey: ['materi-list', idJadwal],
        queryFn: () => blokService.getMateriList(idJadwal),
        enabled: !!idJadwal,
    });
};

export const useAddMateri = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ formData }: { formData: FormData; idJadwal: number | string }) =>
            blokService.addMateri(formData),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['materi-list', variables.idJadwal] });
        }
    });
};

export const useDeleteMateri = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, idJadwal }: { id: number | string; idJadwal: number | string }) =>
            blokService.deleteMateri(id),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['materi-list', variables.idJadwal] });
        }
    });
};

export const useCreateJadwal = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (payload: CreateJadwalBlokPayload) => blokService.createJadwal(payload),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['jadwal-blok', variables.idBlok] });
        }
    });
};

export const useUpdateJadwal = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, payload }: { id: number | string; payload: UpdateJadwalBlokPayload }) =>
            blokService.updateJadwal({ id, payload }),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['jadwal-blok', variables.payload.idBlok] });
            queryClient.invalidateQueries({ queryKey: ['jadwal-blok-detail', variables.id] });
        }
    });
};

export const useDeleteJadwal = (idBlok: number | string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: number | string) => blokService.deleteJadwal(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['jadwal-blok', idBlok] });
        }
    });
};

export const usePblGroupSummary = (idBlok: number | string) => {
    return useQuery({
        queryKey: ['pbl-group-summary', idBlok],
        queryFn: () => blokService.getPblGroupSummary(idBlok),
        enabled: !!idBlok,
    });
};

export const useBlockFiles = (idBlok: number | string) => {
    return useQuery<GetBlockListBerkasBlokResponse>({
        queryKey: ['block-files', idBlok],
        queryFn: () => blokService.getBlockFiles(idBlok),
        enabled: !!idBlok,
    });
};


