"use client";

import * as React from "react";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import type { PanumInformasiItem } from "../types";

interface TableInformationPanumProps {
    data: PanumInformasiItem[];
    loading: boolean;
}

const formatDate = (dateStr?: string) => {
    if (!dateStr) return "-";
    try {
        return format(new Date(dateStr), "d MMM yyyy", { locale: idLocale });
    } catch {
        return dateStr;
    }
};

export function TableInformationPanum({
    data,
    loading,
}: TableInformationPanumProps) {
    return (
        <>
            <div className="w-full overflow-x-auto rounded-t-lg">
                <table className="w-full text-sm">
                    <thead className="bg-indigo-600 h-14 text-white">
                        <tr>
                            <th className="font-bold p-4 text-left">
                                Nama Kelompok
                            </th>
                            <th className="font-bold p-4 text-center w-[1%]">
                                Tanggal Daftar Coass
                            </th>
                            <th className="font-bold p-4 text-center w-[1%]">
                                Mulai Panum
                            </th>
                            <th className="font-bold p-4 text-center w-[1%]">
                                Selesai Panum
                            </th>
                            <th className="font-bold p-4 text-center w-[1%]">
                                Catatan penilaian
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            Array.from({ length: 3 }).map((_, i) => (
                                <tr
                                    key={i}
                                    className="border-b border-slate-200 even:bg-slate-50"
                                >
                                    <td colSpan={5} className="p-4">
                                        <div className="h-4 bg-slate-200 animate-pulse rounded" />
                                    </td>
                                </tr>
                            ))
                        ) : (
                            data.map((row, i) => (
                                <tr
                                    key={i}
                                    className="border-b border-slate-200 even:bg-slate-50"
                                >
                                    <td className="p-4">
                                        {row.namaKelompokPanum ?? "-"}
                                    </td>
                                    <td className="p-4 text-center">
                                        {formatDate(row.tanggalDaftar)}
                                    </td>
                                    <td className="p-4 text-center">
                                        {formatDate(row.tanggalMulaiPanum)}
                                    </td>
                                    <td className="p-4 text-center">
                                        {formatDate(row.tanggalSelesaiPanum)}
                                    </td>
                                    <td className="p-4 text-center">
                                        {row.nilaiPanum ?? "-"}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            {!loading && data.length === 0 && (
                <div className="flex flex-col items-center justify-center py-16">
                    <p className="font-bold text-xl text-slate-500">
                        Data panum kosong
                    </p>
                </div>
            )}
        </>
    );
}
