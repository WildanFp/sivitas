"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { supervisionStats } from "@/app/thesis-supervision/constants";
import { cn } from "@/lib/utils";
import {
  Clock,
  PenTool,
  CheckCircle,
  Users,
  MoreHorizontal,
} from "lucide-react";

const iconMap = {
  Clock: Clock,
  PenTool: PenTool,
  CheckCircle: CheckCircle,
  Users: Users,
};

export function SupervisionStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {supervisionStats.map((stat, i) => {
        const Icon = iconMap[stat.icon as keyof typeof iconMap];
        return (
          <Card
            key={i}
            className="rounded-2xl border-slate-100 shadow-sm transition-all group overflow-hidden bg-white hover:shadow-md"
          >
            <CardContent className="p-5 space-y-5">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={cn(
                      "w-9 h-9 rounded-xl flex items-center justify-center shadow-inner shrink-0",
                      stat.lightColor,
                      stat.iconColor,
                    )}
                  >
                    {Icon && <Icon size={18} />}
                  </div>
                  <h3 className="text-sm font-semibold text-slate-600 truncate">
                    {stat.label}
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
                  {stat.value}
                </span>
                <div
                  className={cn(
                    "px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center gap-1 mb-0.5",
                    stat.lightColor,
                    stat.iconColor,
                  )}
                >
                  <span className="text-[8px] font-bold">↑</span>
                  {stat.metricLabel}
                </div>
              </div>

              {/* Description */}
              <p className="text-[11px] font-medium text-slate-400 leading-relaxed line-clamp-2">
                {stat.description}
              </p>

              {/* Footer - Progress Bar */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
                  <div
                    className={cn(
                      "h-full transition-all duration-1000 ease-out",
                      stat.color.replace("bg-", "bg-"),
                    )}
                    style={{
                      width: `${stat.progressValue}%`,
                      backgroundImage:
                        "repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)",
                    }}
                  />
                </div>
                <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
                  {stat.progressLabel}
                </span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
