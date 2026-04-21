"use client";

import * as React from "react";
import { Search, X, GraduationCap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { KartuKonsultasiFilters as FiltersType } from "../types";

interface JudulOption {
  id: number;
  namaMahasiswa: string;
  judul: string;
}

interface KartuKonsultasiFiltersProps {
  filters: FiltersType;
  judulOptions: JudulOption[];
  onFiltersChange: (filters: FiltersType) => void;
}

export function KartuKonsultasiFilters({
  filters,
  judulOptions,
  onFiltersChange,
}: KartuKonsultasiFiltersProps) {
  const hasActiveFilters = filters.search || filters.judulId !== "all";

  const handleReset = () => {
    onFiltersChange({ search: "", judulId: "all" });
  };

  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
      <CardContent className="p-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Cari Bimbingan
            </Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Cari nama mahasiswa..."
                className="pl-10 h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                value={filters.search}
                onChange={(e) =>
                  onFiltersChange({ ...filters, search: e.target.value })
                }
              />
            </div>
          </div>

          {/* Judul Filter */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Judul Tugas Akhir
            </Label>
            <Select
              value={filters.judulId}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, judulId: value })
              }
            >
              <SelectTrigger className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500">
                <SelectValue placeholder="Semua Judul" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Judul</SelectItem>
                {judulOptions.map((judul) => (
                  <SelectItem key={judul.id} value={judul.id.toString()}>
                    {judul.namaMahasiswa} - {judul.judul}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Reset Button */}
          <div className="flex items-end">
            {hasActiveFilters && (
              <button
                onClick={handleReset}
                className="w-full h-10 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 hover:text-slate-900 transition-all flex items-center justify-center gap-2"
              >
                <X className="h-4 w-4" />
                Reset Filter
              </button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
