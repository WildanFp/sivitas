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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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

interface SubjectTableProps {
  subjects: Subject[];
}

export function SubjectTable({ subjects }: SubjectTableProps) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-50/50">
          <TableRow className="hover:bg-transparent border-slate-100">
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Kode
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Mata Kuliah
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Pengajar
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
              SKS
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Jadwal
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Grup/Ruangan
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-right">
              Aksi
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {subjects.map((subject, i) => (
            <TableRow
              key={i}
              className="hover:bg-slate-50/50 border-slate-50 transition-colors group"
            >
              <TableCell className="py-4">
                <Badge
                  variant="outline"
                  className="bg-slate-50 border-slate-200 text-slate-600 font-bold text-[10px] rounded-lg"
                >
                  {subject.code}
                </Badge>
              </TableCell>
              <TableCell className="py-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shrink-0 shadow-inner">
                    <BookOpen size={18} />
                  </div>
                  <span className="font-semibold text-slate-800 tracking-tight">
                    {subject.name}
                  </span>
                </div>
              </TableCell>
              <TableCell className="py-4">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center shrink-0">
                    <User size={14} />
                  </div>
                  <span className="text-sm font-medium text-slate-600">
                    {subject.teacher}
                  </span>
                </div>
              </TableCell>
              <TableCell className="py-4 text-center">
                <span className="text-sm font-black text-slate-800 tabular-nums">
                  {subject.sks}
                </span>
              </TableCell>
              <TableCell className="py-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                    <Calendar size={12} className="text-slate-300" />
                    {subject.day}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 tabular-nums">
                    <Clock size={12} className="text-slate-300" />
                    {subject.time}
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                    <Hash size={12} className="text-slate-300" />
                    {subject.group}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 truncate max-w-[120px]">
                    <MapPin size={12} className="text-slate-300" />
                    {subject.room}
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-300 hover:text-slate-600 rounded-lg"
                  >
                    <MoreHorizontal size={18} />
                  </Button>
                  <Button
                    className={cn(
                      "h-9 px-4 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2",
                      subject.status === "Sedang Berlangsung"
                        ? "bg-red-500 hover:bg-red-600 animate-pulse"
                        : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100",
                    )}
                  >
                    <Video size={14} strokeWidth={3} />
                    Ikuti Pertemuan
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
