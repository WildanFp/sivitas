"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { Save, X, User, AlertCircle } from "lucide-react";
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
import { useDosenTugasIndividu, useUpdateTugasIndividu } from "../hooks/useDosenPenilaian";
import type { TugasItem } from "../types/dosenPenilaian";

interface IndividualGradingFormProps {
    isOpen: boolean;
    onClose: () => void;
    item: TugasItem | null;
}

export function IndividualGradingForm({ isOpen, onClose, item }: IndividualGradingFormProps) {
    const [grades, setGrades] = useState<Record<number, number>>({});
    const [dirtyStudents, setDirtyStudents] = useState<Set<number>>(new Set());
    const updateMutation = useUpdateTugasIndividu();
    const { data: studentData, isLoading: studentsLoading } = useDosenTugasIndividu({
        id_bloktugas: item?.idBloktugas,
    });

    // Initialize grades when student data loads
    useEffect(() => {
        if (studentData?.data) {
            const initialGrades: Record<number, number> = {};
            studentData.data.forEach((student) => {
                initialGrades[student.idMahasiswa] = student.nilai;
            });
            setGrades(initialGrades);
        }
    }, [studentData?.data]);

    const handleGradeChange = (studentId: number, value: number) => {
        const clampedValue = Math.max(0, Math.min(100, value));
        setGrades((prev) => ({ ...prev, [studentId]: clampedValue }));
        setDirtyStudents((prev) => new Set([...prev, studentId]));
    };

    const handleSave = async (studentId: number) => {
        const grade = grades[studentId];
        if (grade === undefined || !item) return;

        try {
            await updateMutation.mutateAsync({
                id: studentId,
                body: {
                    id_bloktugas: item.idBloktugas,
                    id_mahasiswa: studentId,
                    nilai: grade,
                },
            });
            setDirtyStudents((prev) => {
                const newSet = new Set(prev);
                newSet.delete(studentId);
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
                Array.from(dirtyStudents).map((studentId) =>
                    updateMutation.mutateAsync({
                        id: studentId,
                        body: {
                            id_bloktugas: item.idBloktugas,
                            id_mahasiswa: studentId,
                            nilai: grades[studentId] || 0,
                        },
                    })
                )
            );
            setDirtyStudents(new Set());
        } catch (error) {
            console.error("Failed to save all grades:", error);
        }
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
                            Penilaian Tugas Individu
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
                    {studentsLoading ? (
                        <div className="flex items-center justify-center py-12">
                            <div className="animate-spin h-8 w-8 border-2 border-slate-300 border-t-slate-600 rounded-full" />
                        </div>
                    ) : !studentData?.data || studentData.data.length === 0 ? (
                        <div className="flex flex-col items-center justify-center text-center py-16">
                            <User size={48} className="text-slate-300 mb-4" />
                            <h3 className="text-base font-semibold text-slate-700 mb-2">
                                Tidak ada mahasiswa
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

                            {/* Students List */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-sm font-semibold text-slate-800">
                                        Daftar Mahasiswa ({studentData.data.length})
                                    </h3>
                                    {dirtyStudents.size > 0 && (
                                        <Badge className="bg-orange-50 text-orange-600 border-none">
                                            {dirtyStudents.size} Belum Disimpan
                                        </Badge>
                                    )}
                                </div>

                                {studentData.data.map((student) => {
                                    const isDirty = dirtyStudents.has(student.idMahasiswa);
                                    const grade = grades[student.idMahasiswa];

                                    return (
                                        <Card
                                            key={student.idMahasiswa}
                                            className={`border ${
                                                isDirty
                                                    ? "border-orange-300 shadow-sm"
                                                    : "border-slate-100"
                                            }`}
                                        >
                                            <CardContent className="p-4">
                                                <div className="flex items-center gap-4">
                                                    {/* Avatar */}
                                                    <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
                                                        <User size={24} className="text-slate-400" />
                                                    </div>

                                                    {/* Student Info */}
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-semibold text-slate-800 truncate">
                                                            {student.namaMahasiswa}
                                                        </p>
                                                        <p className="text-xs text-slate-500">
                                                            {student.nim}
                                                        </p>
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
                                                                        student.idMahasiswa,
                                                                        parseFloat(e.target.value) || 0
                                                                    )
                                                                }
                                                                className="text-sm"
                                                            />
                                                        </div>
                                                        <Button
                                                            size="sm"
                                                            onClick={() =>
                                                                handleSave(student.idMahasiswa)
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
                    {dirtyStudents.size > 0 && (
                        <Button
                            onClick={handleSaveAll}
                            disabled={updateMutation.isPending}
                            className="bg-blue-600 hover:bg-blue-700"
                        >
                            {updateMutation.isPending ? (
                                <>
                                    <div className="animate-spin h-4 w-4 border-2 border-white/20 border-t-white rounded-full mr-2" />
                                    Menyimpan...
                                </>
                            ) : (
                                <>
                                    <Save size={16} className="mr-2" />
                                    Simpan Semua ({dirtyStudents.size})
                                </>
                            )}
                        </Button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
