"use client";

export function JudulCardSkeleton() {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm animate-pulse dark:border-slate-800 dark:bg-slate-900">
            <div className="h-4 w-3/4 bg-slate-200 rounded dark:bg-slate-700" />
            <div className="h-3 w-1/2 bg-slate-200 rounded mt-2 dark:bg-slate-700" />
            <div className="h-5 w-20 bg-slate-200 rounded mt-3 dark:bg-slate-700" />
        </div>
    );
}
