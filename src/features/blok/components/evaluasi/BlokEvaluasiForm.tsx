"use client";

import { useEffect, useState } from "react";
import { useKomponenEvaluasiList, useUpdateKomponenEvaluasi } from "../../hooks/useBlok";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, AlertCircle, CheckCircle2, Save } from "lucide-react";
import { toast } from "sonner";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { KomponenEvaluasi } from "../../types";

interface BlokEvaluasiFormProps {
    idBlok: number | string;
    onChange?: (list: KomponenEvaluasi[]) => void;
    hideSubmit?: boolean;
}

export function BlokEvaluasiForm({ idBlok, onChange, hideSubmit = false }: BlokEvaluasiFormProps) {
    const { data, isLoading, isError, refetch } = useKomponenEvaluasiList(idBlok);
    const updateMutation = useUpdateKomponenEvaluasi();

    // Local state for editing weights
    const [evaluasiList, setEvaluasiList] = useState<KomponenEvaluasi[]>([]);
    const [isDirty, setIsDirty] = useState(false);

    // Sync local state when data is fetched
    useEffect(() => {
        if (data?.data) {
            setEvaluasiList(data.data);
            setIsDirty(false);
            // Don't call onChange here to avoid triggering parent re-renders that lead back here
        }
    }, [data]); // Only sync when data from API changes

    const handleBobotChange = (index: number, value: string) => {
        // Allow empty string for clearing input, but convert to 0 for validation
        const newValue = value === "" ? 0 : parseFloat(value);

        if (!isNaN(newValue) && newValue >= 0 && newValue <= 100) {
            const updatedList = [...evaluasiList];
            updatedList[index] = { ...updatedList[index], bobot: newValue };
            setEvaluasiList(updatedList);
            setIsDirty(true);
            if (onChange) onChange(updatedList);
        }
    };

    const totalBobot = evaluasiList.reduce((sum, item) => sum + Number(item.bobot || 0), 0);
    const isValid = Math.abs(totalBobot - 100) < 0.1; // Float precision check

    const handleSave = async () => {
        if (!isValid) {
            toast.error("Total bobot harus 100%");
            return;
        }

        try {
            const promises = evaluasiList.map(item =>
                updateMutation.mutateAsync({
                    id: item.idKomponenevaluasi,
                    idBlok: idBlok,
                    payload: {
                        bobot: Number(item.bobot) // Explicitly send as Number
                    }
                })
            );

            await Promise.all(promises);
            toast.success("Komponen evaluasi berhasil disimpan");
            setIsDirty(false);
            refetch();
        } catch (error) {
            toast.error("Gagal menyimpan komponen evaluasi");
            console.error(error);
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            </div>
        );
    }

    if (isError) {
        return (
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>Gagal memuat data komponen evaluasi.</AlertDescription>
            </Alert>
        );
    }

    return (
        <Card className="border-none shadow-none bg-transparent">
            <CardHeader className="px-0 pt-0">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Komponen Evaluasi</CardTitle>
                        <CardDescription>Atur bobot penilaian untuk blok ini. Total bobot harus 100%.</CardDescription>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className={`text-sm font-bold px-3 py-1 rounded-full flex items-center gap-2 ${isValid ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                            {isValid ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                            Total: {parseFloat(totalBobot.toFixed(2))}%
                        </div>
                        {!hideSubmit && (
                            <Button
                                onClick={handleSave}
                                disabled={!isDirty || !isValid || updateMutation.isPending}
                                className="bg-indigo-600 hover:bg-indigo-700"
                            >
                                {updateMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                                Simpan Perubahan
                            </Button>
                        )}
                    </div>
                </div>
            </CardHeader>
            <CardContent className="px-0">
                <div className="rounded-md border border-slate-200 overflow-hidden bg-white">
                    <Table>
                        <TableHeader className="bg-slate-50">
                            <TableRow>
                                <TableHead className="w-[50px] text-center">No</TableHead>
                                <TableHead>Komponen</TableHead>
                                <TableHead className="w-[150px] text-right">Bobot (%)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {evaluasiList.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={3} className="text-center py-8 text-slate-500">
                                        Tidak ada komponen evaluasi ditemukan.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                evaluasiList.map((item, index) => (
                                    <TableRow key={item.idKomponenevaluasi}>
                                        <TableCell className="text-center font-medium bg-slate-50/50">{index + 1}</TableCell>
                                        <TableCell className="font-medium text-slate-700">{item.komponen}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end items-center gap-2">
                                                <Input
                                                    type="number"
                                                    min="0"
                                                    max="100"
                                                    value={item.bobot ?? 0}
                                                    onChange={(e) => handleBobotChange(index, e.target.value)}
                                                    className={`w-20 text-right font-semibold ${item.bobot > 0 ? 'text-slate-900' : 'text-slate-400'}`}
                                                />
                                                <span className="text-slate-400 text-sm">%</span>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>

                {!isValid && (
                    <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3 text-amber-800 text-sm">
                        <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                        <p>Total bobot saat ini {parseFloat(totalBobot.toFixed(2))}%. Mohon sesuaikan hingga mencapai tepat 100% untuk dapat menyimpan data.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
