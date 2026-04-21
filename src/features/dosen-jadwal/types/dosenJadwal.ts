// Dosen Jadwal Types

export interface DosenJadwalParams {
    limit?: number;
    offset?: number;
    keyword?: string;
    tanggal?: string; // YYYY-MM-DD format
    status?: 1 | 2 | 3; // 1=belum mulai, 2=sedang berlangsung, 3=selesai
}

export interface DosenJadwalItem {
    kodeJadwal: number;
    kodeBlok: string;
    topikKuliah: string;
    jenisKuliah: string;
    tanggal: string;
    jamMulai: string;
    jamSelesai: string;
    kodeKelas: string;
    kelompokpbls: string;
    namaLokasi: string;
    status: number; // 1=belum mulai, 2=sedang berlangsung, 3=selesai
    startAble: number; // 1=can start, 0=cannot start
    uniqueCode?: string;
    qrImage?: string;
}

export interface DosenJadwalResponse {
    code?: number;
    success?: boolean;
    data: DosenJadwalItem[];
    total_data?: number;
}

// Calendar event types
export interface DosenCalendarEvent {
    id: string;
    title: string;
    start: string;
    end: string;
    allDay?: boolean;
    extendedProps?: {
        kodeJadwal?: number;
        kodeBlok?: string;
        jenisKuliah?: string;
        lokasi?: string;
    };
}

export interface DosenCalendarEventsResponse {
    code?: number;
    success?: boolean;
    data: DosenCalendarEvent[];
}

export interface DosenWeekJadwalParams {
    tanggal_awal?: string;
    tanggal_akhir?: string;
}
