"use client";

import * as React from "react";
import { Star, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Lecturer {
  id: string;
  name: string;
  title: string;
  department: string;
  activeCourses: number;
  totalCredits: number;
  rating: number;
  avatar: string;
  status: string;
}

export function LecturerCard({ lecturer }: { lecturer: Lecturer }) {
  return (
    <Card className="group rounded-[28px] border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 bg-white cursor-pointer overflow-hidden relative">
      <CardContent className="p-4 flex flex-col h-full gap-4">
        {/* Header Section */}
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 shadow-sm transition-transform duration-500 group-hover:scale-110">
              <img
                src={lecturer.avatar}
                alt={lecturer.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className={cn(
                "absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm",
                lecturer.status === "Active"
                  ? "bg-emerald-500"
                  : "bg-amber-500",
              )}
            />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-black text-xs text-slate-800 tracking-tight leading-none truncate group-hover:text-indigo-600 transition-colors">
              {lecturer.name}
            </h3>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1.5 truncate">
              {lecturer.title}
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-end gap-1.5">
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-lg bg-amber-50 border border-amber-100/50 text-amber-600">
              <Star size={10} fill="currentColor" />
              <span className="text-[10px] font-black">{lecturer.rating}</span>
            </div>
          </div>
        </div>

        {/* Data Grid */}
        <div className="grid grid-cols-2 gap-2">
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100/50 flex items-center gap-2.5 group/stat justify-center">
            <div className="min-w-0 text-center">
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                Mata Kuliah
              </p>
              <p className="text-xs font-black text-slate-700 leading-none">
                {lecturer.activeCourses}
              </p>
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100/50 flex items-center gap-2.5 group/stat justify-center">
            <div className="min-w-0 text-center">
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
                SKS
              </p>
              <p className="text-xs font-black text-slate-700 leading-none">
                {lecturer.totalCredits}
              </p>
            </div>
          </div>
        </div>

        {/* Department Info */}
        <div className="flex items-center gap-2 px-1 text-[10px] font-bold text-slate-400">
          <div className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
          <span className="truncate uppercase tracking-wider">
            {lecturer.department}
          </span>
        </div>

        {/* Footer Actions */}
        <div className="mt-auto pt-3 border-t border-slate-50 flex items-center justify-between">
          <Badge
            variant="secondary"
            className={cn(
              "text-[9px] font-black uppercase tracking-widest py-0.5 px-2 rounded-lg border-none shadow-xs",
              lecturer.status === "Active"
                ? "bg-emerald-50 text-emerald-600"
                : "bg-amber-50 text-amber-600",
            )}
          >
            {lecturer.status}
          </Badge>
          <Button
            variant="ghost"
            className="h-8 px-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest gap-2 hover:bg-indigo-50 rounded-lg"
          >
            Kelola
            <ChevronRight size={14} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
