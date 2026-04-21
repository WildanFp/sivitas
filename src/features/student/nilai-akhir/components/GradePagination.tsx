"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type GradePaginationProps = {
    currentPage: number;
    total: number;
    totalPage: number;
    displayedCount: number;
    onPageChange: (page: number) => void;
};

export function GradePagination({
    currentPage,
    total,
    totalPage,
    displayedCount,
    onPageChange,
}: GradePaginationProps) {
    // Only show pagination if there's more than 1 page
    if (totalPage <= 1) {
        return null;
    }

    return (
        <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">
                Menampilkan {displayedCount} dari {total} data
            </p>
            <div className="flex items-center gap-2">
                <Button
                    variant="outline"
                    size="icon"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="h-9 w-9 border-slate-100 text-slate-400 rounded-xl disabled:opacity-50"
                >
                    <ChevronLeft size={16} />
                </Button>
                {Array.from({ length: totalPage }, (_, i) => i + 1).map((page) => (
                    <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        onClick={() => onPageChange(page)}
                        className={cn(
                            "h-9 w-9 text-xs font-bold rounded-xl",
                            currentPage === page
                                ? "bg-indigo-600 text-white shadow-md shadow-indigo-100"
                                : "border-slate-100 text-slate-600 hover:bg-slate-50",
                        )}
                    >
                        {page}
                    </Button>
                ))}
                <Button
                    variant="outline"
                    size="icon"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPage}
                    className="h-9 w-9 border-slate-100 text-slate-400 rounded-xl disabled:opacity-50"
                >
                    <ChevronRight size={16} />
                </Button>
            </div>
        </div>
    );
}
