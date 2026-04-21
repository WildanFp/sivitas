import { useQuery } from "@tanstack/react-query";
import { dosenDashboardService } from "../services/dosenDashboardService";

export function useDosenDashboard() {
    // Count mahasiswa bimbingan
    const mahasiswaBimbingan = useQuery({
        queryKey: ["dosen-dashboard", "mahasiswa-bimbingan"],
        queryFn: () => dosenDashboardService.getMahasiswaBimbingan(),
        staleTime: 5 * 60 * 1000,
    });

    // Count data logbook
    const dataLogbook = useQuery({
        queryKey: ["dosen-dashboard", "data-logbook"],
        queryFn: () => dosenDashboardService.getDataLogbook(),
        staleTime: 5 * 60 * 1000,
    });

    // Count jadwal bimbingan
    const jadwalBimbingan = useQuery({
        queryKey: ["dosen-dashboard", "jadwal-bimbingan"],
        queryFn: () => dosenDashboardService.getJadwalBimbingan(),
        staleTime: 5 * 60 * 1000,
    });

    return {
        mahasiswaBimbingan,
        dataLogbook,
        jadwalBimbingan,
    };
}
