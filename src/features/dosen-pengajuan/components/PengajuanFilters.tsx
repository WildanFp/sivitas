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
import type { PengajuanFilters } from "../types";
import { cn } from "@/lib/utils";

interface PengajuanFiltersProps {
  filters: PengajuanFilters;
  onFiltersChange: (filters: PengajuanFilters) => void;
  availablePeriodes: string[];
}

export function PengajuanFilters({
  filters,
  onFiltersChange,
  availablePeriodes,
}: PengajuanFiltersProps) {
  const hasActiveFilters =
    filters.search ||
    filters.status !== "all" ||
    filters.periode !== "all" ||
    filters.jenisSeminar !== "all";

  const handleReset = () => {
    onFiltersChange({
      search: "",
      status: "all",
      periode: "all",
      jenisSeminar: "all",
    });
  };

  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
      <CardContent className="p-5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Cari (NIM, Nama, Judul)
            </Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Cari mahasiswa/judul..."
                className="pl-10 h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                value={filters.search}
                onChange={(e) =>
                  onFiltersChange({ ...filters, search: e.target.value })
                }
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Status
            </Label>
            <Select
              value={filters.status}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, status: value })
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
                {availablePeriodes.map((periode) => (
                  <SelectItem key={periode} value={periode}>
                    {periode}
                  </SelectItem>
                ))}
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
        </div>

        {/* Reset Button */}
        {hasActiveFilters && (
          <div className="mt-4 flex justify-end">
            <Button
              variant="outline"
              onClick={handleReset}
              className="rounded-xl h-10 border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 hover:text-slate-900 transition-all"
            >
              <X className="h-4 w-4 mr-2" />
              Reset Filter
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
