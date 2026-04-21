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
import type { SuratTugasFilters } from "../types";

interface SuratTugasFiltersProps {
  filters: SuratTugasFilters;
  onFiltersChange: (filters: SuratTugasFilters) => void;
}

export function SuratTugasFilters({
  filters,
  onFiltersChange,
}: SuratTugasFiltersProps) {
  const hasActiveFilters =
    filters.search ||
    filters.jenis !== "all" ||
    filters.status !== "all" ||
    filters.startDate ||
    filters.endDate;

  const handleReset = () => {
    onFiltersChange({ search: "", jenis: "all", status: "all", startDate: "", endDate: "" });
  };

  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
      <CardContent className="p-5">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {/* Search */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Cari Surat
            </Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Nama, NIM, judul..."
                className="pl-10 h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                value={filters.search}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  onFiltersChange({ ...filters, search: e.target.value })
                }
              />
            </div>
          </div>

          {/* Jenis Filter */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Jenis Seminar
            </Label>
            <Select
              value={filters.jenis}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, jenis: value })
              }
            >
              <SelectTrigger className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500">
                <SelectValue placeholder="Semua Jenis" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Jenis</SelectItem>
                <SelectItem value="usulan">Usulan</SelectItem>
                <SelectItem value="hasil">Hasil</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Start Date */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Tanggal Mulai
            </Label>
            <Input
              type="date"
              className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
              value={filters.startDate}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                onFiltersChange({ ...filters, startDate: e.target.value })
              }
            />
          </div>

          {/* End Date */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Tanggal Akhir
            </Label>
            <Input
              type="date"
              className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
              value={filters.endDate}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                onFiltersChange({ ...filters, endDate: e.target.value })
              }
            />
          </div>

          {/* Status Filter - Additional Row */}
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
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="submitted">Terkirim</SelectItem>
                <SelectItem value="approved">Disetujui</SelectItem>
                <SelectItem value="scheduled">Terjadwal</SelectItem>
                <SelectItem value="completed">Selesai</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Reset Button - Full Width on Mobile */}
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
