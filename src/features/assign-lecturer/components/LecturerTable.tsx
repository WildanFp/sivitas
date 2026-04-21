"use client";

import * as React from "react";
import { Star, GraduationCap, MoreHorizontal, Award } from "lucide-react";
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

interface LecturerTableProps {
  lecturers: Lecturer[];
}

export function LecturerTable({ lecturers }: LecturerTableProps) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-500">
      <Table>
        <TableHeader className="bg-slate-50/50">
          <TableRow className="hover:bg-transparent border-slate-100">
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 pl-6">
              Dosen
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
              Departemen
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
              Mata Kuliah Aktif
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
              Total SKS
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
              Rating
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
              Status
            </TableHead>
            <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-right pr-6">
              Aksi
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {lecturers.map((lecturer) => (
            <TableRow
              key={lecturer.id}
              className="hover:bg-slate-50/50 border-slate-50 transition-colors group"
            >
              <TableCell className="py-4 pl-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-50 shadow-inner group-hover:scale-105 transition-transform relative border border-slate-100/50 shrink-0">
                    <img
                      src={lecturer.avatar}
                      alt={lecturer.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-800 tracking-tight text-sm">
                      {lecturer.name}
                    </span>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">
                      {lecturer.title}
                    </span>
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4">
                <div className="flex items-center gap-2">
                  <GraduationCap size={14} className="text-indigo-400" />
                  <span className="text-xs font-semibold text-slate-600">
                    {lecturer.department}
                  </span>
                </div>
              </TableCell>
              <TableCell className="py-4 text-center">
                <Badge
                  variant="secondary"
                  className="bg-slate-100 text-slate-600 border-none font-bold text-[10px] px-2 py-0.5 rounded-lg"
                >
                  {lecturer.activeCourses} MK
                </Badge>
              </TableCell>
              <TableCell className="py-4 text-center">
                <span className="text-sm font-black text-slate-800 tabular-nums">
                  {lecturer.totalCredits}
                </span>
              </TableCell>
              <TableCell className="py-4 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Star size={12} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-sm font-bold text-slate-700">
                    {lecturer.rating}
                  </span>
                </div>
              </TableCell>
              <TableCell className="py-4 text-center">
                <Badge
                  variant="outline"
                  className={cn(
                    "font-bold text-[10px] rounded-lg px-2 py-0.5 border-none shadow-sm",
                    lecturer.status === "Aktif"
                      ? "bg-teal-50 text-teal-600 ring-1 ring-teal-100"
                      : "bg-teal-50 text-teal-600 ring-1 ring-teal-100",
                  )}
                >
                  {lecturer.status}
                </Badge>
              </TableCell>
              <TableCell className="py-4 text-right pr-6">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-300 hover:text-slate-600 rounded-lg"
                  >
                    <MoreHorizontal size={18} />
                  </Button>
                  <Button className="h-8 px-4 rounded-xl text-[10px] font-bold bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-100 shadow-sm transition-all flex items-center gap-2">
                    <Award size={12} />
                    Tugaskan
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
