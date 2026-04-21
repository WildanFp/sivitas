"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export interface KeyValueItem {
    label: string;
    value: React.ReactNode;
}

interface KeyValueGridProps extends React.HTMLAttributes<HTMLDListElement> {
    items: KeyValueItem[];
    columns?: 1 | 2 | 3;
}

export function KeyValueGrid({
    items,
    columns = 2,
    className,
    ...props
}: KeyValueGridProps) {
    const cols =
        columns === 1
            ? "grid-cols-1"
            : columns === 3
              ? "grid-cols-1 md:grid-cols-3"
              : "grid-cols-1 md:grid-cols-2";

    return (
        <dl
            className={cn("grid gap-4", cols, className)}
            {...props}
        >
            {items.map((item) => (
                <div
                    key={item.label}
                    className="rounded-xl border border-slate-100 bg-slate-50/40 p-4 dark:border-slate-800/60 dark:bg-slate-900/30"
                >
                    <dt className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                        {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200 break-words">
                        {item.value}
                    </dd>
                </div>
            ))}
        </dl>
    );
}

