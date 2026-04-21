'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, AlertCircle, CalendarDays, Eye, Clock, MapPin, Users } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import axiosInstance from '@/services/axiosInstance';
import { useRouter } from 'next/navigation';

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

interface ColumnConfig {
    key: string;
    header: string;
    cell?: (item: JadwalKuliah) => React.ReactNode;
}

export default function SchedulesPage() {
    const router = useRouter();
    const [view, setView] = useState<'list' | 'today'>('list');
    const [filters, setFilters] = useState({
        search: '',
        hari: 'all',
    });
    const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
    const [selectedJadwal, setSelectedJadwal] = useState<JadwalKuliah | null>(null);

    // Fetch jadwal data
    const { data, isLoading, refetch } = useQuery({
        queryKey: ['jadwal-kuliah', filters],
        queryFn: async () => {
            const params: any = {};
            if (filters.search) params.keyword = filters.search;
            if (filters.hari !== 'all') params.hari = filters.hari;
            const response = await jadwalKuliahService.getJadwal(params);
            return response;
        },
    });

    const jadwalData = data?.data || [];

    // Filter data
    const filteredJadwal = jadwalData.filter((item) => {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
            (item.namaMatakuliah || '').toLowerCase().includes(searchLower) ||
            (item.kodeJadwal || '').toLowerCase().includes(searchLower) ||
            (item.namaLokasi || '').toLowerCase().includes(searchLower) ||
            (item.kelas || '').toLowerCase().includes(searchLower) ||
            (item.topikKuliah || '').toLowerCase().includes(searchLower);
        const matchesHari = filters.hari === 'all' || item.hari.toLowerCase() === filters.hari.toLowerCase();
        return matchesSearch && matchesHari;
    });

    // Get today's schedule
    const today = new Date();
    const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const todayDay = dayNames[today.getDay()];
    const todayDateString = today.toISOString().split('T')[0];
    const todayJadwal = jadwalData.filter((item) => {
        const itemDate = item.tanggal.split('T')[0];
        return itemDate === todayDateString || item.hari.toLowerCase() === todayDay.toLowerCase();
    });

    // Get display data based on view
    const displayJadwal = view === 'today' ? todayJadwal : filteredJadwal;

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

    // Handle view detail
    const handleViewDetail = (jadwal: JadwalKuliah) => {
        setSelectedJadwal(jadwal);
        setIsDetailDialogOpen(true);
    };

    // Switch to today view
    const handleTodayView = () => {
        setView('today');
    };

    // Switch to list view
    const handleListView = () => {
        setView('list');
    };

    const columns: ColumnConfig[] = [
        {
            key: 'hari',
            header: 'Hari',
            cell: (item) => getDayBadge(item.hari),
        },
        {
            key: 'tanggal',
            header: 'Tanggal',
            cell: (item) =>
                item.tanggal
                    ? new Date(item.tanggal).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                      })
                    : '-',
        },
        {
            key: 'jamMulai',
            header: 'Waktu',
            cell: (item) => (
                <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>
                        {item.jamMulai} - {item.jamSelesai}
                    </span>
                </div>
            ),
        },
        { key: 'namaMatakuliah', header: 'Mata Kuliah' },
        {
            key: 'kodeJadwal',
            header: 'Kode',
            cell: (item) => (
                <Badge variant="outline">{item.kodeJadwal}</Badge>
            ),
        },
        {
            key: 'namaLokasi',
            header: 'Lokasi',
            cell: (item) => (
                <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{item.namaLokasi || '-'}</span>
                </div>
            ),
        },
        { key: 'kelas', header: 'Kelas' },
    ];

    return (
        <div className="space-y-6 p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Jadwal Mengajar</h1>
                    <p className="text-muted-foreground">Kelola dan lihat jadwal mengajar dosen</p>
                </div>
                <div className="flex gap-2">
                    <Button
                        variant={view === 'today' ? 'default' : 'outline'}
                        onClick={handleTodayView}
                        className={`${
                            view === 'today'
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'text-slate-700'
                        }`}
                    >
                        <CalendarDays className="h-4 w-4 mr-2" />
                        Jadwal Hari Ini
                    </Button>
                    <Button
                        variant={view === 'list' ? 'default' : 'outline'}
                        onClick={handleListView}
                        className={`${
                            view === 'list'
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'text-slate-700'
                        }`}
                    >
                        <Users className="h-4 w-4 mr-2" />
                        Semua Jadwal
                    </Button>
                </div>
            </div>

            {/* Filter Card */}
            <Card>
                <CardContent className="pt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Cari (MK, Kode, Lokasi, Kelas)</Label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Cari jadwal..."
                                    className="pl-10"
                                    value={filters.search}
                                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Hari</Label>
                            <Select
                                value={filters.hari}
                                onValueChange={(value) => setFilters({ ...filters, hari: value })}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Semua Hari" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Semua Hari</SelectItem>
                                    <SelectItem value="Minggu">Minggu</SelectItem>
                                    <SelectItem value="Senin">Senin</SelectItem>
                                    <SelectItem value="Selasa">Selasa</SelectItem>
                                    <SelectItem value="Rabu">Rabu</SelectItem>
                                    <SelectItem value="Kamis">Kamis</SelectItem>
                                    <SelectItem value="Jumat">Jumat</SelectItem>
                                    <SelectItem value="Sabtu">Sabtu</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    {(filters.search || filters.hari !== 'all') && (
                        <div className="mt-4 flex justify-end">
                            <Button
                                variant="outline"
                                onClick={() => setFilters({ search: '', hari: 'all' })}
                            >
                                <AlertCircle className="h-4 w-4 mr-2" />
                                Reset Filter
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Data Table Card */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">
                        Daftar Jadwal Mengajar ({displayJadwal.length || 0})
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="space-y-3">
                            <Skeleton className="h-12 w-full" />
                            <Skeleton className="h-12 w-full" />
                            <Skeleton className="h-12 w-full" />
                        </div>
                    ) : (
                        <div className="rounded-md border overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        {columns.map((col) => (
                                            <TableHead key={col.key} className="whitespace-nowrap">
                                                {col.header}
                                            </TableHead>
                                        ))}
                                        <TableHead className="text-right whitespace-nowrap">Tindakan</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {displayJadwal.length > 0 ? (
                                        displayJadwal.map((jadwal) => (
                                            <TableRow key={jadwal.idJadwal} className="hover:bg-muted/50 cursor-pointer" onClick={() => handleViewDetail(jadwal)}>
                                                {columns.map((col) => (
                                                    <TableCell key={col.key} className="whitespace-nowrap">
                                                        {col.cell ? col.cell(jadwal) : (jadwal[col.key as keyof JadwalKuliah] || '-')}
                                                    </TableCell>
                                                ))}
                                                <TableCell className="text-right">
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        className="h-8 w-8 p-0 hover:bg-blue-50 hover:text-blue-600"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleViewDetail(jadwal);
                                                        }}
                                                    >
                                                        <Eye className="h-4 w-4" />
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={columns.length + 1} className="h-24 text-center">
                                                <div className="flex flex-col items-center justify-center text-muted-foreground">
                                                    <AlertCircle className="h-8 w-8 mb-2 opacity-20" />
                                                    <p>Tidak ada jadwal yang ditemukan</p>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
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
