"use client";

import * as React from "react";
import { Search, Filter, BookOpen, UserCheck, Layers } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { unassignedSubjects } from "@/app/assign-lecturer/constants";

export function AssignmentTable() {
  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <Layers className="text-indigo-600" size={20} />
          Mata Kuliah Belum Ditugaskan
        </h2>
        <div className="flex items-center gap-2">
          <div className="relative w-64">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={14}
            />
            <Input
              placeholder="Cari mata kuliah..."
              className="pl-9 h-9 bg-white border-slate-100 rounded-xl text-xs font-medium focus-visible:ring-indigo-600/20"
            />
          </div>
          <Button
            variant="outline"
            size="icon"
            className="h-9 w-9 border-slate-100 text-slate-400 rounded-xl"
          >
            <Filter size={16} />
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow className="hover:bg-transparent border-slate-100">
              <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 pl-6">
                Kode MK
              </TableHead>
              <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                Nama Mata Kuliah
              </TableHead>
              <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                Departemen
              </TableHead>
              <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                SKS
              </TableHead>
              <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                Jenjang
              </TableHead>
              <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-right pr-6">
                Aksi
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {unassignedSubjects.map((subject) => (
              <TableRow
                key={subject.code}
                className="hover:bg-slate-50/50 border-slate-50 transition-colors group"
              >
                <TableCell className="py-4 pl-6">
                  <Badge
                    variant="outline"
                    className="bg-slate-50 border-slate-200 text-slate-600 font-bold text-[10px] rounded-lg shadow-sm"
                  >
                    {subject.code}
                  </Badge>
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center shrink-0 shadow-inner group-hover:bg-white transition-colors">
                      <BookOpen size={16} />
                    </div>
                    <span className="font-semibold text-slate-800 tracking-tight text-sm">
                      {subject.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    {subject.department}
                  </span>
                </TableCell>
                <TableCell className="py-4 text-center">
                  <span className="text-sm font-black text-slate-800 tabular-nums">
                    {subject.sks}
                  </span>
                </TableCell>
                <TableCell className="py-4 text-center">
                  <Badge
                    variant="secondary"
                    className="bg-slate-100 text-slate-500 border-none font-bold text-[10px] uppercase px-3 py-1 rounded-lg"
                  >
                    {subject.level}
                  </Badge>
                </TableCell>
                <TableCell className="py-4 text-right pr-6">
                  <Button className="h-8 px-4 rounded-xl text-[10px] font-bold bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-100 flex items-center gap-2 ml-auto shadow-sm transition-all">
                    <UserCheck size={12} />
                    Tugaskan Sekarang
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
