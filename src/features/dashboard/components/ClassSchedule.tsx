"use client";

import * as React from "react";
import { MoreHorizontal, MoveDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const teachers = [
  {
    name: "Dr. Sarah Chen",
    role: "Matematika",
    status: "Tersedia",
    variant: "bg-green-50 text-green-600 border-none",
  },
  {
    name: "Prof. James Wilson",
    role: "Ilmu Komputer",
    status: "Sedang Mengajar",
    variant: "bg-red-50 text-red-600 border-none",
  },
  {
    name: "Elena Rodriguez",
    role: "Desain Digital",
    status: "Tersedia",
    variant: "bg-green-50 text-green-600 border-none",
  },
];

export function ClassSchedule() {
  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm h-full flex flex-col bg-white overflow-hidden">
      <CardHeader className="p-6 pb-0 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight">
          Jadwal Pengajar
        </CardTitle>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-slate-300 hover:text-slate-600"
        >
          <MoreHorizontal size={20} />
        </Button>
      </CardHeader>

      <CardContent className="p-6 flex-1 flex flex-col">
        <div className="flex justify-around items-center mb-5 pb-5 pt-5 border-b border-slate-50 border rounded-xl shadow-sm">
          <div className="text-center space-y-2">
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
              Tersedia
            </p>
            <p className="text-xl font-black text-slate-800 tracking-tighter">
              51{" "}
              <span className="text-xs font-semibold text-slate-400">
                Total
              </span>
            </p>
          </div>
          <div className="text-center space-y-2">
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
              Tidak Tersedia
            </p>
            <p className="text-xl font-black text-slate-800 tracking-tighter">
              23{" "}
              <span className="text-xs font-semibold text-slate-400">
                Total
              </span>
            </p>
          </div>
          <div className="text-center space-y-2">
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
              Cuti
            </p>
            <p className="text-xl font-black text-slate-800 tracking-tighter">
              09{" "}
              <span className="text-xs font-semibold text-slate-400">
                Total
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-8">
          <p className="text-[10px] font-semibold text-slate-800 uppercase tracking-widest">
            Daftar Pengajar
          </p>
          <MoveDown size={14} className="text-slate-400" />
        </div>

        <div className="space-y-8 flex-1 overflow-y-auto pr-2">
          {teachers.map((teacher, i) => (
            <div
              key={i}
              className="flex items-center justify-between group animate-in fade-in slide-in-from-bottom-2 duration-500"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-4">
                <Avatar className="h-10 w-10 rounded-xl border-2 border-white ring-1 ring-slate-100 shadow-sm transition-transform group-hover:scale-105">
                  <AvatarImage
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${teacher.name}`}
                  />
                  <AvatarFallback>
                    {teacher.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-800 tracking-tight leading-none">
                    {teacher.name}
                  </p>
                  <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                    {teacher.role}
                  </p>
                </div>
              </div>
              <Badge
                className={cn(
                  "text-[9px] px-2.5 py-1 rounded-lg tracking-wider",
                  teacher.variant,
                )}
              >
                {teacher.status === "Available"
                  ? "Tersedia"
                  : teacher.status === "In Class"
                    ? "Sedang Mengajar"
                    : teacher.status === "Leave"
                      ? "Cuti"
                      : teacher.status}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
