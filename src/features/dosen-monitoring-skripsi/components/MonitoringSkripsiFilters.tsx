"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { MonitoringSkripsiFilters } from "../types";

interface MonitoringSkripsiFiltersProps {
  filters: MonitoringSkripsiFilters;
  onFiltersChange: (filters: MonitoringSkripsiFilters) => void;
}

export function MonitoringSkripsiFilters({
  filters,
  onFiltersChange,
}: MonitoringSkripsiFiltersProps) {
  const hasActiveFilters =
    filters.search ||
    filters.statusJudul !== "all" ||
    filters.jenisSeminar !== "all" ||
    filters.statusSeminar !== "all" ||
    filters.periode !== "all";

  const handleReset = () => {
    onFiltersChange({
      search: "",
      statusJudul: "all",
      jenisSeminar: "all",
      statusSeminar: "all",
      periode: "all",
    });
  };

  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
      <CardContent className="p-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Search */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Cari (NIM, Nama, Email, Judul)
            </Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Cari nim/mahasiswa/..."
                className="pl-10 h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                value={filters.search}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  onFiltersChange({ ...filters, search: e.target.value })
                }
              />
            </div>
          </div>

          {/* Status Judul Filter */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Status Judul
            </Label>
            <Select
              value={filters.statusJudul}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, statusJudul: value })
              }
            >
              <SelectTrigger className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500">
                <SelectValue placeholder="Semua Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="diajukan">Diajukan</SelectItem>
                <SelectItem value="disetujui">Disetujui</SelectItem>
                <SelectItem value="ditolak">Ditolak</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Jenis Seminar Filter */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Jenis Seminar
            </Label>
            <Select
              value={filters.jenisSeminar}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, jenisSeminar: value })
              }
            >
              <SelectTrigger className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500">
                <SelectValue placeholder="Semua Jenis" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Jenis</SelectItem>
                <SelectItem value="usulan">Seminar Usulan</SelectItem>
                <SelectItem value="hasil">Seminar Hasil</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Status Seminar Filter */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Status Seminar
            </Label>
            <Select
              value={filters.statusSeminar}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, statusSeminar: value })
              }
            >
              <SelectTrigger className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500">
                <SelectValue placeholder="Semua Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="scheduled">Terjadwal</SelectItem>
                <SelectItem value="completed">Selesai</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Periode Filter */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Periode
            </Label>
            <Select
              value={filters.periode}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, periode: value })
              }
            >
              <SelectTrigger className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500">
                <SelectValue placeholder="Semua Periode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Periode</SelectItem>
                {/* Options will be populated dynamically from available periodes */}
              </SelectContent>
            </Select>
          </div>

          {/* Reset Button */}
          {hasActiveFilters && (
            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={handleReset}
                className="w-full h-10 rounded-xl border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 hover:text-slate-900 transition-all"
              >
                <X className="h-4 w-4 mr-2" />
                Reset Filter
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
