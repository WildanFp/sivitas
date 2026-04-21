import { jsPDF } from "jspdf";
import type { TugasAkhirBimbingan } from "../types";
import type { TugasAkhirJudul } from "../types";

interface GeneratePdfOptions {
    type: "usulan" | "hasil";
    judulList: TugasAkhirJudul[];
    bimbinganList: TugasAkhirBimbingan[];
    studentName: string;
    studentNim: string;
}

function formatDateId(dateStr: string): string {
    try {
        const d = new Date(dateStr);
        return d.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "Asia/Jakarta",
        });
    } catch {
        return dateStr;
    }
}

export function generateKartuKonsultasiPdf({
    type,
    judulList,
    bimbinganList,
    studentName,
    studentNim,
}: GeneratePdfOptions): void {
    const judulByType = judulList.filter((j) => j.jenisSeminar === type);
    const judulIds = new Set(judulByType.map((j) => j.idTugasAkhirJudul));
    const filteredBimbingan = bimbinganList.filter((b) =>
        judulIds.has(b.idJudulTugasAkhir)
    );

    const selectedJudul = judulByType[0] ?? judulList[0];
    const judulText = selectedJudul?.judul ?? "-";
    const p1Name = selectedJudul?.namaPembimbing1 ?? "Pembimbing I";
    const p2Name = selectedJudul?.namaPembimbing2 ?? "Pembimbing II";

    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const marginLeft = 20;
    const maxTableWidth = 170;
    const centerX = 105;

    let y = 20;

    doc.setFont("times", "bold");
    doc.setFontSize(10);
    const formText = "Form 2";
    const formWidth = doc.getTextWidth(formText);
    doc.rect(190 - formWidth - 3, y - 4, formWidth + 6, 8);
    doc.text(formText, 190 - formWidth, y + 1);
    y += 12;

    const mainTitle =
        type === "usulan"
            ? "LEMBAR KONSULTASI PROPOSAL SKRIPSI"
            : "LEMBAR KONSULTASI PENELITIAN DAN SEMINAR HASIL SKRIPSI";
    doc.setFontSize(12);
    doc.text(mainTitle, centerX, y, { align: "center" });
    y += 7;

    doc.setFontSize(11);
    doc.setFont("times", "normal");
    doc.text("JURUSAN KEDOKTERAN", centerX, y, { align: "center" });
    y += 5;
    doc.text("FAKULTAS KEDOKTERAN DAN ILMU ILMU KESEHATAN", centerX, y, {
        align: "center",
    });
    y += 5;
    doc.text("UNIVERSITAS JENDERAL SOEDIRMAN", centerX, y, {
        align: "center",
    });
    y += 12;

    const writeRow = (label: string, value: string) => {
        doc.setFontSize(10);
        doc.text(label, marginLeft, y);
        doc.text(":", marginLeft + 40, y);
        doc.text(value, marginLeft + 45, y);
        y += 6;
    };
    writeRow("Nama", studentName);
    writeRow("NIM", studentNim);
    writeRow("Judul KTI", judulText);
    writeRow("Pembimbing I", p1Name);
    writeRow("Pembimbing II", p2Name);
    y += 4;

    const colWidths = {
        no: 10,
        tanggal: 28,
        dosen: 30,
        materi: 45,
        saran: 52,
    };

    doc.setFont("times", "bold");
    doc.setFontSize(9);
    doc.rect(marginLeft, y, maxTableWidth, 14);
    let hx = marginLeft;
    (["No", "Tanggal", "Dosen", "Materi", "Saran"] as const).forEach((label, i) => {
        const w = Object.values(colWidths)[i]!;
        doc.text(label, hx + w / 2, y + 9, { align: "center" });
        if (i < 4) doc.line(hx + w, y, hx + w, y + 14);
        hx += w;
    });
    y += 14;

    doc.setFont("times", "normal");
    doc.setFontSize(9);
    const targetCount = Math.max(filteredBimbingan.length, 8);
    const lineH = 4;

    for (let i = 0; i < targetCount; i++) {
        const b = filteredBimbingan[i];
        const materi = b?.materi ?? "";
        const saran = b?.saran ?? "";
        const materiLines = (
            doc.splitTextToSize(materi, colWidths.materi - 2) as string | string[]
        ) as string[];
        const saranLines = (
            doc.splitTextToSize(saran, colWidths.saran - 2) as string | string[]
        ) as string[];
        const materiArr = Array.isArray(materiLines) ? materiLines : [materiLines];
        const saranArr = Array.isArray(saranLines) ? saranLines : [saranLines];
        const maxLines = Math.max(materiArr.length, saranArr.length, 1);
        const rowH = Math.max(14, maxLines * lineH + 6);

        if (y + rowH > 275) {
            doc.addPage();
            y = 20;
        }

        doc.rect(marginLeft, y, maxTableWidth, rowH);
        let cx = marginLeft;

        const no = String(i + 1);
        const tgl = b ? formatDateId(b.tanggal) : "";
        const dosen = b?.namaDosen ?? "";

        doc.text(no, cx + colWidths.no / 2, y + rowH / 2 + 1.5, {
            align: "center",
        });
        cx += colWidths.no;
        doc.line(cx, y, cx, y + rowH);

        doc.text(tgl, cx + 2, y + 5, { maxWidth: colWidths.tanggal - 4 });
        cx += colWidths.tanggal;
        doc.line(cx, y, cx, y + rowH);

        doc.text(dosen, cx + 2, y + 5, { maxWidth: colWidths.dosen - 4 });
        cx += colWidths.dosen;
        doc.line(cx, y, cx, y + rowH);

        doc.text(materiArr, cx + 2, y + 5, { maxWidth: colWidths.materi - 4 });
        cx += colWidths.materi;
        doc.line(cx, y, cx, y + rowH);

        doc.text(saranArr, cx + 2, y + 5, { maxWidth: colWidths.saran - 4 });

        y += rowH;
    }

    y += 8;
    doc.setFont("times", "bold");
    doc.setFontSize(11);
    doc.text(
        "Penelitian telah di setujui untuk diseminarkan :",
        marginLeft + 5,
        y
    );
    y += 10;
    doc.setFont("times", "normal");
    doc.setFontSize(11);
    doc.text("Pembimbing I", marginLeft + 5, y);
    doc.text("1. .............................", marginLeft + 85, y);
    y += 8;
    doc.text("Pembimbing II", marginLeft + 5, y);
    doc.text("2. .............................", marginLeft + 130, y);

    const fileName =
        type === "usulan"
            ? "Form-2-Kartu-Konsultasi-Sempro.pdf"
            : "Form-2-Kartu-Konsultasi-Semhas.pdf";
    doc.save(fileName);
}
