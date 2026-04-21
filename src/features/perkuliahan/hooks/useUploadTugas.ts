import { useMutation, useQueryClient } from "@tanstack/react-query";
import { tugasMahasiswaService } from "../services/tugasMahasiswaService";

export function useUploadTugas(idBloktugas: number) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (file: File) => {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("id_bloktugas", String(idBloktugas));
            return tugasMahasiswaService.uploadLaporan(formData);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tugas-mahasiswa"] });
        },
    });
}
