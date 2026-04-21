"use client";

import * as React from "react";
import {
  MoreHorizontal,
  Calendar,
  Pi,
  Beaker,
  BookOpen,
  Palette,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const assignments = [
  {
    name: "Kuis Matematika",
    role: "Aljabar Linear",
    time: "Batas Waktu: 14:00",
    date: "Besok",
    icon: Pi,
    color: "bg-blue-50 text-blue-500",
  },
  {
    name: "Lab Sains",
    role: "Fisika",
    time: "Batas Waktu: 17:00",
    date: "Hari Ini",
    icon: Beaker,
    color: "bg-teal-50 text-teal-500",
  },
  {
    name: "Draf Esai",
    role: "Sastra",
    time: "Batas Waktu: 23:59",
    date: "22 Jan",
    icon: BookOpen,
    color: "bg-purple-50 text-purple-500",
  },
  {
    name: "Proyek Beta",
    role: "Desain",
    time: "Batas Waktu: 10:00",
    date: "25 Jan",
    icon: Palette,
    color: "bg-pink-50 text-pink-500",
  },
  {
    name: "Makalah Sejarah",
    role: "Sejarah Dunia",
    time: "Batas Waktu: 12:00",
    date: "Minggu Depan",
    icon: Globe,
    color: "bg-teal-50 text-teal-500",
  },
];

export function RecentAssignments() {
  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm h-full flex flex-col bg-white overflow-hidden">
      <CardHeader className="p-6 pb-0 flex flex-row items-center justify-between space-y-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shadow-inner">
            <Calendar size={20} />
          </div>
          <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight">
            Tugas Terbaru
          </CardTitle>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-slate-300 hover:text-slate-600"
        >
          <MoreHorizontal size={20} />
        </Button>
      </CardHeader>

      <CardContent className="p-6 flex-1 overflow-y-auto">
        <div className="space-y-8 pr-2">
          {assignments.map((assignment, i) => (
            <div
              key={i}
              className="flex items-center justify-between group cursor-pointer animate-in fade-in slide-in-from-right-2 duration-500"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "h-10 w-10 rounded-xl flex items-center justify-center shadow-inner transition-transform group-hover:scale-110",
                    assignment.color,
                  )}
                >
                  <assignment.icon size={20} />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-800 tracking-tight leading-none">
                    {assignment.name}
                  </p>
                  <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
                    {assignment.role}
                  </p>
                </div>
              </div>
              <div className="text-right space-y-1">
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">
                  {assignment.date}
                </p>
                <p className="text-sm font-semibold text-slate-800 tracking-tighter">
                  {assignment.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
