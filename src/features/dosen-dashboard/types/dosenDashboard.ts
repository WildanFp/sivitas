// Dosen Dashboard Types

export interface DosenDashboardStats {
    totalMahasiswaBimbingan?: number;
    totalJadwalHariIni?: number;
    totalTugasBelumDinilai?: number;
    totalJadwalBimbingan?: number;
}

export interface DosenDashboardResponse {
    code?: number;
    success?: boolean;
    data?: DosenDashboardStats;
    message?: string;
}

// Counter endpoints responses
export interface CounterResponse {
    code?: number;
    success?: boolean;
    data?: {
        count?: number;
        total?: number;
    };
    message?: string;
}
