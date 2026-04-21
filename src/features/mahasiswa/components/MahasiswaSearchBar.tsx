"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface MahasiswaSearchBarProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
}

export function MahasiswaSearchBar({
    searchQuery,
    onSearchChange,
}: MahasiswaSearchBarProps) {
    return (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <div className="relative w-full md:w-96">
                <Search
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    size={16}
                />
                <Input
                    placeholder="Cari mahasiswa berdasarkan nama, NIM..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="pl-9 h-10 bg-slate-50 border-none rounded-xl focus-visible:ring-indigo-600/20 text-sm font-medium"
                />
            </div>
        </div>
    );
}
