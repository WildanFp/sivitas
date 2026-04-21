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
import { PraktikumFilters as PraktikumFiltersType } from "../types";

interface PraktikumFiltersProps {
  filters: PraktikumFiltersType;
  mataKuliahOptions: string[];
  onFiltersChange: (filters: PraktikumFiltersType) => void;
}

export function PraktikumFilters({
  filters,
  mataKuliahOptions,
  onFiltersChange,
}: PraktikumFiltersProps) {
  const hasActiveFilters = filters.search || filters.mataKuliah !== "all";

  const handleReset = () => {
    onFiltersChange({ search: "", mataKuliah: "all", status: "all", semester: "all" });
  };

  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
      <CardContent className="p-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Cari Praktikum
            </Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Cari topik, kode, kelompok..."
                className="pl-10 h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                value={filters.search}
                onChange={(e) =>
                  onFiltersChange({ ...filters, search: e.target.value })
                }
              />
            </div>
          </div>

          {/* Kelompok PBL Filter */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Kelompok PBL
            </Label>
            <Select
              value={filters.mataKuliah}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, mataKuliah: value })
              }
            >
              <SelectTrigger className="h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500">
                <SelectValue placeholder="Semua Kelompok" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Kelompok</SelectItem>
                {mataKuliahOptions
                  .filter((mk): mk is string => Boolean(mk))
                  .map((mk) => (
                    <SelectItem key={mk} value={mk}>
                      Kelompok {mk}
                    </SelectItem>
                  ))}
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
              className="h-10 rounded-xl border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 hover:text-slate-900 transition-all"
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
