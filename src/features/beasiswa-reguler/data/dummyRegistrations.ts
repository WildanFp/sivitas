import type { BeasiswaRegulerRegistrationDetail, BeasiswaRegistrationStatus, MahasiswaSnapshot } from "../types";

function createMahasiswaSnapshot(params: {
    idMahasiswa: number;
    namaMahasiswa: string;
    nim: string;
    jenisKelamin: "Laki-laki" | "Perempuan";
    tanggalLahir: string;
    tempatLahir: string;
    email: string;
    noTlp1: string;
    ipk: number;
    sks: number;
    semester: number;
    tahunAkademik: string;
    periode: number;
}): MahasiswaSnapshot {
    return {
        idMahasiswa: params.idMahasiswa,
        namaMahasiswa: params.namaMahasiswa,
        nim: params.nim,
        nisn: "-",
        jenisKelamin: params.jenisKelamin,
        periode: params.periode,
        kewarganegaraan: "Indonesia",
        tempatLahir: params.tempatLahir,
        tanggalLahir: params.tanggalLahir,
        email: params.email,
        noTlp1: params.noTlp1,
        status: 1,
        ipk: params.ipk,
        sks: params.sks,
        semester: params.semester,
        tahunAkademik: params.tahunAkademik,
    };
}

function createRegistration(params: {
    id: string;
    idMahasiswa: string;
    mahasiswa: MahasiswaSnapshot;
    tahunAkademik: string;
    periode: string;
    status: BeasiswaRegistrationStatus;
    namaBeasiswa: string;
    penyelenggara: string;
    masaBeasiswa: string;
    mulaiSemester: string;
    selesaiSemester: string;
    approvedBy: string | null;
    approvedAt: string | null;
    approvedByName: string | null;
    createdAt: string;
    updatedAt: string;
    ipk: string;
    jumlahSks: string;
    alasanPenolakan?: string | null;
}): BeasiswaRegulerRegistrationDetail {
    const approvedBySnapshot = params.approvedByName
        ? JSON.stringify({ nama: params.approvedByName })
        : null;

    return {
        id: params.id,
        idMahasiswa: params.idMahasiswa,
        dataMahasiswa: JSON.stringify(params.mahasiswa),
        periode: params.periode,
        tahunAkademik: params.tahunAkademik,
        tipeBeasiswa: "Reguler",
        status: params.status,
        idBeasiswa: "3",
        approvedBy: params.approvedBy,
        approvedAt: params.approvedAt,
        dataApprovedBy: approvedBySnapshot,
        linkLampiran: "https://storage.example.com/lampiran/720_3.pdf",
        namaBeasiswa: params.namaBeasiswa,
        penyelenggara: params.penyelenggara,
        masaBeasiswa: params.masaBeasiswa,
        mulaiSemester: params.mulaiSemester,
        selesaiSemester: params.selesaiSemester,
        createdBy: "admin_02",
        createdByName: "Siti Aminah",
        updatedBy: "admin_02",
        updatedByName: "Siti Aminah",
        createdAt: params.createdAt,
        updatedAt: params.updatedAt,
        ipk: params.ipk,
        jumlahSks: params.jumlahSks,
        tahun: "2025",
        deskripsi: null,
        alasanPenolakan: params.alasanPenolakan ?? null,
        documents: [
            {
                id: `${params.id}01`,
                idLayananBeasiswa: params.id,
                idDokumenBeasiswa: "5",
                linkLampiran: `https://storage.example.com/beasiswa/3/${params.idMahasiswa}_transkrip.pdf`,
                createdBy: "admin_02",
                createdByName: "Siti Aminah",
                updatedBy: null,
                updatedByName: null,
                createdAt: "2026-02-17T14:59:23.000Z",
                updatedAt: "2026-02-17T14:59:23.000Z",
                namaDokumen: "Transkrip Nilai Terakhir",
            },
            {
                id: `${params.id}02`,
                idLayananBeasiswa: params.id,
                idDokumenBeasiswa: "6",
                linkLampiran: `https://storage.example.com/beasiswa/3/${params.idMahasiswa}_cv.pdf`,
                createdBy: "admin_02",
                createdByName: "Siti Aminah",
                updatedBy: null,
                updatedByName: null,
                createdAt: "2026-02-17T14:59:23.000Z",
                updatedAt: "2026-02-17T14:59:23.000Z",
                namaDokumen: "Resume / CV Kreatif",
            },
        ],
    };
}

export const DUMMY_BEASISWA_REGULER_REGISTRATIONS: BeasiswaRegulerRegistrationDetail[] = [
    createRegistration({
        id: "3",
        idMahasiswa: "720",
        mahasiswa: createMahasiswaSnapshot({
            idMahasiswa: 720,
            namaMahasiswa: "ARAFIUDIN AZANI",
            nim: "G4A024004",
            jenisKelamin: "Laki-laki",
            periode: 2024,
            tempatLahir: "Semarang",
            tanggalLahir: "2002-10-09",
            email: "azaniarafiudin@yahoo.com",
            noTlp1: "081328312114",
            ipk: 3.15,
            sks: 45,
            semester: 3,
            tahunAkademik: "2024/2025",
        }),
        tahunAkademik: "2025/2026",
        periode: "2024",
        status: "Approved",
        namaBeasiswa: "Beasiswa Bank Indonesia",
        penyelenggara: "Bank Indonesia",
        masaBeasiswa: "2 Semester",
        mulaiSemester: "3",
        selesaiSemester: "6",
        approvedBy: "admin_02",
        approvedAt: "2026-02-11 10:30:00",
        approvedByName: "Siti Aminah",
        createdAt: "2026-02-12T08:09:30.000Z",
        updatedAt: "2026-02-12T08:09:30.000Z",
        ipk: "3.15",
        jumlahSks: "45",
    }),
    ...Array.from({ length: 19 }, (_, i) => {
        const idx = i + 1;
        const id = String(idx + 3);
        const isApproved = idx % 3 === 0;
        const isRejected = idx % 5 === 0;
        const status: BeasiswaRegistrationStatus = isRejected
            ? "Rejected"
            : isApproved
              ? "Approved"
              : "Pending";

        const semester = (idx % 8) + 1;
        const sks = Math.min(144, 18 * semester + (idx % 6) * 3);
        const ipk = Math.max(2.75, Math.min(3.95, 2.9 + (idx % 9) * 0.12));

        return createRegistration({
            id,
            idMahasiswa: String(700 + idx),
            mahasiswa: createMahasiswaSnapshot({
                idMahasiswa: 700 + idx,
                namaMahasiswa:
                    idx % 2 === 0
                        ? `Siti Mahasiswa ${idx}`
                        : `Budi Mahasiswa ${idx}`,
                nim: `G4A0240${String(4 + idx).padStart(2, "0")}`,
                jenisKelamin: idx % 2 === 0 ? "Perempuan" : "Laki-laki",
                periode: 2024,
                tempatLahir: idx % 2 === 0 ? "Purwokerto" : "Cilacap",
                tanggalLahir: `200${idx % 4}-0${(idx % 8) + 1}-1${idx % 9}`,
                email:
                    idx % 2 === 0
                        ? `siti${idx}@mhs.unsoed.ac.id`
                        : `budi${idx}@mhs.unsoed.ac.id`,
                noTlp1: `0812${String(30000000 + idx * 173).slice(0, 8)}`,
                ipk: Number(ipk.toFixed(2)),
                sks,
                semester,
                tahunAkademik: "2024/2025",
            }),
            tahunAkademik: "2025/2026",
            periode: "2024",
            status,
            namaBeasiswa:
                idx % 4 === 0
                    ? "Beasiswa Prestasi Akademik"
                    : idx % 4 === 1
                      ? "Beasiswa Bank Indonesia"
                      : idx % 4 === 2
                        ? "Beasiswa Unggulan"
                        : "Beasiswa KIP-K",
            penyelenggara:
                idx % 4 === 0
                    ? "Universitas Jenderal Soedirman"
                    : idx % 4 === 1
                      ? "Bank Indonesia"
                      : idx % 4 === 2
                        ? "Kemendikbudristek"
                        : "Puslapdik",
            masaBeasiswa: idx % 2 === 0 ? "2 Semester" : "1 Semester",
            mulaiSemester: String(Math.max(1, semester - 1)),
            selesaiSemester: String(Math.min(8, semester + 2)),
            approvedBy: status === "Approved" ? "admin_02" : null,
            approvedAt: status === "Approved" ? "2026-02-11 10:30:00" : null,
            approvedByName: status === "Approved" ? "Siti Aminah" : null,
            createdAt: `2026-02-${String((idx % 16) + 1).padStart(2, "0")}T08:09:30.000Z`,
            updatedAt: `2026-02-${String((idx % 16) + 1).padStart(2, "0")}T08:09:30.000Z`,
            ipk: ipk.toFixed(2),
            jumlahSks: String(sks),
            alasanPenolakan:
                status === "Rejected"
                    ? "Dokumen persyaratan belum lengkap atau tidak valid."
                    : null,
        });
    }),
];

