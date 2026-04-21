"use client";

import * as React from "react";

import {
    BeasiswaPengajuanErrorState,
    BeasiswaPengajuanFilters,
    BeasiswaPengajuanTable,
    BeasiswaStats,
    CreateBeasiswaMandiriModal,
    CreateBeasiswaRegulerModal,
} from "@/features/layanan-beasiswa/components";
import type { BeasiswaPengajuanRow } from "@/features/layanan-beasiswa/components/BeasiswaPengajuanTable";
import { useBeasiswaPengajuanList } from "@/features/layanan-beasiswa/hooks/useBeasiswaPengajuan";
import type { BeasiswaPengajuanItem } from "@/features/layanan-beasiswa/types";
import { GraduationCap } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const STATUS_MAP: Record<string, string> = {
    Approved: "Disetujui",
    Pending: "Menunggu",
    Rejected: "Ditolak",
};

function mapItemToRow(item: BeasiswaPengajuanItem): BeasiswaPengajuanRow {
    let nim = "";
    let nama = "";
    let email = "";
    let approvedByName = "-";

    try {
        const parsed = JSON.parse(item.dataMahasiswa) as {
            nim?: string;
            namaMahasiswa?: string;
            email?: string;
        };
        nim = parsed.nim ?? "";
        nama = parsed.namaMahasiswa ?? "";
        email = parsed.email ?? "";
    } catch {
        // Fallback if parsing fails
    }

    if (item.dataApprovedBy) {
        try {
            const approved = JSON.parse(item.dataApprovedBy) as {
                nama?: string;
            };
            approvedByName = approved.nama ?? item.createdByName ?? "-";
        } catch {
            approvedByName = item.createdByName ?? "-";
        }
    }

    const tanggal = new Date(item.createdAt).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    const approvedAtFormatted = item.approvedAt
        ? new Date(item.approvedAt).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
              year: "numeric",
          })
        : null;

    return {
        id: item.id,
        nim,
        nama,
        email,
        beasiswa: item.namaBeasiswa,
        penyelenggara: item.penyelenggara,
        tipe: item.tipeBeasiswa,
        periode: item.periode,
        tahunAkademik: item.tahunAkademik,
        status: STATUS_MAP[item.status] ?? item.status,
        linkLampiran: item.linkLampiran || null,
        approvedByName,
        approvedAt: approvedAtFormatted,
        tanggal,
        alasanPenolakan: item.alasanPenolakan,
    };
}

export default function BeasiswaPage() {
    const [currentPage, setCurrentPage] = React.useState(1);
    const [isFilterOpen, setIsFilterOpen] = React.useState(false);

    const limit = 10;

    const { data, isLoading, isError, error } = useBeasiswaPengajuanList({
        page: currentPage,
        limit,
    });

    const rows = React.useMemo(
        () => (data?.data ?? []).map(mapItemToRow),
        [data?.data]
    );
    const total = data?.total ?? 0;
    const totalPage = data?.totalPage ?? 1;

    if (isError) {
        return <BeasiswaPengajuanErrorState error={error} />;
    }

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Beasiswa
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <GraduationCap size={12} />
                                Portal Layanan
                            </span>
                        </h1>
                        <p className="text-sm font-medium text-slate-400 mt-1">
                            Kelola dan pantau data pengajuan beasiswa
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <Button
                            asChild
                            variant="outline"
                            className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
                        >
                            <Link href="/layanan/beasiswa-reguler">
                                Daftar Beasiswa Reguler
                            </Link>
                        </Button>

                        <CreateBeasiswaRegulerModal />
                        <CreateBeasiswaMandiriModal />
                    </div>
                </div>

                <div className="space-y-4 mt-0">
                    <BeasiswaStats />

                    <BeasiswaPengajuanFilters
                        isFilterOpen={isFilterOpen}
                        onFilterOpenChange={setIsFilterOpen}
                    />

                    <BeasiswaPengajuanTable
                        rows={rows}
                        currentPage={currentPage}
                        limit={limit}
                        total={total}
                        totalPage={totalPage}
                        onPageChange={setCurrentPage}
                        isLoading={isLoading}
                    />
                </div>
            </div>
        </div>
    );
}