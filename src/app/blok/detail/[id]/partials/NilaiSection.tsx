"use client";

import React, { useState } from "react";
import { useNilaiBlokList, useGenerateNilaiBlok } from "@/features/blok/hooks/useNilaiBlok";
import { NilaiBlokTable } from "@/features/blok/components/nilai/NilaiBlokTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, RotateCw, Loader2, Download } from "lucide-react";

export const NilaiSection = ({ idBlok }: { idBlok: number }) => {
    const [page, setPage] = useState(1);
    const [keyword, setKeyword] = useState("");
    const limit = 50; // Show more for grades

    const { data: listData, isLoading, refetch } = useNilaiBlokList({
        idBlok: idBlok,
        page,
        limit,
        keyword
    });

    const generateMutation = useGenerateNilaiBlok();

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setKeyword(e.target.value);
        setPage(1);
    };

    const handleGenerate = async () => {
        await generateMutation.mutateAsync(idBlok);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Nilai Akhir Blok</h3>
                    <p className="text-sm text-slate-500">Hasil akumulasi seluruh komponen penilaian</p>
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        className="rounded-xl h-10 border-slate-200 text-slate-600 font-bold hover:bg-slate-50"
                        title="Export ke Excel (Coming Soon)"
                    >
                        <Download size={16} className="mr-2" />
                        Export
                    </Button>
                    <Button
                        onClick={handleGenerate}
                        disabled={generateMutation.isPending}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl h-10 px-6 shadow-lg shadow-indigo-100 transition-all active:scale-95"
                    >
                        {generateMutation.isPending ? (
                            <>
                                <Loader2 size={16} className="mr-2 animate-spin" />
                                Menghitung...
                            </>
                        ) : (
                            <>
                                <RotateCw size={16} className="mr-2" />
                                Hitung Nilai
                            </>
                        )}
                    </Button>
                </div>
            </div>

            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <Input
                    placeholder="Cari NIM atau Nama Mahasiswa..."
                    className="pl-10 h-11 bg-slate-50 border-slate-100 rounded-xl focus:ring-indigo-100 transition-all font-medium"
                    value={keyword}
                    onChange={handleSearch}
                />
            </div>

            <NilaiBlokTable
                data={listData?.data || []}
                isLoading={isLoading}
            />

            {listData?.paginate && listData.paginate.total > limit && (
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                        Showing {listData.data.length} of {listData.paginate.total} entries
                    </p>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            className="rounded-lg h-9 font-bold px-4"
                            disabled={page === 1}
                            onClick={() => setPage(p => p - 1)}
                        >
                            Prev
                        </Button>
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                            <span className="text-xs font-black text-indigo-600">{page}</span>
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            className="rounded-lg h-9 font-bold px-4"
                            disabled={page >= (listData.paginate.total / limit)}
                            onClick={() => setPage(p => p + 1)}
                        >
                            Next
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};
