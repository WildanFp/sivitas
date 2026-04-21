"use client";

import * as React from "react";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
    PaginationEllipsis,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";

interface KrsPaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    className?: string;
}

export function KrsPagination({
    currentPage,
    totalPages,
    onPageChange,
    className,
}: KrsPaginationProps) {
    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        const showEllipsis = totalPages > 7;

        if (!showEllipsis) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            pages.push(1);

            if (currentPage > 3) {
                pages.push("ellipsis-start");
            }

            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);

            for (let i = start; i <= end; i++) {
                pages.push(i);
            }

            if (currentPage < totalPages - 2) {
                pages.push("ellipsis-end");
            }

            pages.push(totalPages);
        }

        return pages;
    };

    if (totalPages <= 1) return null;

    return (
        <Pagination className={cn("w-full justify-center", className)}>
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious
                        onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
                        className={cn(
                            "gap-1 px-2.5 rounded-xl bg-white border border-slate-100 hover:bg-slate-50 transition-all",
                            currentPage === 1 && "pointer-events-none opacity-50"
                        )}
                    />
                </PaginationItem>

                {getPageNumbers().map((page, index) => {
                    if (typeof page === "string") {
                        return (
                            <PaginationItem key={`${page}-${index}`}>
                                <PaginationEllipsis className="flex size-9 items-center justify-center" />
                            </PaginationItem>
                        );
                    }

                    return (
                        <PaginationItem key={page}>
                            <PaginationLink
                                onClick={() => onPageChange(page)}
                                isActive={page === currentPage}
                                className={cn(
                                    "size-9 rounded-xl transition-all",
                                    page === currentPage
                                        ? "bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700"
                                        : "bg-white border border-slate-100 hover:bg-slate-50 text-slate-600"
                                )}
                            >
                                {page}
                            </PaginationLink>
                        </PaginationItem>
                    );
                })}

                <PaginationItem>
                    <PaginationNext
                        onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
                        className={cn(
                            "gap-1 px-2.5 rounded-xl bg-white border border-slate-100 hover:bg-slate-50 transition-all",
                            currentPage === totalPages && "pointer-events-none opacity-50"
                        )}
                    />
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    );
}
