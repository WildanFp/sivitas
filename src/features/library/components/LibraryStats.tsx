import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { libraryStats } from "@/app/library/constants";
import { cn } from "@/lib/utils";

export function LibraryStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {libraryStats.map((stat, index) => {
        const Icon = stat.icon;
        const colorMap: Record<string, string> = {
          indigo: "bg-indigo-50 text-indigo-600 ring-indigo-100",
          blue: "bg-blue-50 text-blue-600 ring-blue-100",
          emerald: "bg-emerald-50 text-emerald-600 ring-emerald-100",
          orange: "bg-orange-50 text-orange-600 ring-orange-100",
        };
        const colorClass =
          colorMap[stat.color] || "bg-slate-50 text-slate-600 ring-slate-100";

        return (
          <Card
            key={index}
            className="border-none shadow-sm ring-1 ring-slate-100/50 rounded-[28px] overflow-hidden group hover:shadow-md transition-all duration-300"
          >
            <CardContent className="p-6 flex items-center gap-4">
              <div
                className={cn(
                  "size-14 rounded-2xl flex items-center justify-center ring-1 transition-transform duration-500 group-hover:scale-110",
                  colorClass,
                )}
              >
                <Icon className="size-7" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">
                  {stat.label}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-slate-800 tracking-tight">
                    {stat.value}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
