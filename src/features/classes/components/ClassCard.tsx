"use client";

import * as React from "react";
import { MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ClassCardProps {
  title: string;
  icon: React.ElementType;
  iconBgColor: string;
  iconColor: string;
  metricValue: string;
  metricLabel: string;
  description: string;
  progressValue: number;
  progressLabel: string;
}

export function ClassCard({
  title,
  icon: Icon,
  iconBgColor,
  iconColor,
  metricValue,
  metricLabel,
  description,
  progressValue,
  progressLabel,
}: ClassCardProps) {
  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm hover:shadow-md transition-all group overflow-hidden bg-white">
      <CardContent className="p-5 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={cn(
                "w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0",
                iconBgColor,
                iconColor,
              )}
            >
              <Icon size={18} />
            </div>
            <h3 className="text-sm font-semibold text-slate-600 truncate">
              {title}
            </h3>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-slate-300 hover:text-slate-600 transition-colors shrink-0"
          >
            <MoreHorizontal size={18} />
          </Button>
        </div>

        {/* Metric Section */}
        <div className="flex items-end gap-3">
          <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
            {metricValue}
          </span>
          <div className="px-2 py-1 bg-teal-50 text-teal-600 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5">
            <span className="text-[8px] font-bold">↑</span>
            {metricLabel}
          </div>
        </div>

        {/* Description */}
        <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Footer - Progress Bar */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
            <div
              className="h-full bg-blue-500 transition-all duration-1000 ease-out"
              style={{
                width: `${progressValue}%`,
                backgroundImage:
                  "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
              }}
            />
          </div>
          <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
            {progressLabel}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
