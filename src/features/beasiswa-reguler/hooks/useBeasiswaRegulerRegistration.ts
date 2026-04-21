import { useQuery } from "@tanstack/react-query";
import type { BeasiswaRegulerRegistrationDetail } from "../types";
import { beasiswaRegulerRegistrationService } from "../services/beasiswaRegulerRegistrationService";

export function useBeasiswaRegulerRegistrationDetail(id: string) {
    return useQuery<BeasiswaRegulerRegistrationDetail>({
        queryKey: ["beasiswaRegulerRegistrationDetail", id],
        queryFn: () => beasiswaRegulerRegistrationService.getRegistrationDetail(id),
        enabled: !!id,
        staleTime: 2 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
}

