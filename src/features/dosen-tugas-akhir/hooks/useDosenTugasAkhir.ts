import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { dosenTugasAkhirService } from '../services/dosenTugasAkhirService';
import type {
    Seminar,
    SeminarFilterParams,
    FormNilai,
    Form9AInput,
    Form9BInput,
    Form11Input,
    Form17BInput,
    Form18Input,
    Form19Input,
    Evaluasi,
    EvaluasiInput,
    KartuKonsultasi,
    KartuKonsultasiInput,
    KartuKonsultasiUpdate,
    Bimbingan,
    BimbinganInput,
    ThesisTitle,
} from '../types/dosenTugasAkhir';

// ==================
// SEMINAR QUERIES
// ==================

export function useSeminarsScheduled() {
    return useQuery({
        queryKey: ['seminars', 'scheduled'],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getSeminarsScheduled();
            return response.data || [];
        },
        staleTime: 5 * 60 * 1000,
    });
}

export function useSeminars(params?: SeminarFilterParams) {
    return useQuery({
        queryKey: ['seminars', params],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getSeminars(params);
            return response.data || [];
        },
        staleTime: 2 * 60 * 1000,
    });
}

export function useSeminarById(idSeminar: number) {
    return useQuery({
        queryKey: ['seminars', idSeminar],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getSeminarById(idSeminar);
            return response.data;
        },
        enabled: !!idSeminar,
        staleTime: 5 * 60 * 1000,
    });
}

// ==================
// FORM NILAI QUERIES & MUTATIONS
// ==================

export function useForm9a(idSeminar: number) {
    return useQuery({
        queryKey: ['forms', '9a', idSeminar],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getForm9aBySeminar(idSeminar);
            return response.data || [];
        },
        enabled: !!idSeminar,
        staleTime: 5 * 60 * 1000,
    });
}

export function useForm9aMutation() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: Form9AInput) => dosenTugasAkhirService.submitForm9a(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['forms', '9a'] });
            qc.invalidateQueries({ queryKey: ['seminars'] });
        },
    });
}

export function useForm9b(idSeminar: number) {
    return useQuery({
        queryKey: ['forms', '9b', idSeminar],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getForm9bBySeminar(idSeminar);
            return response.data || [];
        },
        enabled: !!idSeminar,
        staleTime: 5 * 60 * 1000,
    });
}

export function useForm9bMutation() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: Form9BInput) => dosenTugasAkhirService.submitForm9b(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['forms', '9b'] });
            qc.invalidateQueries({ queryKey: ['seminars'] });
        },
    });
}

export function useForm11(idSeminar: number) {
    return useQuery({
        queryKey: ['forms', '11', idSeminar],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getForm11BySeminar(idSeminar);
            return response.data || [];
        },
        enabled: !!idSeminar,
        staleTime: 5 * 60 * 1000,
    });
}

export function useForm11Mutation() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: Form11Input) => dosenTugasAkhirService.submitForm11(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['forms', '11'] });
            qc.invalidateQueries({ queryKey: ['seminars'] });
        },
    });
}

export function useForm17b(idSeminar: number) {
    return useQuery({
        queryKey: ['forms', '17b', idSeminar],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getForm17bBySeminar(idSeminar);
            return response.data || [];
        },
        enabled: !!idSeminar,
        staleTime: 5 * 60 * 1000,
    });
}

export function useForm17bMutation() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: Form17BInput) => dosenTugasAkhirService.submitForm17b(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['forms', '17b'] });
            qc.invalidateQueries({ queryKey: ['seminars'] });
        },
    });
}

export function useForm18(idSeminar: number) {
    return useQuery({
        queryKey: ['forms', '18', idSeminar],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getForm18BySeminar(idSeminar);
            return response.data || [];
        },
        enabled: !!idSeminar,
        staleTime: 5 * 60 * 1000,
    });
}

export function useForm18Mutation() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: Form18Input) => dosenTugasAkhirService.submitForm18(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['forms', '18'] });
            qc.invalidateQueries({ queryKey: ['seminars'] });
        },
    });
}

export function useForm19(idSeminar: number) {
    return useQuery({
        queryKey: ['forms', '19', idSeminar],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getForm19BySeminar(idSeminar);
            return response.data || [];
        },
        enabled: !!idSeminar,
        staleTime: 5 * 60 * 1000,
    });
}

export function useForm19Mutation() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: Form19Input) => dosenTugasAkhirService.submitForm19(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['forms', '19'] });
            qc.invalidateQueries({ queryKey: ['seminars'] });
        },
    });
}

// ==================
// EVALUASI QUERIES & MUTATIONS
// ==================

export function useEvaluationsBySeminar(idSeminar: number) {
    return useQuery({
        queryKey: ['evaluations', idSeminar],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getEvaluationsBySeminar(idSeminar);
            return response.data || [];
        },
        enabled: !!idSeminar,
        staleTime: 5 * 60 * 1000,
    });
}

export function useCreateEvaluation() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: EvaluasiInput) => dosenTugasAkhirService.createEvaluation(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['evaluations'] });
            qc.invalidateQueries({ queryKey: ['seminars'] });
        },
    });
}

export function useDeleteEvaluation() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (idEvaluasi: number) => dosenTugasAkhirService.deleteEvaluation(idEvaluasi),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['evaluations'] });
            qc.invalidateQueries({ queryKey: ['seminars'] });
        },
    });
}

// ==================
// KARTU KONSULTASI QUERIES & MUTATIONS
// ==================

export function useKartuKonsultasi(idJudul?: number) {
    return useQuery({
        queryKey: ['kartu-konsultasi', idJudul],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getKartuKonsultasi(idJudul);
            return response.data || [];
        },
        staleTime: 5 * 60 * 1000,
    });
}

export function useKartuKonsultasiById(idKartuKonsultasi: number) {
    return useQuery({
        queryKey: ['kartu-konsultasi', idKartuKonsultasi],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getKartuKonsultasiById(idKartuKonsultasi);
            return response.data;
        },
        enabled: !!idKartuKonsultasi,
        staleTime: 5 * 60 * 1000,
    });
}

export function useCreateKartuKonsultasi() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: KartuKonsultasiInput) => dosenTugasAkhirService.createKartuKonsultasi(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['kartu-konsultasi'] });
        },
    });
}

export function useUpdateKartuKonsultasi() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data }: { id: number; data: KartuKonsultasiUpdate }) =>
            dosenTugasAkhirService.updateKartuKonsultasi(id, data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['kartu-konsultasi'] });
        },
    });
}

// ==================
// BIMBINGAN QUERIES & MUTATIONS
// ==================

export function useBimbinganSempro(idSeminar: number) {
    return useQuery({
        queryKey: ['bimbingan', 'sempro', idSeminar],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getGuidanceSemproBySeminar(idSeminar);
            return response.data;
        },
        enabled: !!idSeminar,
        staleTime: 5 * 60 * 1000,
    });
}

export function useSubmitBimbinganSempro() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: BimbinganInput) => dosenTugasAkhirService.submitGuidanceSempro(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['bimbingan', 'sempro'] });
            qc.invalidateQueries({ queryKey: ['seminars'] });
        },
    });
}

export function useUpdateBimbinganSempro() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: BimbinganInput) => dosenTugasAkhirService.updateGuidanceSempro(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['bimbingan', 'sempro'] });
            qc.invalidateQueries({ queryKey: ['seminars'] });
        },
    });
}

export function useBimbinganSemhas(idSeminar: number) {
    return useQuery({
        queryKey: ['bimbingan', 'semhas', idSeminar],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getGuidanceSemhasBySeminar(idSeminar);
            return response.data;
        },
        enabled: !!idSeminar,
        staleTime: 5 * 60 * 1000,
    });
}

export function useSubmitBimbinganSemhas() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: BimbinganInput) => dosenTugasAkhirService.submitGuidanceSemhas(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['bimbingan', 'semhas'] });
            qc.invalidateQueries({ queryKey: ['seminars'] });
        },
    });
}

export function useUpdateBimbinganSemhas() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: BimbinganInput) => dosenTugasAkhirService.updateGuidanceSemhas(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['bimbingan', 'semhas'] });
            qc.invalidateQueries({ queryKey: ['seminars'] });
        },
    });
}

// ==================
// JUDUL SKRIPSI QUERIES
// ==================

export function useJudulSaya() {
    return useQuery({
        queryKey: ['judul-saya'],
        queryFn: async () => {
            const response = await dosenTugasAkhirService.getJudulSaya();
            return response.data || [];
        },
        staleTime: 10 * 60 * 1000,
    });
}
