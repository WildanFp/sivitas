"use client";

import * as React from "react";
import { useMemo } from "react";
import { MapPin, Clock, FileEdit, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { JadwalSeminar } from "../types";

interface JadwalListProps {
  seminars: JadwalSeminar[];
  isLoading: boolean;
  onEventClick: (seminar: JadwalSeminar) => void;
  selectedDate?: Date;
  variant?: "dosen" | "mahasiswa";
}

const getTypeBadge = (jenis: string, variant: "dosen" | "mahasiswa" = "dosen") => {
  if (variant === "mahasiswa") {
    // For students, show jenis kuliah badge
    const jenisKuliah = jenis.toLowerCase();
    if (jenisKuliah.includes("praktikum")) {
      return (
        <Badge className="bg-indigo-50 text-indigo-600 border border-indigo-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Praktikum
        </Badge>
      );
    }
    if (jenisKuliah.includes("kuliah")) {
      return (
        <Badge className="bg-purple-50 text-purple-600 border border-purple-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Kuliah
        </Badge>
      );
    }
    if (jenisKuliah.includes("ujian") || jenisKuliah.includes("ujn")) {
      return (
        <Badge className="bg-red-50 text-red-600 border border-red-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Ujian
        </Badge>
      );
    }
    if (jenisKuliah.includes("tugas")) {
      return (
        <Badge className="bg-teal-50 text-teal-600 border border-teal-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Tugas
        </Badge>
      );
    }
    return (
      <Badge className="bg-slate-50 text-slate-600 border border-slate-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
        {jenis}
      </Badge>
    );
  }

  // Dosen variant - seminar badges
  switch (jenis) {
    case "usulan":
      return (
        <Badge className="bg-indigo-50 text-indigo-600 border border-indigo-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Seminar Usulan
        </Badge>
      );
    case "hasil":
      return (
        <Badge className="bg-purple-50 text-purple-600 border border-purple-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Seminar Hasil
        </Badge>
      );
    default:
      return (
        <Badge className="font-bold text-[10px] px-2.5 py-0.5 rounded-md">
          {jenis}
        </Badge>
      );
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "scheduled":
      return (
        <Badge className="bg-blue-50 text-blue-600 border border-blue-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Terjadwal
        </Badge>
      );
    case "completed":
      return (
        <Badge className="bg-green-50 text-green-600 border border-green-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Selesai
        </Badge>
      );
    case "pending":
      return (
        <Badge className="bg-orange-50 text-orange-600 border border-orange-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Pending
        </Badge>
      );
    case "submitted":
      return (
        <Badge className="bg-yellow-50 text-yellow-600 border border-yellow-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Diajukan
        </Badge>
      );
    case "approved":
      return (
        <Badge className="bg-teal-50 text-teal-600 border border-teal-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Disetujui
        </Badge>
      );
    default:
      return (
        <Badge className="font-bold text-[10px] px-2.5 py-0.5 rounded-md">
          {status}
        </Badge>
      );
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export function JadwalList({
  seminars,
  isLoading,
  onEventClick,
  selectedDate,
  variant = "dosen",
}: JadwalListProps) {
  // Filter seminars by selected date
  const filteredSeminars = useMemo(() => {
    if (!selectedDate) {
      return seminars;
    }
    // Compare year, month, and day to avoid timezone issues
    return seminars.filter((seminar) => {
      const seminarDate = new Date(seminar.jadwal);
      return (
        seminarDate.getFullYear() === selectedDate.getFullYear() &&
        seminarDate.getMonth() === selectedDate.getMonth() &&
        seminarDate.getDate() === selectedDate.getDate()
      );
    });
  }, [seminars, selectedDate]);

  const dayLabel = selectedDate
    ? selectedDate.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Semua Jadwal";

  const itemLabel = variant === "mahasiswa" ? "jadwal" : "seminar";
  const emptyTitle = variant === "mahasiswa"
    ? "Belum Ada Jadwal Kuliah"
    : "Belum Ada Jadwal Seminar";
  const emptyDesc = variant === "mahasiswa"
    ? "Belum ada jadwal kuliah yang ditemukan."
    : "Belum ada jadwal seminar yang ditemukan.";

  return (
    <div className="space-y-6 flex flex-col h-full max-h-[560px] bg-white rounded-[32px] p-6 border border-slate-100/50 shadow-sm shadow-indigo-100/20">
      <div className="flex items-center justify-between px-2 shrink-0">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
          {selectedDate ? `Agenda (${dayLabel})` : "Semua Jadwal"}
        </h3>
        <Badge className="bg-slate-50 text-slate-600 border-none font-semibold text-[10px] h-5 px-2">
          {filteredSeminars.length} {itemLabel}
        </Badge>
      </div>

      {isLoading ? (
        <div className="flex-1 flex flex-col items-center justify-center py-24 space-y-4">
          <div className="w-12 h-12 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
          <p className="text-sm font-bold text-slate-400">Memuat jadwal...</p>
        </div>
      ) : seminars.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-16 text-center space-y-4">
          <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-200">
            <FileEdit className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400">
              {emptyTitle}
            </p>
            <p className="text-xs text-slate-300 mt-1">
              {emptyDesc}
            </p>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-3">
          {filteredSeminars.slice(0, 10).map((seminar) => (
            <div
              key={seminar.idTugasAkhirSeminar}
              className="rounded-xl border border-slate-100 bg-white p-3 hover:bg-slate-50/50 hover:border-slate-200 transition-all cursor-pointer group animate-in fade-in slide-in-from-right-4 duration-500"
              onClick={() => onEventClick(seminar)}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    {getTypeBadge(seminar.jenis, variant)}
                    {getStatusBadge(seminar.status)}
                  </div>
                  <h3 className="text-xs font-bold text-slate-800 mb-0.5 truncate">
                    {variant === "mahasiswa" ? (seminar.judul || '-') : (seminar.namaMahasiswa || '-')}
                  </h3>
                  <p className="text-[11px] text-slate-500 mb-1 line-clamp-1">
                    {variant === "mahasiswa" ? '-' : (seminar.judul || '-')}
                  </p>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <Clock size={12} className="text-slate-400 shrink-0" />
                    <span className="font-medium text-slate-600 truncate">
                      {formatDate(seminar.jadwal)}
                    </span>
                    <MapPin size={12} className="text-slate-400 shrink-0 ml-2" />
                    <span className="font-medium text-slate-600 truncate">
                      {seminar.ruangan || '-'}
                    </span>
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 shrink-0 hover:bg-indigo-50 hover:text-indigo-600 transition-colors rounded-lg group-hover:opacity-100 opacity-60"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEventClick(seminar);
                  }}
                  title="Lihat Detail"
                >
                  <Eye size={14} />
                </Button>
              </div>
            </div>
          ))}
          {filteredSeminars.length > 10 && (
            <div className="text-center py-3">
              <p className="text-[10px] font-bold text-slate-400">
                +{filteredSeminars.length - 10} jadwal lainnya
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
