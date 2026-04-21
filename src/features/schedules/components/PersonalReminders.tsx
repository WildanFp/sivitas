"use client";

import * as React from "react";
import { CheckSquare, Square, Pin, Plus, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const reminders = [
  {
    id: 1,
    text: "Konsultasi bimbingan Bab 4",
    completed: false,
    category: "Skripsi",
  },
  {
    id: 2,
    text: "Pinjam buku referensi di Perpustakaan",
    completed: true,
    category: "Belajar",
  },
  {
    id: 3,
    text: "Siapkan materi presentasi AI",
    completed: false,
    category: "Tugas",
  },
];

export function PersonalReminders() {
  return (
    <Card className="rounded-[32px] border-slate-100 shadow-sm bg-white overflow-hidden border-none ring-1 ring-slate-100/50">
      <CardHeader className="p-8 pb-4 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
          <Pin size={14} className="text-pink-500" />
          Catatan Personal
        </CardTitle>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-slate-300 rounded-xl hover:text-slate-600"
        >
          <Plus size={18} />
        </Button>
      </CardHeader>
      <CardContent className="p-8 pt-2 space-y-4">
        {reminders.map((item) => (
          <div key={item.id} className="flex items-start gap-3 group">
            <button
              className={cn(
                "mt-0.5 shrink-0 transition-colors",
                item.completed
                  ? "text-emerald-500"
                  : "text-slate-300 hover:text-indigo-400",
              )}
            >
              {item.completed ? (
                <CheckSquare size={18} />
              ) : (
                <Square size={18} />
              )}
            </button>
            <div className="flex-1 min-w-0">
              <p
                className={cn(
                  "text-sm font-medium transition-all",
                  item.completed
                    ? "text-slate-400 line-through"
                    : "text-slate-700",
                )}
              >
                {item.text}
              </p>
              <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">
                {item.category}
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreHorizontal size={14} />
            </Button>
          </div>
        ))}

        <div className="pt-2">
          <Button
            variant="ghost"
            className="w-full justify-start h-10 px-0 text-[10px] font-bold text-indigo-500 hover:bg-transparent uppercase tracking-widest gap-2"
          >
            <Plus size={14} />
            Tambah Catatan Baru
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
