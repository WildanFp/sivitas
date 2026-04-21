"use client";

import * as React from "react";
import { useState } from "react";
import { X, Save, Calendar, MessageSquare, XCircle, CheckCircle } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useUpdateStatusBimbingan } from "../hooks/useDosenPa";
import type { JadwalBimbinganItem } from "../types/dosenPa";
import { cn } from "@/lib/utils";

interface GuidanceStatusModalProps {
    isOpen: boolean;
    onClose: () => void;
    item: JadwalBimbinganItem | null;
}

export function GuidanceStatusModal({
    isOpen,
    onClose,
    item,
}: GuidanceStatusModalProps) {
    const [status, setStatus] = useState<"1" | "2" | "3">("1");
    const [solusi, setSolusi] = useState("");
    const [alasanDitolak, setAlasanDitolak] = useState("");

    // Update internal state when item changes
    React.useEffect(() => {
        if (item) {
            setStatus((item.status?.toString() || "1") as "1" | "2" | "3");
            setSolusi(item.solusi || "");
            setAlasanDitolak("");
        }
    }, [item]);

    const updateMutation = useUpdateStatusBimbingan();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await updateMutation.mutateAsync({
                id_jadwal_bimbingan: item?.id_jadwal_bimbingan || 0,
                status: parseInt(status),
                solusi: solusi,
                alasan_ditolak: alasanDitolak,
            });

            onClose();
        } catch (error) {
            console.error("Failed to update guidance status:", error);
        }
    };

    const getStatusInfo = (s: "1" | "2" | "3") => {
        switch (s) {
            case "1":
                return {
                    icon: <CheckCircle size={20} className="text-green-600" />,
                    iconBig: <CheckCircle size={24} className="text-white" />,
                    label: "Terima Jadwal",
                    description: "Setujui bimbingan ini",
                    colorClass: "border-green-500 bg-green-50",
                    iconBg: "bg-green-600",
                };
            case "2":
                return {
                    icon: <XCircle size={20} className="text-red-600" />,
                    iconBig: <XCircle size={24} className="text-white" />,
                    label: "Tolak",
                    description: "Batalkan bimbingan",
                    colorClass: "border-red-500 bg-red-50",
                    iconBg: "bg-red-600",
                };
            case "3":
                return {
                    icon: <Calendar size={20} className="text-blue-600" />,
                    iconBig: <Calendar size={24} className="text-white" />,
                    label: "Selesai",
                    description: "Bimbingan selesai",
                    colorClass: "border-blue-500 bg-blue-50",
                    iconBg: "bg-blue-600",
                };
            default:
                return {
                    icon: null,
                    iconBig: null,
                    label: "-",
                    description: "-",
                    colorClass: "border-slate-200",
                    iconBg: "bg-slate-600",
                };
        }
    };

    const currentStatusInfo = getStatusInfo(status);
    const showSolution = status === "1" || status === "3";
    const showReason = status === "2";

    if (!item) return null;

    const formatDate = (dateStr: string) => {
        try {
            const date = new Date(dateStr);
            return date.toLocaleDateString("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
            });
        } catch (e) {
            return dateStr;
        }
    };

    const formatTime = (timeStr: string) => {
        return timeStr ? timeStr.substring(0, 5) : "";
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl">
                <DialogHeader className="flex flex-row items-center justify-between">
                    <DialogTitle className="text-xl font-bold text-slate-800">
                        Update Status Bimbingan
                    </DialogTitle>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onClose}
                        className="h-8 w-8"
                    >
                        <X size={20} />
                    </Button>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card className="border-slate-100 shadow-sm">
                        <CardContent className="p-4 space-y-4">
                            <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg">
                                <div className="flex-1">
                                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Mahasiswa</p>
                                    <p className="text-sm font-semibold text-slate-800">{item.nama_mahasiswa}</p>
                                    <p className="text-xs text-slate-500">{item.nim}</p>
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <Badge variant="secondary">Sem {item.semester}</Badge>
                                    <Badge variant="outline" className="text-[10px]">{item.tahun_akademik}</Badge>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs text-slate-500 uppercase tracking-wider">Tanggal & Waktu</p>
                                    <p className="text-sm text-slate-800 font-medium">
                                        {formatDate(item.tanggal_bimbingan)}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {formatTime(item.jam_mulai)} - {formatTime(item.jam_selesai)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 uppercase tracking-wider">Status Saat Ini</p>
                                    <div className="flex items-center gap-1.5 mt-1">
                                        {currentStatusInfo.icon}
                                        <span className="text-sm font-bold">{currentStatusInfo.label}</span>
                                    </div>
                                </div>
                            </div>

                            {item.deskripsi && (
                                <div className="p-3 bg-amber-50/50 border border-amber-100 rounded-lg">
                                    <p className="text-[10px] text-amber-600 font-bold uppercase mb-1">Pesan Mahasiswa:</p>
                                    <p className="text-xs text-slate-700 italic">"{item.deskripsi}"</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <div className="space-y-3">
                        <Label className="text-sm font-bold text-slate-700">Pilih Status Baru:</Label>
                        <div className="grid grid-cols-3 gap-3">
                            {(["1", "3", "2"] as const).map((s) => {
                                const info = getStatusInfo(s);
                                return (
                                    <div
                                        key={s}
                                        onClick={() => setStatus(s)}
                                        className={cn(
                                            "flex flex-col items-center p-3 rounded-xl border-2 transition-all cursor-pointer text-center gap-2",
                                            status === s ? info.colorClass : "border-slate-100 bg-white hover:border-slate-200"
                                        )}
                                    >
                                        <div className={cn("p-2 rounded-full", status === s ? info.iconBg : "bg-slate-100")}>
                                            {React.cloneElement(info.iconBig as React.ReactElement<{ className?: string }>, { 
                                                className: cn("h-5 w-5", status === s ? "text-white" : "text-slate-400")
                                            })}
                                        </div>
                                        <div>
                                            <p className={cn("text-xs font-bold", status === s ? "text-slate-900" : "text-slate-600")}>
                                                {info.label}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {showSolution && (
                        <div className="space-y-2">
                            <Label htmlFor="solusi" className="font-bold">Solusi / Catatan Bimbingan</Label>
                            <Textarea
                                id="solusi"
                                placeholder="Masukkan hasil bimbingan atau saran..."
                                value={solusi}
                                onChange={(e) => setSolusi(e.target.value)}
                                rows={3}
                                className="resize-none"
                            />
                        </div>
                    )}

                    {showReason && (
                        <div className="space-y-2">
                            <Label htmlFor="alasan" className="font-bold">Alasan Penolakan <span className="text-red-500">*</span></Label>
                            <Textarea
                                id="alasan"
                                placeholder="Jelaskan mengapa Anda tidak dapat menghadiri bimbingan ini..."
                                value={alasanDitolak}
                                onChange={(e) => setAlasanDitolak(e.target.value)}
                                rows={3}
                                className="resize-none"
                                required
                            />
                        </div>
                    )}

                    <div className="flex justify-end gap-3 pt-4 border-t">
                        <Button type="button" variant="ghost" onClick={onClose}>Batal</Button>
                        <Button 
                            type="submit" 
                            disabled={updateMutation.isPending}
                            className="bg-indigo-600 hover:bg-indigo-700 min-w-[120px]"
                        >
                            {updateMutation.isPending ? "Menyimpan..." : "Simpan Status"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
