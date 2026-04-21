"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { Save, X, FlaskConical, AlertCircle } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
    useDosenPraktikumDetail,
    useUpdatePrepostScore,
    useUpdateLaporanUjian,
} from "../hooks/useDosenPenilaian";
import type { PraktikumItem, PraktikumNilaiIndividu } from "../types/dosenPenilaian";

interface PrePostTestFormProps {
    isOpen: boolean;
    onClose: () => void;
    praktikumId: number | null;
}

export function PrePostTestForm({
    isOpen,
    onClose,
    praktikumId,
}: PrePostTestFormProps) {
    const [activeTab, setActiveTab] = useState<"prepost" | "report">("prepost");
    const [prepostScores, setPrepostScores] = useState<Record<number, { pretest: number; posttest: number }>>({});
    const [reportScores, setReportScores] = useState<Record<number, { laporan: number; ujian: number }>>({});
    const [dirtyPrepost, setDirtyPrepost] = useState<Set<number>>(new Set());
    const [dirtyReport, setDirtyReport] = useState<Set<number>>(new Set());

    const updatePrepostMutation = useUpdatePrepostScore();
    const updateReportMutation = useUpdateLaporanUjian();
    const { data: praktikumDetail, isLoading: detailLoading } =
        useDosenPraktikumDetail(praktikumId || 0);

    // Initialize scores when data loads
    useEffect(() => {
        if (praktikumDetail?.data?.nilai) {
            const initialPrepost: Record<number, { pretest: number; posttest: number }> = {};
            const initialReport: Record<number, { laporan: number; ujian: number }> = {};

            praktikumDetail.data.nilai.forEach((item) => {
                if (item.id_mahasiswa) {
                    initialPrepost[item.id_mahasiswa] = {
                        pretest: item.skor_pretest || 0,
                        posttest: item.skor_posttest || 0,
                    };
                    initialReport[item.id_mahasiswa] = {
                        laporan: item.nilai_laporan || 0,
                        ujian: item.ujian_identifikasi || 0,
                    };
                }
            });

            setPrepostScores(initialPrepost);
            setReportScores(initialReport);
        }
    }, [praktikumDetail?.data]);

    const handlePrepostChange = (
        studentId: number,
        field: "pretest" | "posttest",
        value: number
    ) => {
        const clampedValue = Math.max(0, Math.min(100, value));
        setPrepostScores((prev) => ({
            ...prev,
            [studentId]: {
                ...prev[studentId],
                [field]: clampedValue,
            },
        }));
        setDirtyPrepost((prev) => new Set([...prev, studentId]));
    };

    const handleReportChange = (
        studentId: number,
        field: "laporan" | "ujian",
        value: number
    ) => {
        const clampedValue = Math.max(0, Math.min(100, value));
        setReportScores((prev) => ({
            ...prev,
            [studentId]: {
                ...prev[studentId],
                [field]: clampedValue,
            },
        }));
        setDirtyReport((prev) => new Set([...prev, studentId]));
    };

    const handleSavePrepost = async (studentId: number) => {
        const scores = prepostScores[studentId];
        if (!scores || !praktikumId) return;

        try {
            await updatePrepostMutation.mutateAsync({
                id: studentId,
                body: {
                    skor_pretest: scores.pretest,
                    skor_posttest: scores.posttest,
                },
            });
            setDirtyPrepost((prev) => {
                const newSet = new Set(prev);
                newSet.delete(studentId);
                return newSet;
            });
        } catch (error) {
            console.error("Failed to save pre/post test:", error);
        }
    };

    const handleSaveReport = async (studentId: number) => {
        const scores = reportScores[studentId];
        if (!scores || !praktikumDetail?.data?.id) return;

        try {
            await updateReportMutation.mutateAsync({
                id: praktikumDetail.data.id,
                body: {
                    nilai_laporan: scores.laporan,
                    ujian_identifikasi: scores.ujian,
                    id_jadwal: praktikumDetail.data.id,
                    id_mahasiswa: studentId,
                },
            });
            setDirtyReport((prev) => {
                const newSet = new Set(prev);
                newSet.delete(studentId);
                return newSet;
            });
        } catch (error) {
            console.error("Failed to save report scores:", error);
        }
    };

    if (!praktikumDetail?.data) return null;

    const detail = praktikumDetail.data;
    const students = detail.nilai || [];

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden">
                <DialogHeader>
                    <div className="flex items-center justify-between">
                        <DialogTitle className="text-xl font-bold text-slate-800">
                            Penilaian Praktikum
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

                {detailLoading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin h-8 w-8 border-2 border-slate-300 border-t-slate-600 rounded-full" />
                    </div>
                ) : (
                    <div className="overflow-y-auto max-h-[75vh]">
                        {/* Praktikum Info */}
                        <Card className="m-6 border-indigo-100 shadow-sm bg-indigo-50/30">
                            <CardContent className="p-4">
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <Badge className="bg-indigo-600 text-white">
                                            {detail.kodeBlok}
                                        </Badge>
                                        <span className="text-sm font-semibold text-slate-800">
                                            {detail.topikKuliah}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4 text-xs text-slate-600">
                                        <span>{detail.kodeKelas}</span>
                                        <span>•</span>
                                        <span>Semester {detail.semester}</span>
                                        <span>•</span>
                                        <span>{detail.tahunAkademik}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Scoring Form */}
                        <div className="p-6">
                            <Tabs
                                value={activeTab}
                                onValueChange={(v) => setActiveTab(v as "prepost" | "report")}
                                className="w-full"
                            >
                                <TabsList className="grid w-full grid-cols-2">
                                    <TabsTrigger value="prepost">
                                        Pre-Test & Post-Test
                                    </TabsTrigger>
                                    <TabsTrigger value="report">
                                        Laporan & Ujian Identifikasi
                                    </TabsTrigger>
                                </TabsList>

                                <TabsContent value="prepost" className="mt-4">
                                    {activeTab === "prepost" && (
                                        <PrepostScores
                                            students={students}
                                            scores={prepostScores}
                                            dirty={dirtyPrepost}
                                            onChange={handlePrepostChange}
                                            onSave={handleSavePrepost}
                                            isPending={updatePrepostMutation.isPending}
                                        />
                                    )}
                                </TabsContent>

                                <TabsContent value="report" className="mt-4">
                                    {activeTab === "report" && (
                                        <ReportScores
                                            students={students}
                                            scores={reportScores}
                                            dirty={dirtyReport}
                                            onChange={handleReportChange}
                                            onSave={handleSaveReport}
                                            isPending={updateReportMutation.isPending}
                                        />
                                    )}
                                </TabsContent>
                            </Tabs>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}

interface PrepostScoresProps {
    students: PraktikumNilaiIndividu[];
    scores: Record<number, { pretest: number; posttest: number }>;
    dirty: Set<number>;
    onChange: (studentId: number, field: "pretest" | "posttest", value: number) => void;
    onSave: (studentId: number) => void;
    isPending: boolean;
}

function PrepostScores({
    students,
    scores,
    dirty,
    onChange,
    onSave,
    isPending,
}: PrepostScoresProps) {
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-800">
                    Penilaian Pre-Test & Post-Test
                </h3>
                {dirty.size > 0 && (
                    <Badge className="bg-orange-50 text-orange-600 border-none">
                        {dirty.size} Belum Disimpan
                    </Badge>
                )}
            </div>

            {students.map((student) => {
                const isDirty = dirty.has(student.id_mahasiswa || 0);
                const studentScores = scores[student.id_mahasiswa || 0];

                return (
                    <Card
                        key={student.id_mahasiswa}
                        className={`border ${isDirty ? "border-orange-300 shadow-sm" : "border-slate-100"}`}
                    >
                        <CardContent className="p-4">
                            <div className="flex items-center gap-4 mb-3">
                                <Avatar className="h-10 w-10">
                                    {student.foto ? (
                                        <AvatarFallback>{student.nama_mahasiswa?.substring(0, 2).toUpperCase()}</AvatarFallback>
                                    ) : (
                                        <AvatarFallback>
                                            {student.nama_mahasiswa?.split(" ").map((n) => n[0]).join("").toUpperCase()}
                                        </AvatarFallback>
                                    )}
                                </Avatar>
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-slate-800">
                                        {student.nama_mahasiswa}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {student.nim}
                                    </p>
                                </div>
                                {isDirty && <AlertCircle size={16} className="text-orange-500" />}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label className="text-[10px] text-slate-600 mb-1">
                                        Pre-Test (0-100)
                                    </Label>
                                    <Input
                                        type="number"
                                        min="0"
                                        max="100"
                                        value={studentScores.pretest}
                                        onChange={(e) =>
                                            onChange(
                                                student.id_mahasiswa || 0,
                                                "pretest",
                                                parseFloat(e.target.value) || 0
                                            )
                                        }
                                        className="text-sm"
                                    />
                                </div>
                                <div>
                                    <Label className="text-[10px] text-slate-600 mb-1">
                                        Post-Test (0-100)
                                    </Label>
                                    <Input
                                        type="number"
                                        min="0"
                                        max="100"
                                        value={studentScores.posttest}
                                        onChange={(e) =>
                                            onChange(
                                                student.id_mahasiswa || 0,
                                                "posttest",
                                                parseFloat(e.target.value) || 0
                                            )
                                        }
                                        className="text-sm"
                                    />
                                </div>
                            </div>

                            <Button
                                className="w-full mt-3"
                                size="sm"
                                onClick={() => onSave(student.id_mahasiswa || 0)}
                                disabled={isPending || !isDirty}
                            >
                                {isPending ? "Menyimpan..." : <><Save size={14} className="mr-2" /> Simpan</>}
                            </Button>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}

interface ReportScoresProps {
    students: PraktikumNilaiIndividu[];
    scores: Record<number, { laporan: number; ujian: number }>;
    dirty: Set<number>;
    onChange: (studentId: number, field: "laporan" | "ujian", value: number) => void;
    onSave: (studentId: number) => void;
    isPending: boolean;
}

function ReportScores({
    students,
    scores,
    dirty,
    onChange,
    onSave,
    isPending,
}: ReportScoresProps) {
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-800">
                    Penilaian Laporan & Ujian Identifikasi
                </h3>
                {dirty.size > 0 && (
                    <Badge className="bg-orange-50 text-orange-600 border-none">
                        {dirty.size} Belum Disimpan
                    </Badge>
                )}
            </div>

            {students.map((student) => {
                const isDirty = dirty.has(student.id_mahasiswa || 0);
                const studentScores = scores[student.id_mahasiswa || 0];

                return (
                    <Card
                        key={student.id_mahasiswa}
                        className={`border ${isDirty ? "border-orange-300 shadow-sm" : "border-slate-100"}`}
                    >
                        <CardContent className="p-4">
                            <div className="flex items-center gap-4 mb-3">
                                <Avatar className="h-10 w-10">
                                    {student.foto ? (
                                        <AvatarFallback>{student.nama_mahasiswa?.substring(0, 2).toUpperCase()}</AvatarFallback>
                                    ) : (
                                        <AvatarFallback>
                                            {student.nama_mahasiswa?.split(" ").map((n) => n[0]).join("").toUpperCase()}
                                        </AvatarFallback>
                                    )}
                                </Avatar>
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-slate-800">
                                        {student.nama_mahasiswa}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {student.nim}
                                    </p>
                                </div>
                                {isDirty && <AlertCircle size={16} className="text-orange-500" />}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label className="text-[10px] text-slate-600 mb-1">
                                        Nilai Laporan (0-100)
                                    </Label>
                                    <Input
                                        type="number"
                                        min="0"
                                        max="100"
                                        value={studentScores.laporan}
                                        onChange={(e) =>
                                            onChange(
                                                student.id_mahasiswa || 0,
                                                "laporan",
                                                parseFloat(e.target.value) || 0
                                            )
                                        }
                                        className="text-sm"
                                    />
                                </div>
                                <div>
                                    <Label className="text-[10px] text-slate-600 mb-1">
                                        Ujian Identifikasi (0-100)
                                    </Label>
                                    <Input
                                        type="number"
                                        min="0"
                                        max="100"
                                        value={studentScores.ujian}
                                        onChange={(e) =>
                                            onChange(
                                                student.id_mahasiswa || 0,
                                                "ujian",
                                                parseFloat(e.target.value) || 0
                                            )
                                        }
                                        className="text-sm"
                                    />
                                </div>
                            </div>

                            <Button
                                className="w-full mt-3"
                                size="sm"
                                onClick={() => onSave(student.id_mahasiswa || 0)}
                                disabled={isPending || !isDirty}
                            >
                                {isPending ? "Menyimpan..." : <><Save size={14} className="mr-2" /> Simpan</>}
                            </Button>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
