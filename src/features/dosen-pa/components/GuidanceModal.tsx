"use client";

import * as React from "react";
import { useState } from "react";
import { X, Calendar, Clock, Save } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useTambahJadwal } from "../hooks/useDosenPa";

import type { JadwalBimbinganItem } from "../types/dosenPa";

interface GuidanceModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultItem?: JadwalBimbinganItem | null;
}

export function GuidanceModal({ isOpen, onClose, defaultItem }: GuidanceModalProps) {
    const isEditMode = !!defaultItem;

    const [idMahasiswa, setIdMahasiswa] = useState(defaultItem?.id_mahasiswa || 0);
    const [tahunAkademik, setTahunAkademik] = useState(
        isEditMode ? String(defaultItem?.tahun_akademik || "") : new Date().getFullYear().toString()
    );
    const [semester, setSemester] = useState(
        isEditMode ? (defaultItem?.semester || 0) : new Date().getMonth() >= 6 ? 1 : 2 // Ganjil/Genap based on month
    );
    const [tanggal, setTanggal] = useState("");
    const [jamMulai, setJamMulai] = useState("");
    const [jamSelesai, setJamSelesai] = useState("");
    const [deskripsi, setDeskripsi] = useState("");

    const addMutation = useTambahJadwal();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await addMutation.mutateAsync({
                id_mahasiswa: idMahasiswa,
                id_dosen: defaultItem?.id_dosen || 0, // Should be passed from context in real app
                tahun_akademik: tahunAkademik,
                semester: semester,
                tanggal_bimbingan: tanggal,
                jam_mulai: jamMulai,
                jam_selesai: jamSelesai,
                deskripsi: deskripsi,
                status: 1, // Default 1=belum bimbingan
            });

            onClose();
        } catch (error) {
            console.error("Failed to add guidance schedule:", error);
        }
    };

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 5 }, (_, i) => (currentYear - i).toString());

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-lg max-h-[90vh] overflow-hidden">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold text-slate-800">
                        {isEditMode ? "Edit Jadwal Bimbingan" : "Tambah Jadwal Bimbingan"}
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="overflow-y-auto max-h-[75vh] p-6 space-y-4">
                    {/* Mahasiswa Selection */}
                    <div className="space-y-2">
                        <Label htmlFor="mahasiswa">
                            Mahasiswa <span className="text-red-500">*</span>
                        </Label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <Input
                                id="mahasiswa"
                                type="number"
                                min="1"
                                placeholder="Masukkan NIM atau ID Mahasiswa"
                                value={idMahasiswa}
                                onChange={(e) =>
                                    setIdMahasiswa(parseInt(e.target.value) || 0)
                                }
                                disabled={isEditMode}
                                required
                            />
                            {isEditMode && (
                                <div className="flex items-center bg-slate-100 p-3 rounded-lg text-sm text-slate-600">
                                    {defaultItem?.nama_mahasiswa || "N/A"} ({defaultItem?.nim || "N/A"})
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Year & Semester */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="tahun">
                                Tahun Akademik <span className="text-red-500">*</span>
                            </Label>
                            <Select value={tahunAkademik} onValueChange={setTahunAkademik}>
                                <SelectTrigger className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {years.map((year) => (
                                        <SelectItem key={year} value={year}>
                                            {year}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="semester">
                                Semester <span className="text-red-500">*</span>
                            </Label>
                            <Select value={semester.toString()} onValueChange={(v) => setSemester(parseInt(v))}>
                                <SelectTrigger className="w-full">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">Ganjil (Semester 1)</SelectItem>
                                    <SelectItem value="2">Genap (Semester 2)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Date */}
                    <div className="space-y-2">
                        <Label htmlFor="tanggal">
                            Tanggal Bimbingan <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="tanggal"
                            type="date"
                            value={tanggal}
                            onChange={(e) => setTanggal(e.target.value)}
                            required
                        />
                    </div>

                    {/* Time */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="jamMulai">
                                Jam Mulai <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="jamMulai"
                                type="time"
                                value={jamMulai}
                                onChange={(e) => setJamMulai(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="jamSelesai">
                                Jam Selesai <span className="text-red-500">*</span>
                            </Label>
                            <Input
                                id="jamSelesai"
                                type="time"
                                value={jamSelesai}
                                onChange={(e) => setJamSelesai(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <Label htmlFor="deskripsi">
                            Deskripsi Bimbingan
                        </Label>
                        <Textarea
                            id="deskripsi"
                            placeholder="Jelaskan tujuan atau topik bimbingan..."
                            value={deskripsi}
                            onChange={(e) => setDeskripsi(e.target.value)}
                            rows={3}
                            className="resize-none"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                        <Button type="button" variant="outline" onClick={onClose}>
                            Batal
                        </Button>
                        <Button
                            type="submit"
                            disabled={addMutation.isPending}
                            className="bg-indigo-600 hover:bg-indigo-700"
                        >
                            {addMutation.isPending ? (
                                <>
                                    <div className="animate-spin h-4 w-4 border-2 border-white/20 border-t-white rounded-full mr-2" />
                                    Menyimpan...
                                </>
                            ) : (
                                <>
                                    <Save size={16} className="mr-2" />
                                    Simpan Jadwal
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
