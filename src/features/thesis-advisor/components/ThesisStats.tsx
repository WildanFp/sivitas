"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { thesisStats } from "@/app/thesis-advisor/constants";
import { cn } from "@/lib/utils";
import { BookOpen, UserPlus, GraduationCap, Clock } from "lucide-react";

const iconMap = {
  BookOpen: BookOpen,
  UserPlus: UserPlus,
  GraduationCap: GraduationCap,
  Clock: Clock,
};

export function ThesisStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {thesisStats.map((stat, i) => {
        const Icon = iconMap[stat.icon as keyof typeof iconMap];
        const textColor = stat.color.replace("bg-", "text-");

        return (
          <Card
            key={i}
            className="rounded-[32px] border-slate-100 shadow-sm bg-white overflow-hidden group hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 hover:-translate-y-1"
          >
            <CardContent className="p-6 relative">
              {/* Background Accent */}
              <div
                className={cn(
                  "absolute top-0 right-0 w-24 h-24 blur-[60px] opacity-10 rounded-full -mr-12 -mt-12 transition-all duration-700 group-hover:opacity-20 group-hover:scale-150",
                  stat.color,
                )}
              />

              <div className="flex flex-col gap-4 relative z-10">
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:rotate-6 shadow-sm ring-1 ring-white/10",
                      stat.lightColor,
                      textColor,
                    )}
                  >
                    {Icon && <Icon size={24} />}
                  </div>
                  <div className="h-6 w-px bg-slate-100" />
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-50 border border-slate-100">
                    <div
                      className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        stat.color,
                        "animate-pulse",
                      )}
                    />
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">
                      Aktif
                    </span>
                  </div>
                </div>

                <div className="space-y-0.5">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-tight">
                    {stat.label}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <p className="text-3xl font-black text-slate-800 tracking-tight">
                      {stat.value}
                    </p>
                    {stat.label.includes("Lulus") && (
                      <span className="text-[10px] font-bold text-teal-600">
                        +12%
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
