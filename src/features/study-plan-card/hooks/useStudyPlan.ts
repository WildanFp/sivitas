import { useQuery } from "@tanstack/react-query";
import { studyPlanService } from "../services/studyPlanService";
import { ListKrsParams, ListKrsResponse } from "../types";

export const useKrsList = (params?: ListKrsParams) => {
    return useQuery<ListKrsResponse>({
        queryKey: ["krs", "list", params],
        queryFn: () => studyPlanService.getKrsList(params),
        staleTime: 5 * 60 * 1000,
    });
};

export const useKrsListPaginated = (params?: ListKrsParams) => {
    const page = params?.page ?? 1;
    const limit = params?.limit ?? 10;
    const offset = params?.offset ?? 0;

    return useQuery<ListKrsResponse>({
        queryKey: ["krs", "list", "paginated", { ...params, page, limit, offset }],
        queryFn: () =>
            studyPlanService.getKrsList({
                ...params,
                page,
                limit,
                offset,
            }),
        staleTime: 5 * 60 * 1000,
    });
};

export const useKrsSemesters = () => {
    return useQuery<{ result: string; data: number[] }>({
        queryKey: ["krs", "semesters"],
        queryFn: () => studyPlanService.getSemesters(),
        staleTime: 5 * 60 * 1000,
    });
};
