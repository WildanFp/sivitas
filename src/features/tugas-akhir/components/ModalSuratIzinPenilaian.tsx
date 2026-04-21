"use client";

import * as React from "react";
import { jsPDF } from "jspdf";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import type { TugasAkhirJudul } from "../types";
import type { DosenOption } from "../services/tugasAkhirService";

function formatDateId(date: Date): string {
    return new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(date);
}

export function ModalSuratIzinPenilaian({
    open,
    onOpenChange,
    thesis,
    dosenList,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    thesis: TugasAkhirJudul | null;
    dosenList: DosenOption[];
}) {
    const { user } = useAuth();
    const [nomor, setNomor] = React.useState("");
    const [hal, setHal] = React.useState("Data Penelitian");
    const [ythNama, setYthNama] = React.useState("Direktur");
    const [ythInstansi, setYthInstansi] = React.useState("RSUD Prof. Dr. Margono Soekarjo");
    const [ythKota, setYthKota] = React.useState("Purwokerto");
    const [tembusan, setTembusan] = React.useState("- Kepala Rekam Medik");

    React.useEffect(() => {
        if (open) {
            const year = new Date().getFullYear();
            setNomor((p) => p || `B/489/UN23.11/PT.00/${year}`);
        }
    }, [open]);

    const studentName = user?.name ?? "Nama Mahasiswa";
    const studentNim = (user as { nim?: string })?.nim ?? "-";
    const title = thesis?.judul ?? "";
    const specialization = thesis?.konsentrasi ?? "";
    const pembimbing1Name = thesis?.namaPembimbing1 ?? "-";
    const pembimbing2Name = thesis?.namaPembimbing2 ?? "-";

    const handleDownloadPdf = () => {
        if (!thesis) return;
        try {
            const doc = new jsPDF({ unit: "pt", format: "a4" });
            const pageWidth = doc.internal.pageSize.getWidth();
            const marginX = 60;
            const left = marginX;
            const right = pageWidth - marginX;
            const centerX = pageWidth / 2;

            doc.setFont("helvetica", "bold");
            doc.setFontSize(11);
            doc.text("KEMENTERIAN PENDIDIKAN TINGGI, SAINS, DAN TEKNOLOGI", centerX, 54, { align: "center" });
            doc.text("UNIVERSITAS JENDERAL SOEDIRMAN", centerX, 70, { align: "center" });
            doc.text("FAKULTAS KEDOKTERAN", centerX, 86, { align: "center" });
            doc.setFont("helvetica", "normal");
            doc.setFontSize(10);
            doc.text("Jalan Dr. Gumbreg No. 1 Mersi Purwokerto Timur 53112", centerX, 106, { align: "center" });
            doc.text("Telepon (0281) 622022    Fax. (0281) 624990", centerX, 122, { align: "center" });
            doc.text("Laman: http://fk.unsoed.ac.id    E-mail: fk@unsoed.ac.id", centerX, 138, { align: "center" });
            doc.setLineWidth(0.8);
            doc.line(marginX, 154, pageWidth - marginX, 154);

            let y = 190;
            doc.text(`Purwokerto, ${formatDateId(new Date())}`, right, y, { align: "right" });

            const labelX = left;
            const colonX = labelX + 70;
            const valueX = colonX + 10;

            y += 22;
            doc.text("Nomor", labelX, y);
            doc.text(":", colonX, y);
            doc.text(nomor || `B/489/UN23.11/PT.00/${new Date().getFullYear()}`, valueX, y);

            y += 16;
            doc.text("Hal", labelX, y);
            doc.text(":", colonX, y);
            doc.text(hal || "Data Penelitian", valueX, y);

            y += 30;
            doc.text(`Yth. ${ythNama}`, left, y);
            y += 16;
            doc.text(ythInstansi, left, y);
            y += 16;
            doc.text(ythKota, left, y);

            y += 28;
            const introText =
                "Sehubungan dengan kegiatan tugas akhir mahasiswa Fakultas Kedokteran Unsoed, maka dengan ini kami mohon berkenan mengizinkan mahasiswa berikut ini untuk penelitian skripsi atas nama:";
            const introLines = doc.splitTextToSize(introText, pageWidth - marginX * 2) as string[];
            (Array.isArray(introLines) ? introLines : [introLines]).forEach((line: string) => {
                doc.text(line, left, y);
                y += 16;
            });

            y += 20;
            const maxValueWidth = pageWidth - valueX - marginX;
            const row = (label: string, value: string) => {
                doc.text(label, labelX, y);
                doc.text(":", colonX, y);
                const wrapped = doc.splitTextToSize(value || "-", maxValueWidth);
                doc.text(wrapped, valueX, y);
                const lines = Array.isArray(wrapped) ? wrapped.length : 1;
                y += lines > 1 ? lines * 13 : 18;
            };

            row("Nama", studentName);
            row("NIM", studentNim);
            row("Bidang", specialization || "-");
            row("Judul", title || "-");
            row("Pembimbing I", pembimbing1Name);
            row("Pembimbing II", pembimbing2Name);

            y += 20;
            const closingText =
                "Demikian permohonan ini kami sampaikan, atas perhatian dan terkabulnya hal tersebut kami ucapkan terima kasih.";
            const closingLines = doc.splitTextToSize(closingText, pageWidth - marginX * 2) as string[];
            (Array.isArray(closingLines) ? closingLines : [closingLines]).forEach((line: string) => {
                doc.text(line, left, y);
                y += 16;
            });

            const signBaseY = y + 40;
            doc.text("Dekan,", right, signBaseY, { align: "right" });
            const signNameY = signBaseY + 90;
            doc.setFont("helvetica", "bold");
            doc.text("(Nama Dekan)", right, signNameY, { align: "right" });
            doc.setFont("helvetica", "normal");
            doc.text("NIP -", right, signNameY + 14, { align: "right" });

            const tembusanY = signNameY + 30;
            doc.text("Tembusan:", left, tembusanY);
            const rawLines = (tembusan || "")
                .split("\n")
                .map((l) => l.trim())
                .filter((l) => l.length > 0);
            const linesToPrint = rawLines.length > 0 ? rawLines : ["- Kepala Rekam Medik"];
            let ty = tembusanY + 16;
            linesToPrint.forEach((line) => {
                const clean = line.replace(/^-+\s*/, "");
                doc.text(`- ${clean}`, left + 20, ty);
                ty += 14;
            });

            const safeNim = String(studentNim || "").replace(/[^\dA-Za-z]/g, "");
            doc.save(`Surat_Permohonan_Ijin_Penelitian_${safeNim || "Mahasiswa"}.pdf`);
        } catch (e) {
            console.error("Failed to generate PDF", e);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Surat Izin Penilaian</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="nomor">Nomor</Label>
                            <Input
                                id="nomor"
                                value={nomor}
                                onChange={(e) => setNomor(e.target.value)}
                                placeholder="Nomor surat"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="hal">Hal</Label>
                            <Input
                                id="hal"
                                value={hal}
                                onChange={(e) => setHal(e.target.value)}
                                placeholder="Hal surat"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="ythNama">Yth.</Label>
                            <Input
                                id="ythNama"
                                value={ythNama}
                                onChange={(e) => setYthNama(e.target.value)}
                                placeholder="Direktur"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="ythInstansi">Instansi</Label>
                            <Input
                                id="ythInstansi"
                                value={ythInstansi}
                                onChange={(e) => setYthInstansi(e.target.value)}
                                placeholder="RSUD"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="ythKota">Kota</Label>
                            <Input
                                id="ythKota"
                                value={ythKota}
                                onChange={(e) => setYthKota(e.target.value)}
                                placeholder="Purwokerto"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="tembusan">Tembusan</Label>
                        <Textarea
                            id="tembusan"
                            value={tembusan}
                            onChange={(e) => setTembusan(e.target.value)}
                            rows={3}
                            placeholder="- Kepala Rekam Medik"
                        />
                    </div>
                    <div className="flex justify-end gap-2 pt-4">
                        <Button variant="outline" onClick={() => onOpenChange(false)}>
                            Tutup
                        </Button>
                        <Button onClick={handleDownloadPdf} disabled={!thesis}>
                            Unduh PDF
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
