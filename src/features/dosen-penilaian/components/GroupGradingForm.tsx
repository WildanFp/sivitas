"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { Save, X, Users, AlertCircle, ChevronDown, ChevronRight } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useDosenTugasKelompok, useUpdateTugasKelompok } from "../hooks/useDosenPenilaian";
import type { TugasItem, KelompokMahasiswa } from "../types/dosenPenilaian";

interface GroupGradingFormProps {
    isOpen: boolean;
    onClose: () => void;
    item: TugasItem | null;
}

export function GroupGradingForm({ isOpen, onClose, item }: GroupGradingFormProps) {
    const [grades, setGrades] = useState<Record<number, number>>({});
    const [dirtyGroups, setDirtyGroups] = useState<Set<number>>(new Set());
    const [expandedGroups, setExpandedGroups] = useState<Set<number>>(new Set());
    const updateMutation = useUpdateTugasKelompok();
    const { data: groupData, isLoading: groupsLoading } = useDosenTugasKelompok({
        id_bloktugas: item?.idBloktugas,
    });

    // Initialize grades when group data loads
    useEffect(() => {
        if (groupData?.data) {
            const initialGrades: Record<number, number> = {};
            groupData.data.forEach((group) => {
                initialGrades[group.idKelompok] = group.nilai;
            });
            setGrades(initialGrades);
        }
    }, [groupData?.data]);

    const handleGradeChange = (groupId: number, value: number) => {
        const clampedValue = Math.max(0, Math.min(100, value));
        setGrades((prev) => ({ ...prev, [groupId]: clampedValue }));
        setDirtyGroups((prev) => new Set([...prev, groupId]));
    };

    const handleSave = async (groupId: number) => {
        const grade = grades[groupId];
        if (grade === undefined || !item) return;

        try {
            await updateMutation.mutateAsync({
                id: groupId,
                body: {
                    id_bloktugas: item.idBloktugas,
                    id_kelompok: groupId,
                    nilai: grade,
                },
            });
            setDirtyGroups((prev) => {
                const newSet = new Set(prev);
                newSet.delete(groupId);
                return newSet;
            });
        } catch (error) {
            console.error("Failed to save grade:", error);
        }
    };

    const handleSaveAll = async () => {
        if (!item) return;

        try {
            await Promise.all(
                Array.from(dirtyGroups).map((groupId) =>
                    updateMutation.mutateAsync({
                        id: groupId,
                        body: {
                            id_bloktugas: item.idBloktugas,
                            id_kelompok: groupId,
                            nilai: grades[groupId] || 0,
                        },
                    })
                )
            );
            setDirtyGroups(new Set());
        } catch (error) {
            console.error("Failed to save all grades:", error);
        }
    };

    const toggleGroupExpansion = (groupId: number) => {
        setExpandedGroups((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(groupId)) {
                newSet.delete(groupId);
            } else {
                newSet.add(groupId);
            }
            return newSet;
        });
    };

    const formatDate = (dateStr?: string) => {
        if (!dateStr) return "-";
        const date = new Date(dateStr);
        return date.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const formatTime = (timeStr?: string) => {
        if (!timeStr) return "-";
        return timeStr.substring(0, 5);
    };

    if (!item) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
                <DialogHeader>
                    <div className="flex items-center justify-between">
                        <DialogTitle className="text-xl font-bold text-slate-800">
                            Penilaian Tugas Kelompok
                        </DialogTitle>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={onClose}
                            className="h-8 w-8"
                        >
                            <X size={20} />
                        </Button>
                    </div>
                </DialogHeader>

                <div className="overflow-y-auto max-h-[75vh] p-6">
                    {groupsLoading ? (
                        <div className="flex items-center justify-center py-12">
                            <div className="animate-spin h-8 w-8 border-2 border-slate-300 border-t-slate-600 rounded-full" />
                        </div>
                    ) : !groupData?.data || groupData.data.length === 0 ? (
                        <div className="flex flex-col items-center justify-center text-center py-16">
                            <Users size={48} className="text-slate-300 mb-4" />
                            <h3 className="text-base font-semibold text-slate-700 mb-2">
                                Tidak ada kelompok
                            </h3>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {/* Task Info */}
                            <Card className="border-indigo-100 shadow-sm bg-indigo-50/30">
                                <CardContent className="p-4">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2">
                                            <Badge className="bg-indigo-600 text-white">
                                                {item.kodeBlok}
                                            </Badge>
                                            <span className="text-sm font-semibold text-slate-800">
                                                {item.topikKuliah}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-4 text-xs text-slate-600">
                                            <span>{item.kodeKelas}</span>
                                            <span>•</span>
                                            <span>{item.jenisTugas}</span>
                                            <span>•</span>
                                            <span>Batas: {formatDate(item.targetSelesai)} {formatTime(item.jamTargetSelesai)}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Groups List */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-sm font-semibold text-slate-800">
                                        Daftar Kelompok ({groupData.data.length})
                                    </h3>
                                    {dirtyGroups.size > 0 && (
                                        <Badge className="bg-orange-50 text-orange-600 border-none">
                                            {dirtyGroups.size} Belum Disimpan
                                        </Badge>
                                    )}
                                </div>

                                {groupData.data.map((group) => {
                                    const isDirty = dirtyGroups.has(group.idKelompok);
                                    const isExpanded = expandedGroups.has(group.idKelompok);
                                    const grade = grades[group.idKelompok];

                                    return (
                                        <Card
                                            key={group.idKelompok}
                                            className={`border ${
                                                isDirty
                                                    ? "border-orange-300 shadow-sm"
                                                    : "border-slate-100"
                                            }`}
                                        >
                                            {/* Group Header */}
                                            <CardContent className="p-4">
                                                <div className="flex items-center gap-4">
                                                    {/* Group Icon */}
                                                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
                                                        <Users size={24} className="text-purple-600" />
                                                    </div>

                                                    {/* Group Info */}
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <p className="text-sm font-semibold text-slate-800">
                                                                {group.namaKelompok}
                                                            </p>
                                                            <Badge className="bg-purple-50 text-purple-600 border-none text-[10px]">
                                                                {group.anggota.length} Anggota
                                                            </Badge>
                                                        </div>
                                                    </div>

                                                    {/* Grade Input */}
                                                    <div className="flex items-center gap-2 shrink-0">
                                                        {isDirty && (
                                                            <AlertCircle size={16} className="text-orange-500" />
                                                        )}
                                                        <div className="w-24">
                                                            <Label className="text-[10px] text-slate-600">
                                                                Nilai
                                                            </Label>
                                                            <Input
                                                                type="number"
                                                                min="0"
                                                                max="100"
                                                                value={grade}
                                                                onChange={(e) =>
                                                                    handleGradeChange(
                                                                        group.idKelompok,
                                                                        parseFloat(e.target.value) || 0
                                                                    )
                                                                }
                                                                className="text-sm"
                                                            />
                                                        </div>
                                                        <Button
                                                            size="icon"
                                                            variant="ghost"
                                                            onClick={() =>
                                                                toggleGroupExpansion(group.idKelompok)
                                                            }
                                                        >
                                                            {isExpanded ? (
                                                                <ChevronDown size={18} />
                                                            ) : (
                                                                <ChevronRight size={18} />
                                                            )}
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            onClick={() =>
                                                                handleSave(group.idKelompok)
                                                            }
                                                            disabled={
                                                                updateMutation.isPending ||
                                                                !isDirty
                                                            }
                                                            className="bg-green-600 hover:bg-green-700"
                                                        >
                                                            <Save size={14} />
                                                        </Button>
                                                    </div>
                                                </div>

                                                {/* Group Members (expandable) */}
                                                {isExpanded && (
                                                    <div className="mt-4 pt-4 border-t border-slate-100">
                                                        <div className="flex flex-wrap gap-3">
                                                            {group.anggota.map((member) => (
                                                                <div
                                                                    key={member.idMahasiswa}
                                                                    className="flex items-center gap-2 bg-slate-50 p-2 rounded-lg"
                                                                >
                                                                    <Avatar className="h-8 w-8">
                                                                        <AvatarFallback>
                                                                            {member.namaMahasiswa
                                                                                .split(" ")
                                                                                .map((n) => n[0])
                                                                                .join("")
                                                                                .toUpperCase()}
                                                                        </AvatarFallback>
                                                                    </Avatar>
                                                                    <div>
                                                                        <p className="text-xs font-medium text-slate-800">
                                                                            {member.namaMahasiswa}
                                                                        </p>
                                                                        <p className="text-[10px] text-slate-500">
                                                                            {member.nim}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between p-4 border-t border-slate-100">
                    <p className="text-xs text-slate-500">
                        Nilai otomatis tersimpan saat input
                    </p>
                    {dirtyGroups.size > 0 && (
                        <Button
                            onClick={handleSaveAll}
                            disabled={updateMutation.isPending}
                            className="bg-purple-600 hover:bg-purple-700"
                        >
                            {updateMutation.isPending ? (
                                <>
                                    <div className="animate-spin h-4 w-4 border-2 border-white/20 border-t-white rounded-full mr-2" />
                                    Menyimpan...
                                </>
                            ) : (
                                <>
                                    <Save size={16} className="mr-2" />
                                    Simpan Semua ({dirtyGroups.size})
                                </>
                            )}
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
