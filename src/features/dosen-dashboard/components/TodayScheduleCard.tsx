"use client";

import * as React from "react";
import { Clock, MapPin, Users, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useDosenTodaySchedule } from "@/features/dosen-jadwal/hooks/useDosenJadwal";
import type { DosenJadwalItem } from "@/features/dosen-jadwal/types/dosenJadwal";
import Link from 'next/link';

interface ScheduleCardProps {
  item: DosenJadwalItem;
}

function ScheduleCard({ item }: ScheduleCardProps) {
  const getStatusBadge = (status: number) => {
    switch (status) {
      case 1:
        return <Badge className="bg-blue-50 text-blue-600 border-none">Belum Mulai</Badge>;
      case 2:
        return <Badge className="bg-yellow-50 text-yellow-600 border-none">Berlangsung</Badge>;
      case 3:
        return <Badge className="bg-green-50 text-green-600 border-none">Selesai</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="group p-4 rounded-xl border border-slate-100 bg-white hover:border-slate-200 hover:shadow-md transition-all">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-2">
            <Badge className="bg-indigo-50 text-indigo-600 border-none">
              {item.kodeBlok}
            </Badge>
            {getStatusBadge(item.status)}
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-800 mb-1">
              {item.topikKuliah}
            </h4>
            <p className="text-xs text-slate-500">{item.jenisKuliah}</p>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <Clock size={14} />
              <span>{item.jamMulai} - {item.jamSelesai}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={14} />
              <span>{item.namaLokasi}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users size={14} />
              <span>Kelas {item.kodeKelas}</span>
            </div>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 h-8 w-8 text-slate-400 group-hover:text-slate-600"
        >
          <ChevronRight size={18} />
        </Button>
      </div>
    </div>
  );
}

export function TodayScheduleCard() {
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD format
  const { data: todaySchedule, isLoading, error } = useDosenTodaySchedule({
    tanggal: today,
    limit: 5,
  });

  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm h-full flex flex-col bg-white">
      <CardHeader className="p-6 pb-0 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight">
          Jadwal Hari Ini
        </CardTitle>
        <Link href="/dosen/jadwal">
          <Button
            variant="ghost"
            size="sm"
            className="text-xs text-slate-500 hover:text-slate-800"
          >
            Lihat Semua
          </Button>
        </Link>
      </CardHeader>

      <CardContent className="p-6 flex-1 flex flex-col">
        {isLoading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="animate-spin h-6 w-6 border-2 border-slate-300 border-t-slate-600 rounded-full" />
          </div>
        ) : error ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-sm text-red-500">Gagal memuat jadwal</p>
          </div>
        ) : !todaySchedule?.data || todaySchedule.data.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
            <Clock size={40} className="text-slate-300 mb-3" />
            <p className="text-sm text-slate-500">Tidak ada jadwal hari ini</p>
          </div>
        ) : (
          <div className="space-y-3 flex-1 overflow-y-auto pr-1">
            {todaySchedule.data.slice(0, 3).map((item, index) => (
              <ScheduleCard key={`${item.kodeJadwal}-${index}`} item={item} />
            ))}
          </div>
        )}

        {todaySchedule?.data && todaySchedule.data.length > 3 && (
          <div className="mt-4 pt-4 border-t border-slate-100">
            <Link href="/dosen/jadwal">
              <Button variant="ghost" className="w-full text-sm">
                Lihat {todaySchedule.data.length - 3} jadwal lainnya
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
