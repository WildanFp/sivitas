"use client";

import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { DraggableSubjectCard } from "./DraggableSubjectCard";
import { cn } from "@/lib/utils";

interface Subject {
  id: string;
  code: string;
  name: string;
  teacher: string;
  sks: number;
  day: string;
  time: string;
  group: string;
  room: string;
}

interface DroppableColumnProps {
  id: string;
  items: Subject[];
  title: string;
  description?: string;
  className?: string;
  isCompact?: boolean;
  gridCols?: number;
}

export function DroppableColumn({
  id,
  items,
  title,
  description,
  className,
  isCompact,
  gridCols = 1,
}: DroppableColumnProps) {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div className={cn("flex flex-col h-full", className)}>
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-lg font-black text-slate-800 tracking-tight">
            {title}
          </h3>
          <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded-lg text-[10px] font-black tabular-nums">
            {items.length}
          </span>
        </div>
        {description && (
          <p className="text-xs font-medium text-slate-400">{description}</p>
        )}
      </div>

      <div
        ref={setNodeRef}
        className={cn(
          "flex-1 rounded-2xl border-2 border-dashed border-slate-100 bg-slate-50/50 p-4 min-h-[500px] transition-colors",
          "group-hover:border-indigo-200 group-hover:bg-indigo-50/30",
        )}
      >
        <SortableContext
          id={id}
          items={items.map((item) => item.id)}
          strategy={verticalListSortingStrategy}
        >
          <div
            className={cn(
              "grid gap-3 transition-all duration-300",
              gridCols === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2",
            )}
          >
            {items.map((item) => (
              <DraggableSubjectCard
                key={item.id}
                subject={item}
                isCompact={isCompact}
              />
            ))}
            {items.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 col-span-full">
                <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-300 mb-4 animate-pulse">
                  <Plus size={28} />
                </div>
                <p className="text-sm font-bold text-slate-500 mb-1">
                  {id === "chosen" ? "Belum ada mata kuliah dipilih" : "Tidak ada mata kuliah tersedia"}
                </p>
                <p className="text-xs font-medium text-slate-400">
                  {id === "chosen" ? "Tarik mata kuliah ke sini untuk mendaftar" : "Coba ubah filter atau sync data"}
                </p>
              </div>
            )}
          </div>
        </SortableContext>
      </div>
    </div>
  );
}

import { Plus } from "lucide-react";
