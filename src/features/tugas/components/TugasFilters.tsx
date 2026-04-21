"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { TugasFilters as FiltersType } from "../types";

interface TugasFiltersProps {
  filters: FiltersType;
  onFiltersChange: (filters: FiltersType) => void;
}

export function TugasFilters({
  filters,
  onFiltersChange,
}: TugasFiltersProps) {
  const hasActiveFilters = filters.search !== "";

  const handleReset = () => {
    onFiltersChange({ search: "" });
  };

  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
      <CardContent className="p-5">
        <div className="flex gap-4 items-end">
          {/* Search */}
          <div className="flex-1 space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Cari Tugas
            </Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Cari topik, kelas, atau dosen..."
                className="pl-10 h-10 rounded-xl border-slate-200 text-sm font-medium focus-visible:ring-indigo-500"
                value={filters.search}
                onChange={(e) =>
                  onFiltersChange({ ...filters, search: e.target.value })
                }
              />
            </div>
          </div>

          {/* Reset Button */}
          {hasActiveFilters && (
            <button
              onClick={handleReset}
              className="h-10 px-4 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 hover:text-slate-900 transition-all flex items-center gap-2"
            >
              <X className="h-4 w-4" />
              Reset Filter
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
