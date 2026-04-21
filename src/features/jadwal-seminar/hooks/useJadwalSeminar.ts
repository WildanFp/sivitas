import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { jadwalSeminarService } from "../services/jadwalSeminarService";
import type { JadwalSeminar, UpdateSeminarStatusBody } from "../types";

/**
 * Fetch seminar detail when modal opens
 * Only runs when seminarId is provided (enabled: !!id pattern)
 */
export function useSeminarDetail(idSeminar: number) {
  return useQuery({
    queryKey: ["jadwal-seminar", "detail", idSeminar],
    queryFn: () => jadwalSeminarService.getSeminarDetail(idSeminar),
    enabled: !!idSeminar, // Only fetch when id is provided
    staleTime: 5 * 60 * 1000, // 5 minutes cache
  });
}

/**
 * Update seminar status mutation with query invalidation
 */
export function useUpdateSeminarStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: UpdateSeminarStatusBody) =>
      jadwalSeminarService.updateSeminarStatus(body),
    onSuccess: () => {
      // Invalidate seminar queries to refresh the list
      qc.invalidateQueries({ queryKey: ["seminars"] });
      qc.invalidateQueries({ queryKey: ["jadwal-seminar"] });
      qc.invalidateQueries({ queryKey: ["jadwal-seminar", "detail"] });
    },
  });
}
