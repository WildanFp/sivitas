"use client";

import React, { useState } from "react";
import { useUjianBlokList } from "@/features/blok/hooks/useUjianBlok";
import { UjianTable } from "@/features/blok/components/ujian/UjianTable";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export const UjianSection = ({ idBlok }: { idBlok: number }) => {
    const [page, setPage] = useState(1);
    const [keyword, setKeyword] = useState("");
    const limit = 10;

    const { data: listData, isLoading } = useUjianBlokList({
        idBlok,
        page,
        limit,
        keyword
    });

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setKeyword(e.target.value);
        setPage(1);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Jadwal Ujian (CBT)</h3>
                    <p className="text-sm text-slate-500">Jadwal ujian yang disinkronkan dari sistem CBT</p>
                </div>

                <div className="relative w-full md:w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <Input
                        placeholder="Cari paket atau mata kuliah..."
                        className="pl-10 h-10 border-slate-200 focus:ring-indigo-500 focus:border-indigo-500"
                        value={keyword}
                        onChange={handleSearch}
                    />
                </div>
            </div>

            <UjianTable
                data={listData?.data || []}
                isLoading={isLoading}
                onViewDetail={(row) => {
                    // Forward to detail or CBT link
                    console.log("View detail:", row);
                }}
            />

            {/* Pagination placeholder if needed, usually the list response has pagination info */}
            {listData?.totalPage && listData?.totalPage > 1 && (
                <div className="flex justify-center mt-4">
                    {/* Add Pagination component here if available */}
                </div>
            )}
        </div>
    );
};
