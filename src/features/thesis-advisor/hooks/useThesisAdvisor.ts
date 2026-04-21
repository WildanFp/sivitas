import { useMutation, useQueryClient } from "@tanstack/react-query";
import { thesisAdvisorService } from "../services/thesisAdvisorService";
import { AssignPAData, DeletePAData } from "../types";
import { toast } from "sonner";

export const useAssignPA = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: AssignPAData) => thesisAdvisorService.assignPA(payload),
        onSuccess: (data) => {
            toast.success(data.detail || "Berhasil memindahkan dosen PA");
            queryClient.invalidateQueries({ queryKey: ["global", "mahasiswa"] });
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || "Gagal memindahkan dosen PA");
        },
    });
};

export const useDeletePA = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: DeletePAData) => thesisAdvisorService.deletePA(payload),
        onSuccess: (data) => {
            toast.success(data.detail || "Berhasil menghapus dosen PA");
            queryClient.invalidateQueries({ queryKey: ["global", "mahasiswa"] });
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.detail || "Gagal menghapus dosen PA");
        },
    });
};
