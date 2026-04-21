"use client";

import React from "react";
import { Search, RefreshCw, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface StudyPlanFilterProps {
    onSearchChange: (value: string) => void;
    onSemesterChange: (value: string) => void;
    onSync: () => void;
    loading?: boolean;
}

export function StudyPlanFilter({
    onSearchChange,
    onSemesterChange,
    onSync,
    loading,
}: StudyPlanFilterProps) {
    return (
        <div className="flex flex-col md:flex-row md:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <Input
                    placeholder="Cari mata kuliah..."
                    className="pl-9 h-10 bg-slate-50 border-none rounded-xl focus:bg-white transition-all"
                    onChange={(e) => onSearchChange(e.target.value)}
                />
            </div>

            <Select onValueChange={onSemesterChange}>
                <SelectTrigger className="w-[180px] h-10 bg-slate-50 border-none rounded-xl focus:bg-white transition-all">
                    <div className="flex items-center gap-2">
                        <Filter size={16} className="text-slate-400" />
                        <SelectValue placeholder="Semester" />
                    </div>
                </SelectTrigger>
                <SelectContent className="rounded-xl border-slate-100 shadow-xl">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                        <SelectItem key={s} value={s.toString()} className="rounded-lg">
                            Semester {s}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            <Button
                variant="outline"
                onClick={onSync}
                disabled={loading}
                className="h-10 px-6 rounded-xl border-slate-100 text-slate-600 font-bold text-xs gap-2 hover:bg-slate-50 transition-all"
            >
                <RefreshCw className={cn("size-4", loading && "animate-spin")} />
                Sync Data
            </Button>
        </div>
    );
}
