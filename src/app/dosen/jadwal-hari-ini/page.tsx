'use client';

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { AlertCircle, Clock, MapPin, Users, CalendarDays, ArrowLeft, RefreshCw } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { useRouter } from 'next/navigation';
import axiosInstance from '@/services/axiosInstance';

// ==================
// TYPES
// ==================

interface JadwalKuliah {
    idJadwal: number;
    idBlok: number;
    idJeniskuliah: number;
    idsBidangIlmu: string;
    kelas: string;
    kelompokPbls: string;
    kodeJadwal: string;
    topikKuliah: string;
    tanggal: string;
    jamMulai: string;
    jamSelesai: string;
    idDosen: number;
    idDosentamu: number;
    idLokasi: number;
    status: number;
    themeColor: string;
    uniqueCode: string;
    namaMatakuliah: string;
    kodeBlok: string;
    namaLokasi: string;
    namaDosen: string;
    namaDosentamu: string;
    namaDosenklinik: string;
    jenisKuliah: string;
    hari: string;
    startAble: number;
    qrAbsen: string;
}

interface PaginatedResponse {
    data: JadwalKuliah[];
    total: number;
    totalPage: number;
    page: number;
    limit: number;
}

// ==================
// API SERVICE
// ==================

const BASE = '/akademik/dosen/list-jadwal-blok';

const jadwalKuliahService = {
    getJadwal: async (params?: any): Promise<PaginatedResponse> => {
        const { data } = await axiosInstance.get(BASE, { params });
        return data;
    },
};

// ==================
// COMPONENTS
// ==================

export default function JadwalHariIniPage() {
    const router = useRouter();
    const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
    const [selectedJadwal, setSelectedJadwal] = useState<JadwalKuliah | null>(null);

    // Fetch all jadwal data (today's schedule is filtered client-side)
    const { data, isLoading, refetch } = useQuery({
        queryKey: ['jadwal-kuliah'],
        queryFn: async () => {
            const response = await jadwalKuliahService.getJadwal();
            return response;
        },
    });

    const jadwalData = data?.data || [];

    // Get today's schedule
    const today = new Date();
    const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const todayDay = dayNames[today.getDay()];
    const todayDateString = today.toISOString().split('T')[0];
    const todayJadwal = jadwalData.filter((item) => {
        const itemDate = item.tanggal.split('T')[0];
        return itemDate === todayDateString || item.hari.toLowerCase() === todayDay.toLowerCase();
    }).sort((a, b) => {
        // Sort by jam mulai
        return a.jamMulai.localeCompare(b.jamMulai);
    });

    // Format today's date
    const formattedToday = today.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    // Get day badge
    const getDayBadge = (hari: string) => {
        const todayIndex = new Date().getDay();
        const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        const isToday = hari === dayNames[todayIndex];
        return (
            <Badge
                className={
                    isToday
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                }
            >
                {hari}
            </Badge>
        );
    };

    // Handle refresh
    const handleRefresh = () => {
        refetch();
    };

    // Handle view detail
    const handleViewDetail = (jadwal: JadwalKuliah) => {
        setSelectedJadwal(jadwal);
        setIsDetailDialogOpen(true);
    };

    // Handle back to schedules
    const handleBackToSchedules = () => {
        router.push('/dosen/schedules');
    };

    return (
        <div className="space-y-6 p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleBackToSchedules}
                    >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Kembali
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Jadwal Hari Ini</h1>
                        <p className="text-muted-foreground">{formattedToday}</p>
                    </div>
                </div>
                <Button
                    onClick={handleRefresh}
                    disabled={isLoading}
                    variant="outline"
                    size="sm"
                >
                    <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                </Button>
            </div>

            {/* Today's Schedule Card */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <CalendarDays className="h-5 w-5 text-indigo-600" />
                            <CardTitle className="text-lg">Jadwal Mengajar Hari Ini</CardTitle>
                        </div>
                        <Badge variant="secondary">
                            {todayJadwal.length} Jadwal
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="space-y-4">
                            <Skeleton className="h-20 w-full" />
                            <Skeleton className="h-20 w-full" />
                            <Skeleton className="h-20 w-full" />
                        </div>
                    ) : todayJadwal.length > 0 ? (
                        <div className="space-y-4">
                            {todayJadwal.map((jadwal) => (
                                <div
                                    key={jadwal.idJadwal}
                                    className="p-4 rounded-lg border hover:bg-muted/50 cursor-pointer transition-colors"
                                    onClick={() => handleViewDetail(jadwal)}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1 space-y-2">
                                            {/* Time */}
                                            <div className="flex items-center gap-2">
                                                <Clock className="h-4 w-4 text-muted-foreground" />
                                                <span className="font-semibold text-indigo-600">
                                                    {jadwal.jamMulai} - {jadwal.jamSelesai}
                                                </span>
                                            </div>

                                            {/* Course info */}
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2">
                                                    <h3 className="font-semibold text-lg">{jadwal.namaMatakuliah}</h3>
                                                    <Badge variant="outline" className="text-xs">
                                                        {jadwal.kodeJadwal}
                                                    </Badge>
                                                </div>
                                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                                    <div className="flex items-center gap-1">
                                                        <MapPin className="h-4 w-4" />
                                                        <span>{jadwal.namaLokasi || '-'}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Users className="h-4 w-4" />
                                                        <span>
                                                            Kelas {jadwal.kelas}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Status badge */}
                                        <div>
                                            <Badge variant="secondary">
                                                {getDayBadge(jadwal.hari)}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <AlertCircle className="h-16 w-16 mb-4 text-muted-foreground opacity-20" />
                            <h3 className="text-lg font-semibold mb-2">Tidak Ada Jadwal Hari Ini</h3>
                            <p className="text-muted-foreground">
                                Tidak ada jadwal mengajar untuk hari ini. Nikmati hari
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Detail Dialog */}
            <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
                <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                        <DialogTitle>Detail Jadwal</DialogTitle>
                    </DialogHeader>
                    {selectedJadwal && (
                        <div className="space-y-4 py-4">
                            {/* Informasi Mata Kuliah */}
                            <div className="space-y-3">
                                <h3 className="text-sm font-semibold text-muted-foreground">Informasi Mata Kuliah</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2">
                                        <Label>Mata Kuliah</Label>
                                        <p className="text-lg font-semibold">{selectedJadwal.namaMatakuliah}</p>
                                    </div>
                                    <div>
                                        <Label>Kode Jadwal</Label>
                                        <p className="text-sm font-medium">{selectedJadwal.kodeJadwal}</p>
                                    </div>
                                    <div>
                                        <Label>Topik Kuliah</Label>
                                        <p className="text-sm font-medium">{selectedJadwal.topikKuliah}</p>
                                    </div>
                                    <div>
                                        <Label>Kelas</Label>
                                        <p className="text-sm font-medium">{selectedJadwal.kelas}</p>
                                    </div>
                                    <div>
                                        <Label>Jenis Kuliah</Label>
                                        <p className="text-sm font-medium">{selectedJadwal.jenisKuliah}</p>
                                    </div>
                                    <div>
                                        <Label>Dosen</Label>
                                        <p className="text-sm font-medium">{selectedJadwal.namaDosen}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Jadwal */}
                            <div className="space-y-3">
                                <h3 className="text-sm font-semibold text-muted-foreground">Jadwal</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label>Hari</Label>
                                        <p className="text-sm font-medium">{getDayBadge(selectedJadwal.hari)}</p>
                                    </div>
                                    <div>
                                        <Label>Tanggal</Label>
                                        <p className="text-sm font-medium">
                                            {selectedJadwal.tanggal
                                                ? new Date(selectedJadwal.tanggal).toLocaleDateString('id-ID', {
                                                      day: 'numeric',
                                                      month: 'long',
                                                      year: 'numeric',
                                                  })
                                                : '-'}
                                        </p>
                                    </div>
                                    <div>
                                        <Label>Jam Mulai</Label>
                                        <p className="text-sm font-medium">{selectedJadwal.jamMulai}</p>
                                    </div>
                                    <div>
                                        <Label>Jam Selesai</Label>
                                        <p className="text-sm font-medium">{selectedJadwal.jamSelesai}</p>
                                    </div>
                                    <div className="col-span-2">
                                        <Label>Lokasi</Label>
                                        <div className="flex items-center gap-1">
                                            <MapPin className="h-4 w-4 text-muted-foreground" />
                                            <p className="text-sm font-medium">{selectedJadwal.namaLokasi || '-'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Additional Info */}
                            <div className="space-y-3 pt-4 border-t">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <Label>ID Jadwal</Label>
                                        <p className="text-sm font-medium">{selectedJadwal.idJadwal}</p>
                                    </div>
                                    <div>
                                        <Label>ID Blok</Label>
                                        <p className="text-sm font-medium">{selectedJadwal.idBlok}</p>
                                    </div>
                                    <div>
                                        <Label>Kode Blok</Label>
                                        <p className="text-sm font-medium">{selectedJadwal.kodeBlok}</p>
                                    </div>
                                    <div>
                                        <Label>Unique Code</Label>
                                        <p className="text-sm font-medium">{selectedJadwal.uniqueCode}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsDetailDialogOpen(false)}>
                            Tutup
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
