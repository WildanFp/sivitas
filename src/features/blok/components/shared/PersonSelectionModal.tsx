import React, { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Search, User, Loader2, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Person {
    id: number | string;
    name: string;
    info?: string;
}

interface PersonSelectionModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    people: Person[];
    selectedIds: (number | string)[];
    onSelect: (selectedIds: (number | string)[]) => void;
    isMultiple?: boolean;
    isLoading?: boolean;
}

export function PersonSelectionModal({
    isOpen,
    onClose,
    title,
    people,
    selectedIds,
    onSelect,
    isMultiple = false,
    isLoading = false,
}: PersonSelectionModalProps) {
    const [search, setSearch] = useState("");

    const filteredPeople = people.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleToggle = (id: number | string) => {
        if (isMultiple) {
            if (selectedIds.includes(id)) {
                onSelect(selectedIds.filter((sid) => sid !== id));
            } else {
                onSelect([...selectedIds, id]);
            }
        } else {
            onSelect([id]);
            onClose();
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="max-w-2xl p-0 overflow-hidden rounded-[32px] border-none shadow-2xl gap-0">
                <DialogHeader className="p-8 pb-6 bg-slate-50/50">
                    <DialogTitle className="text-xl font-black text-slate-800 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                            <User size={20} />
                        </div>
                        {title}
                    </DialogTitle>
                </DialogHeader>

                <div className="p-8 pt-4 space-y-6">
                    <div className="relative">
                        <Search
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            size={18}
                        />
                        <Input
                            placeholder="Cari nama..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-12 h-12 bg-slate-50 border-slate-100 rounded-2xl text-sm font-medium focus-visible:ring-indigo-600/20"
                        />
                    </div>

                    <ScrollArea className="h-[400px] pr-4">
                        <div className="space-y-2">
                            {isLoading ? (
                                <div className="py-20 text-center space-y-4">
                                    <Loader2 className="h-8 w-8 animate-spin text-indigo-600 mx-auto" />
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                                        Memuat data...
                                    </p>
                                </div>
                            ) : filteredPeople.length === 0 ? (
                                <div className="py-20 text-center bg-slate-50/50 rounded-[32px] border border-dashed border-slate-200">
                                    <p className="text-sm font-medium text-slate-400 italic">
                                        Tidak ada data yang ditemukan.
                                    </p>
                                </div>
                            ) : (
                                filteredPeople.map((person) => {
                                    const isSelected = selectedIds.includes(person.id);
                                    return (
                                        <div
                                            key={person.id}
                                            onClick={() => handleToggle(person.id)}
                                            className={cn(
                                                "flex items-center justify-between p-4 rounded-2xl border border-slate-50 bg-white hover:bg-slate-50/50 hover:border-slate-100 transition-all cursor-pointer group",
                                                isSelected && "bg-indigo-50/30 border-indigo-100/50"
                                            )}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className={cn(
                                                    "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                                                    isSelected ? "bg-indigo-600 text-white shadow-md shadow-indigo-100" : "bg-slate-50 text-slate-400 group-hover:bg-slate-100"
                                                )}>
                                                    <User size={18} />
                                                </div>
                                                <span className={cn(
                                                    "font-bold text-sm tracking-tight transition-colors",
                                                    isSelected ? "text-indigo-600" : "text-slate-700"
                                                )}>
                                                    {person.name}
                                                </span>
                                            </div>

                                            {isSelected && (
                                                <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                                                    <Check size={14} strokeWidth={3} />
                                                </div>
                                            )}
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </ScrollArea>
                </div>

                {isMultiple && (
                    <div className="p-8 border-t bg-slate-50/50 flex items-center justify-between">
                        <div className="flex flex-col">
                            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Terpilih</span>
                            <span className="text-lg font-black text-indigo-600">{selectedIds.length} <span className="text-sm">Orang</span></span>
                        </div>
                        <div className="flex gap-3">
                            <Button
                                variant="ghost"
                                onClick={onClose}
                                className="font-bold text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl px-6"
                            >
                                Batal
                            </Button>
                            <Button
                                onClick={onClose}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white font-black px-8 rounded-xl h-11 shadow-lg shadow-indigo-100"
                            >
                                Simpan Pilihan
                            </Button>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
