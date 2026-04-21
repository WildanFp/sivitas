"use client";

import * as React from "react";
import { Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export type TugasStatusFilter = "all" | "pending" | "submitted" | "graded";
export type TugasSortOption = "deadline" | "deadline-asc" | "name" | "status";

interface TugasMahasiswaFiltersProps {
    keyword: string;
    onKeywordChange: (value: string) => void;
    semester: number | undefined;
    onSemesterChange: (value: number | undefined) => void;
    semesters: number[];
    statusFilter: TugasStatusFilter;
    onStatusFilterChange: (value: TugasStatusFilter) => void;
    sortBy: TugasSortOption;
    onSortChange: (value: TugasSortOption) => void;
}

const STATUS_LABELS: Record<TugasStatusFilter, string> = {
    all: "Semua Status",
    pending: "Belum Dikumpulkan",
    submitted: "Sudah Dikumpulkan",
    graded: "Sudah Dinilai",
};

export function TugasMahasiswaFilters({
    keyword,
    onKeywordChange,
    semester,
    onSemesterChange,
    semesters,
    statusFilter,
    onStatusFilterChange,
    sortBy,
    onSortChange,
}: TugasMahasiswaFiltersProps) {
    return (
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-3">
                {/* Search Input */}
                <div className="relative flex-1 lg:max-w-sm">
                    <Input
                        placeholder="Cari topik, blok, atau jenis tugas..."
                        value={keyword}
                        onChange={(e) => onKeywordChange(e.target.value)}
                        className="pl-9 h-10 bg-slate-50 border-none rounded-xl"
                    />
                    <Search
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        size={16}
                    />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-2">
                    {/* Semester Filter */}
                    <Select
                        value={semester != null ? String(semester) : "all"}
                        onValueChange={(v) =>
                            onSemesterChange(v === "all" ? undefined : Number(v))
                        }
                    >
                        <SelectTrigger className="w-[160px] h-10 bg-slate-50 border-none rounded-xl">
                            <SelectValue placeholder="Semua Semester" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Semua Semester</SelectItem>
                            {semesters.map((s) => (
                                <SelectItem key={s} value={String(s)}>
                                    Semester {s}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    {/* Status Filter */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="outline"
                                className="h-10 bg-slate-50 border-none rounded-xl text-slate-600 hover:bg-slate-100"
                            >
                                <Filter size={16} className="mr-2" />
                                {STATUS_LABELS[statusFilter]}
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuLabel>Filter Status</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuRadioGroup
                                value={statusFilter}
                                onValueChange={(v) =>
                                    onStatusFilterChange(v as TugasStatusFilter)
                                }
                            >
                                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                                    <DropdownMenuRadioItem key={value} value={value}>
                                        {label}
                                    </DropdownMenuRadioItem>
                                ))}
                            </DropdownMenuRadioGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>
        </div>
    );
}
