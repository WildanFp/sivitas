"use client";

import * as React from "react";
import {
  Video,
  MoreHorizontal,
  User,
  Clock,
  Calendar,
  Hash,
  MapPin,
  BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Subject {
  code: string;
  name: string;
  teacher: string;
  sks: number;
  day: string;
  time: string;
  group: string;
  room: string;
  status: string;
}

interface SubjectCardsProps {
  subjects: Subject[];
}

export function SubjectCards({ subjects }: SubjectCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {subjects.map((subject, i) => (
        <Card
          key={i}
          className="group rounded-2xl border-slate-100 shadow-sm hover:shadow-md transition-all bg-white overflow-hidden flex flex-col"
        >
          <CardHeader className="p-5 pb-0">
            <div className="flex justify-between items-start mb-4">
              <Badge
                variant="outline"
                className="bg-slate-50 border-slate-200 text-slate-600 font-bold text-[10px] rounded-lg px-2 py-0.5"
              >
                {subject.code}
              </Badge>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-slate-300 hover:text-slate-600 rounded-lg -mr-2"
              >
                <MoreHorizontal size={18} />
              </Button>
            </div>

            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                <BookOpen size={22} />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-slate-800 tracking-tight leading-snug group-hover:text-indigo-600 transition-colors line-clamp-2">
                  {subject.name}
                </h3>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                  {subject.sks} SKS
                </p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-5 pt-0 space-y-5 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              {/* Teacher */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center shrink-0">
                  <User size={14} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-none mb-1">
                    Dosen Pengajar
                  </span>
                  <span className="text-sm font-semibold text-slate-600">
                    {subject.teacher}
                  </span>
                </div>
              </div>

              {/* Schedule & Location */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-indigo-50/50 text-indigo-400 rounded-lg flex items-center justify-center shrink-0">
                      <Calendar size={14} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-slate-600 truncate">
                        {subject.day}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-teal-50/50 text-teal-400 rounded-lg flex items-center justify-center shrink-0">
                      <Hash size={14} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-slate-600 truncate">
                        {subject.group}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-blue-50/50 text-blue-400 rounded-lg flex items-center justify-center shrink-0">
                      <Clock size={14} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate-400 truncate">
                        {subject.time.split(" - ")[0]}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-teal-50/50 text-teal-400 rounded-lg flex items-center justify-center shrink-0">
                      <MapPin size={14} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate-400 truncate">
                        {subject.room.split(", ")[0]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <Button
                className={cn(
                  "w-full h-10 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2",
                  subject.status === "Sedang Berlangsung"
                    ? "bg-red-500 hover:bg-red-600 animate-pulse"
                    : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100",
                )}
              >
                <Video size={14} strokeWidth={3} />
                Ikuti Pertemuan
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
