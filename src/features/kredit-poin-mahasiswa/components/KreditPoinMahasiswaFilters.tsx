"use client";

import { Filter, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface KreditPoinMahasiswaFiltersProps {
    isFilterOpen: boolean;
    onFilterOpenChange: (open: boolean) => void;
}

export function KreditPoinMahasiswaFilters({
    isFilterOpen,
    onFilterOpenChange,
}: KreditPoinMahasiswaFiltersProps) {
    return (
        <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                <div className="relative w-full md:w-96">
                    <Search
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        size={16}
                    />
                    <Input
                        placeholder="Cari Pengajuan Kredit Poin..."
                        className="pl-9 h-10 bg-slate-50 border-none rounded-xl focus-visible:ring-indigo-600/20 text-sm font-medium"
                    />
                </div>

                <Button
                    variant="outline"
                    size="icon"
                    onClick={() => onFilterOpenChange(!isFilterOpen)}
                    className={cn(
                        "h-9 w-9 border-slate-100 text-slate-400 rounded-xl transition-all",
                        isFilterOpen &&
                            "bg-indigo-50 text-indigo-600 border-indigo-100",
                    )}
                >
                    <Filter size={16} />
                </Button>
            </div>

            <Collapsible open={isFilterOpen} onOpenChange={onFilterOpenChange}>
                <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down space-y-4">
                    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6 mt-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                    Tahun Akademik
                                </Label>
                                <Input
                                    placeholder="2024/2025"
                                    className="rounded-xl border-slate-100 focus-visible:ring-indigo-600/20 bg-white"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                    Bidang CP
                                </Label>
                                <Select>
                                    <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white text-slate-600">
                                        <SelectValue placeholder="Pilih Bidang" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="rekayasa-perangkat-lunak">
                                            Rekayasa Perangkat Lunak
                                        </SelectItem>
                                        <SelectItem value="teknik-informatika">
                                            Teknik Informatika
                                        </SelectItem>
                                        <SelectItem value="sistem-informasi">
                                            Sistem Informasi
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                    Status
                                </Label>
                                <Select>
                                    <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white text-slate-600">
                                        <SelectValue placeholder="Pilih Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="menunggu">
                                            Menunggu
                                        </SelectItem>
                                        <SelectItem value="disetujui">
                                            Disetujui
                                        </SelectItem>
                                        <SelectItem value="ditolak">
                                            Ditolak
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                                    Urutkan
                                </Label>
                                <Select>
                                    <SelectTrigger className="rounded-xl border-slate-100 focus:ring-indigo-600/20 bg-white text-slate-600">
                                        <SelectValue placeholder="Terbaru" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="newest">
                                            Terbaru
                                        </SelectItem>
                                        <SelectItem value="oldest">
                                            Terlama
                                        </SelectItem>
                                        <SelectItem value="az">
                                            A - Z
                                        </SelectItem>
                                        <SelectItem value="za">
                                            Z - A
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 pt-2">
                            <Button
                                variant="outline"
                                onClick={() => onFilterOpenChange(false)}
                                className="h-9 px-6 rounded-xl border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all"
                            >
                                Batalkan
                            </Button>
                            <Button className="h-9 px-8 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-100 transition-all">
                                Terapkan
                            </Button>
                        </div>
                    </div>
                </CollapsibleContent>
            </Collapsible>
        </div>
    );
}
