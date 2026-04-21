import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  CreateDosenPayload,
  CreateDosenResponse,
  DosenDetailResponse,
  DosenListParams,
  DosenListResponse,
  UpdateDosenPayload,
  UpdateDosenResponse,
} from "../types";
import { dosenService } from "../services/dosenService";

export const useDosenList = (params?: DosenListParams) => {
  return useQuery<DosenListResponse>({
    queryKey: ["dosen", params],
    queryFn: () => dosenService.getDosen(params),
    staleTime: 5 * 60 * 1000,
  });
};

export const useDosenDetail = (id: number | null) => {
  return useQuery<DosenDetailResponse>({
    queryKey: ["dosen", id],
    queryFn: () => dosenService.getDosenDetail(id!),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useCreateDosen = () => {
  const queryClient = useQueryClient();

  return useMutation<CreateDosenResponse, Error, CreateDosenPayload>({
    mutationFn: (payload) => dosenService.createDosen(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dosen"] });
    },
  });
};

export const useUpdateDosen = () => {
  const queryClient = useQueryClient();

  return useMutation<
    UpdateDosenResponse,
    Error,
    { id: number; payload: UpdateDosenPayload }
  >({
    mutationFn: ({ id, payload }) => dosenService.updateDosen(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dosen"] });
    },
  });
};

export const useDeleteDosen = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, number>({
    mutationFn: (id) => dosenService.deleteDosen(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dosen"] });
    },
  });
};

