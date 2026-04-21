"use client";

import * as React from "react";
import { useState } from "react";
import { User, Search, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useDosenBimbingan, useCountJadwalBimbingan, useCountMahasiswaBimbingan } from "../hooks/useDosenPa";
import type { BimbinganRelation } from "../types/dosenPa";

export function StudentGuidanceList() {
    const [page, setPage] = useState(0);
    const [limit, setLimit] = useState(10);
    const [keyword, setKeyword] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("all");

    const { data: studentData, isLoading, error, refetch } = useDosenBimbingan();
    const jadwalCount = useCountJadwalBimbingan();
    const mahasiswaCount = useCountMahasiswaBimbingan();

    const data = studentData?.data || [];
    const totalPages = data.length ? Math.ceil(data.length / limit) : 0;

    const handlePrevPage = () => {
        if (page > 0) setPage(page - 1);
    };

    const handleNextPage = () => {
        if (page < totalPages - 1) setPage(page + 1);
    };

    const getStatusBadge = (status?: number) => {
        switch (status) {
            case 1:
                return <Badge className="bg-blue-50 text-blue-600 border-none">Aktif</Badge>;
            case 2:
                return <Badge className="bg-slate-50 text-slate-600 border-none">Non-Aktif</Badge>;
            case 3:
                return <Badge className="bg-green-50 text-green-600 border-none">Lulus</Badge>;
            default:
                return <Badge variant="outline">-</Badge>;
        }
    };

    const filteredStudents = React.useMemo(() => {
        if (!studentData?.data) return [];

        let filtered = [...studentData.data];

        if (keyword) {
            const lowerKeyword = keyword.toLowerCase();
            filtered = filtered.filter((student) => {
                const name = student.nama_mahasiswa?.toLowerCase() || "";
                const nim = student.nim?.toLowerCase() || "";
                return name.includes(lowerKeyword) || nim.includes(lowerKeyword);
            });
        }

        if (statusFilter !== "all") {
            const status = parseInt(statusFilter);
            filtered = filtered.filter((student) => student.status === status);
        }

        return filtered;
    }, [studentData?.data, keyword, statusFilter]);

    return (
        <Card className="rounded-2xl border-slate-100 shadow-sm">
            <CardHeader className="p-6 pb-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight">
                        Mahasiswa Bimbingan
                    </CardTitle>

                    <div className="flex flex-col md:flex-row gap-3">
                        <div className="flex items-center gap-2 flex-1 md:flex-auto">
                            <Input
                                placeholder="Cari nama, NIM..."
                                value={keyword}
                                onChange={(e) => {
                                    setKeyword(e.target.value);
                                    setPage(0);
                                }}
                                className="text-sm"
                            />
                            <Button variant="outline" size="sm" onClick={() => refetch()}>
                                Refresh
                            </Button>
                        </div>

                        <div className="flex items-center gap-2">
                            <Select value={statusFilter} onValueChange={setStatusFilter}>
                                <SelectTrigger className="w-full md:w-[180px] text-sm">
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Semua Status</SelectItem>
                                    <SelectItem value="1">Aktif</SelectItem>
                                    <SelectItem value="2">Non-Aktif</SelectItem>
                                    <SelectItem value="3">Lulus</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="p-6">
                {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin h-8 w-8 border-2 border-slate-300 border-t-slate-600 rounded-full" />
                    </div>
                ) : error ? (
                    <div className="flex items-center justify-center py-12">
                        <p className="text-sm text-red-500">Gagal memuat mahasiswa</p>
                    </div>
                ) : filteredStudents.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-center py-16">
                        <User size={48} className="text-slate-300 mb-4" />
                        <h3 className="text-base font-semibold text-slate-700 mb-2">
                            Tidak ada mahasiswa bimbingan
                        </h3>
                        <p className="text-sm text-slate-500 max-w-md">
                            Anda belum memiliki mahasiswa bimbingan akademik.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {/* Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div className="p-4 bg-indigo-50 rounded-lg">
                                <div className="flex items-center gap-2 mb-1">
                                    <Calendar size={20} className="text-indigo-600" />
                                    <span className="text-sm text-indigo-500">Jadwal Bimbingan</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-2xl font-bold text-indigo-600">
                                        {jadwalCount.data?.count || 0}
                                    </span>
                                    <span className="text-xs text-indigo-500">Total</span>
                                </div>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-lg">
                                <div className="flex items-center gap-2 mb-1">
                                    <User size={20} className="text-slate-600" />
                                    <span className="text-sm text-slate-500">Mahasiswa Bimbingan</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-2xl font-bold text-slate-800">
                                        {data.length}
                                    </span>
                                    <span className="text-xs text-slate-400">Total</span>
                                </div>
                            </div>
                        </div>

                        {/* Students List */}
                        <div className="space-y-3">
                            {filteredStudents
                                .slice(page * limit, (page + 1) * limit)
                                .map((student) => (
                                    <div
                                        key={student.id_mahasiswa}
                                        className={cn(
                                            "group p-4 rounded-xl border transition-all",
                                            "border-slate-100 bg-white hover:border-slate-200 hover:shadow-md"
                                        )}
                                    >
                                        <div className="flex items-center gap-4">
                                            {/* Avatar */}
                                            <Avatar className="h-12 w-12 rounded-xl border-2 border-slate-200">
                                                <AvatarFallback className="bg-indigo-100 text-indigo-600 font-semibold">
                                                    {student.nama_mahasiswa
                                                        ?.split(" ")
                                                        ?.map((n) => n[0])
                                                        ?.join("")
                                                        ?.toUpperCase()}
                                                </AvatarFallback>
                                            </Avatar>

                                            {/* Student Info */}
                                            <div className="flex-1">
                                                <p className="text-sm font-semibold text-slate-800">
                                                    {student.nama_mahasiswa}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    {student.nim}
                                                </p>
                                            </div>

                                            {/* Status Badge */}
                                            <div className="shrink-0">
                                                {getStatusBadge(student.status)}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                        </div>

                        {/* Pagination */}
                        {filteredStudents.length > limit && (
                            <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                                <div className="text-sm text-slate-500">
                                    Halaman {page + 1} dari {totalPages}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={handlePrevPage}
                                        disabled={page === 0}
                                    >
                                        <ChevronLeft size={16} />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={handleNextPage}
                                        disabled={page >= totalPages - 1}
                                    >
                                        <ChevronRight size={16} />
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
