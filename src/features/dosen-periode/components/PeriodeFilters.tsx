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
import { PeriodeFilters as PeriodeFiltersType } from "../types";
import { cn } from "@/lib/utils";

interface PeriodeFiltersProps {
  filters: PeriodeFiltersType;
  onFiltersChange: (filters: PeriodeFiltersType) => void;
}

export function PeriodeFilters({
  filters,
  onFiltersChange,
}: PeriodeFiltersProps) {
  const hasActiveFilters = filters.search || filters.status !== "all";

  const handleReset = () => {
    onFiltersChange({ search: "", status: "all" });
  };

  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm bg-white">
      <CardContent className="p-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="space-y-2">
            <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Cari Periode
            </Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Cari nama periode..."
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
                <SelectItem value="aktif">Aktif</SelectItem>
                <SelectItem value="non-aktif">Non-Aktif</SelectItem>
                <SelectItem value="mendatang">Mendatang</SelectItem>
                <SelectItem value="selesai">Selesai</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Reset Button */}
          <div className="flex items-end">
            {hasActiveFilters && (
              <Button
                variant="outline"
                onClick={handleReset}
                className="w-full h-10 rounded-xl border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 hover:text-slate-900 transition-all"
              >
                <X className="h-4 w-4 mr-2" />
                Reset Filter
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
