import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

type BeasiswaRegulerPaginationProps = {
    currentPage: number;
    limit: number;
    total: number;
    totalPage: number;
    onPageChange: (page: number) => void;
};

export function BeasiswaRegulerPagination({
    currentPage,
    limit,
    total,
    totalPage,
    onPageChange,
}: BeasiswaRegulerPaginationProps) {
    return (
        <div className="flex items-center justify-between p-4 border-t border-slate-100 bg-slate-50/30">
            <p className="text-sm text-slate-500 font-medium">
                Menampilkan{" "}
                <span className="font-bold text-slate-700">
                    {Math.min((currentPage - 1) * limit + 1, total)}
                </span>{" "}
                -{" "}
                <span className="font-bold text-slate-700">
                    {Math.min(currentPage * limit, total)}
                </span>{" "}
                dari{" "}
                <span className="font-bold text-slate-700">{total}</span> data
            </p>
            <div className="flex items-center gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
                >
                    <ChevronLeft size={14} />
                    Sebelumnya
                </Button>
                <div className="flex items-center gap-1">
                    <span className="text-sm font-semibold text-slate-600 px-2">
                        Halaman {currentPage} dari {totalPage}
                    </span>
                </div>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                        onPageChange(Math.min(totalPage, currentPage + 1))
                    }
                    disabled={currentPage === totalPage}
                    className="rounded-lg font-bold text-xs gap-1 disabled:opacity-50"
                >
                    Berikutnya
                    <ChevronRight size={14} />
                </Button>
            </div>
        </div>
    );
}

