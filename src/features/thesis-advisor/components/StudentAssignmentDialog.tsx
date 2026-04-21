"use client";

import * as React from "react";
import { Search, UserPlus, Check } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGlobalMahasiswaList } from "@/hooks/useGlobal";
import { useAssignPA } from "../hooks/useThesisAdvisor";
import { Advisor } from "@/app/thesis-advisor/constants";
import { cn, getDefaultAvatar, getInitials } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface StudentAssignmentDialogProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    selectedAdvisor: Advisor;
}

export function StudentAssignmentDialog({
    isOpen,
    onOpenChange,
    selectedAdvisor,
}: StudentAssignmentDialogProps) {
    const [search, setSearch] = React.useState("");
    const { data: mhsResponse, isLoading } = useGlobalMahasiswaList({
        limit: 100,
        search: search || undefined,
    });

    const assignPAMutation = useAssignPA();

    const handleAssign = (idMahasiswa: number) => {
        assignPAMutation.mutate(
            {
                idMahasiswa,
                idDosenPa: parseInt(selectedAdvisor.id),
            },
            {
                onSuccess: () => {
                    // Keep dialog open or close based on preference, 
                    // usually for batch assignment we keep it open.
                    // For now, let's just let the toast handle the feedback.
                },
            }
        );
    };

    const students = React.useMemo(() => {
        if (!mhsResponse?.data) return [];
        return mhsResponse.data;
    }, [mhsResponse]);

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl p-0 overflow-hidden rounded-[32px] border-none shadow-2xl">
                <DialogHeader className="p-8 pb-4 bg-slate-50/50">
                    <DialogTitle className="text-xl font-black text-slate-800 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                            <UserPlus size={20} />
                        </div>
                        Tugaskan Mahasiswa ke {selectedAdvisor.name}
                    </DialogTitle>
                </DialogHeader>

                <div className="p-8 pt-4 space-y-6">
                    <div className="relative">
                        <Search
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            size={18}
                        />
                        <Input
                            placeholder="Cari nama atau NIM mahasiswa..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-12 h-12 bg-slate-50 border-slate-100 rounded-2xl text-sm font-medium focus-visible:ring-indigo-600/20"
                        />
                    </div>

                    <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar space-y-2">
                        {isLoading ? (
                            <div className="py-20 text-center space-y-4">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto" />
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                                    Memuat data mahasiswa...
                                </p>
                            </div>
                        ) : students.length > 0 ? (
                            students.map((student) => {
                                const isAssignedToThis = student.idDosenpa?.toString() === selectedAdvisor.id;

                                return (
                                    <div
                                        key={student.idMahasiswa}
                                        className={cn(
                                            "flex items-center justify-between p-4 rounded-2xl border border-slate-50 bg-white hover:bg-slate-50/50 hover:border-slate-100 transition-all group",
                                            isAssignedToThis && "bg-indigo-50/30 border-indigo-100/50"
                                        )}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 shadow-inner shrink-0 lg:group-hover:scale-105 transition-transform">
                                                <Avatar className="w-full h-full rounded-none">
                                                    <AvatarImage
                                                        src={student.foto || undefined}
                                                        alt={student.namaMahasiswa}
                                                        className="object-cover"
                                                    />
                                                    <AvatarFallback className="rounded-none bg-slate-200 text-slate-500 font-bold text-xs uppercase">
                                                        {getInitials(student.namaMahasiswa)}
                                                    </AvatarFallback>
                                                </Avatar>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-bold text-slate-800 text-sm tracking-tight">
                                                    {student.namaMahasiswa}
                                                </span>
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">
                                                    {student.noIndukmahasiswa || `ID: ${student.idMahasiswa}`}
                                                </span>
                                                {student.namaDosenpa && (
                                                    <span className="text-[9px] font-bold text-indigo-500 uppercase tracking-wider mt-1">
                                                        PA: {student.namaDosenpa}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {isAssignedToThis ? (
                                            <Badge className="bg-emerald-50 text-emerald-600 border-none px-3 py-1.5 rounded-xl font-bold text-[10px] uppercase flex items-center gap-1.5">
                                                <Check size={12} />
                                                Sudah Ditugaskan
                                            </Badge>
                                        ) : (
                                            <Button
                                                size="sm"
                                                disabled={assignPAMutation.isPending}
                                                onClick={() => handleAssign(student.idMahasiswa)}
                                                className="rounded-xl h-9 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] uppercase shadow-md shadow-indigo-100 transition-all gap-2"
                                            >
                                                {assignPAMutation.isPending && assignPAMutation.variables?.idMahasiswa === student.idMahasiswa
                                                    ? "Memproses..."
                                                    : "Tugaskan"}
                                            </Button>
                                        )}
                                    </div>
                                );
                            })
                        ) : (
                            <div className="py-20 text-center bg-slate-50/50 rounded-[32px] border border-dashed border-slate-200">
                                <p className="text-sm font-medium text-slate-400 italic">
                                    Tidak ada mahasiswa yang ditemukan.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
