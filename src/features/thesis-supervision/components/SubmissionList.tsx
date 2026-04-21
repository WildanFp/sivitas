"use client";

import * as React from "react";
import {
  Search,
  Filter,
  MoreHorizontal,
  FileText,
  ChevronRight,
  Calendar,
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
import { Input } from "@/components/ui/input";
import {
  supervisedStudents,
  SupervisedStudent,
  ThesisStatus,
} from "@/app/thesis-supervision/constants";

interface SubmissionListProps {
  onSelect: (student: SupervisedStudent) => void;
}

const statusStyles: Record<ThesisStatus, string> = {
  Dikirim: "bg-blue-50 text-blue-600 ring-blue-100",
  "Menunggu Tinjauan": "bg-orange-50 text-orange-600 ring-orange-100",
  "Diperlukan Revisi": "bg-red-50 text-red-600 ring-red-100",
  "Dikirim Ulang": "bg-indigo-50 text-indigo-600 ring-indigo-100",
  "Disetujui Pembimbing": "bg-teal-50 text-teal-600 ring-teal-100",
  "Disetujui Akhir": "bg-slate-900 text-white ring-slate-800",
};

export function SubmissionList({ onSelect }: SubmissionListProps) {
  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredStudents = supervisedStudents.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.id.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <FileText className="text-indigo-600" size={20} />
          Dasbor Supervisi
        </h2>
        <div className="flex items-center gap-2">
          <div className="relative w-64">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={14}
            />
            <Input
              placeholder="Cari nama atau NIM mahasiswa..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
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
                Mahasiswa
              </TableHead>
              <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                Topik Skripsi
              </TableHead>
              <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                Pembaruan Terakhir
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
            {filteredStudents.map((student) => (
              <TableRow
                key={student.id}
                className="hover:bg-slate-50/50 border-slate-50 transition-colors group cursor-pointer"
                onClick={() => onSelect(student)}
              >
                <TableCell className="py-4 pl-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-50 shadow-inner group-hover:scale-105 transition-transform relative border border-slate-100/50 shrink-0">
                      <img
                        src={student.avatar}
                        alt={student.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800 tracking-tight text-sm">
                        {student.name}
                      </span>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">
                        {student.id}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex flex-col max-w-[300px]">
                    <span className="text-xs font-semibold text-slate-700 truncate">
                      {student.researchArea}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      {student.department}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="py-4 text-center">
                  <div className="flex flex-col items-center gap-1 text-[11px]">
                    <span className="font-bold text-slate-600 flex items-center gap-1.5">
                      <Calendar size={12} className="text-slate-400" />
                      {new Date(
                        student.latestSubmissionDate,
                      ).toLocaleDateString()}
                    </span>
                    <span className="text-slate-400 font-medium">
                      {new Date(
                        student.latestSubmissionDate,
                      ).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="py-4 text-center">
                  <Badge
                    variant="outline"
                    className={cn(
                      "font-bold text-[10px] rounded-lg px-2.5 py-1 border-none shadow-sm",
                      statusStyles[student.currentStatus],
                    )}
                  >
                    {student.currentStatus}
                  </Badge>
                </TableCell>
                <TableCell className="py-4 text-right pr-6">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-slate-300 hover:text-slate-600 rounded-lg"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Optional menu logic
                      }}
                    >
                      <MoreHorizontal size={18} />
                    </Button>
                    <Button
                      variant="ghost"
                      className="h-8 px-3 rounded-xl text-[10px] font-bold text-indigo-600 hover:bg-indigo-50 hover:text-indigo-700 flex items-center gap-1.5 transition-all"
                    >
                      Lihat Pengajuan
                      <ChevronRight
                        size={14}
                        className="group-hover:translate-x-0.5 transition-transform"
                      />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
