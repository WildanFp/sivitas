"use client";

import * as React from "react";
import {
  ChevronLeft,
  FileText,
  Download,
  MessageSquare,
  History,
  CheckCircle2,
  AlertCircle,
  CornerDownRight,
  Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  SupervisedStudent,
  ThesisStatus,
} from "@/app/thesis-supervision/constants";

interface ReviewPanelProps {
  student: SupervisedStudent;
  onBack: () => void;
  onAction: (
    studentId: string,
    newStatus: ThesisStatus,
    feedback: string,
  ) => void;
}

export function ReviewPanel({ student, onBack, onAction }: ReviewPanelProps) {
  const [feedback, setFeedback] = React.useState("");

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="h-10 w-10 rounded-xl bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 transition-all"
          >
            <ChevronLeft size={20} />
          </Button>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 shadow-inner shrink-0 transition-transform hover:scale-105">
              <img
                src={student.avatar}
                alt={student.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800 tracking-tight flex items-center gap-2">
                Tinjauan: {student.name}
              </h2>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                {student.id} • {student.department}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={() => onAction(student.id, "Diperlukan Revisi", feedback)}
            disabled={!feedback}
            className="bg-white border border-red-200 text-red-600 hover:bg-red-50 font-bold text-xs rounded-xl h-10 px-6 shadow-sm transition-all gap-2"
          >
            <AlertCircle size={16} />
            Permintaan Revisi
          </Button>
          <Button
            onClick={() =>
              onAction(student.id, "Disetujui Pembimbing", feedback)
            }
            className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl h-10 px-8 shadow-md shadow-teal-100 transition-all gap-2"
          >
            <CheckCircle2 size={16} />
            Setujui Skripsi
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Thesis Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50/50 p-5">
              <CardTitle className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <FileText size={18} className="text-indigo-600" />
                Detail Pengajuan Terbaru
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                    Topik Skripsi
                  </p>
                  <h3 className="text-base font-bold text-slate-800 leading-snug">
                    {student.researchArea}
                  </h3>
                </div>
                <div className="flex items-center gap-8 border-t border-slate-50 pt-4">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                      Status
                    </p>
                    <Badge className="bg-indigo-50 text-indigo-600 border-none font-bold text-[10px] px-2 py-0.5 rounded-lg">
                      {student.currentStatus}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                      Diajukan Pada
                    </p>
                    <p className="text-xs font-bold text-slate-700">
                      {new Date(student.latestSubmissionDate).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm border border-slate-100 group-hover:rotate-6 transition-transform">
                    <FileText size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 truncate max-w-[200px]">
                      {student.fileName}
                    </p>
                    <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest mt-0.5">
                      Dokumen PDF • 2.4 MB
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  className="h-9 px-4 rounded-xl text-indigo-600 hover:bg-indigo-50 font-bold text-xs gap-2"
                >
                  <Download size={14} />
                  Unduh
                </Button>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <MessageSquare size={14} className="text-indigo-400" />
                  Catatan Pengajuan Mahasiswa
                </div>
                <div className="p-4 bg-white border border-slate-100 rounded-2xl text-sm italic text-slate-600 leading-relaxed shadow-inner">
                  &quot;{student.submissionNotes}&quot;
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50/50 p-5">
              <CardTitle className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <MessageSquare size={18} className="text-indigo-600" />
                Tinjauan & Masukan Pembimbing
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Textarea
                placeholder="Masukkan masukan, anotasi, atau persyaratan revisi Anda di sini..."
                className="min-h-[200px] rounded-2xl border-slate-100 bg-slate-50/30 focus-visible:ring-indigo-600/20 text-sm p-4 resize-none leading-relaxed"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
              <div className="mt-4 p-4 bg-indigo-50/50 border border-indigo-100 rounded-2xl flex items-start gap-4">
                <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-indigo-600 shrink-0 shadow-sm">
                  <AlertCircle size={18} />
                </div>
                <p className="text-[11px] font-medium text-indigo-700/80 leading-relaxed">
                  <span className="font-bold">Tips:</span> Memberikan masukan
                  yang jelas dan dapat ditindaklanjuti membantu mahasiswa
                  mengajukan kembali lebih cepat. Gunakan poin-poin untuk
                  referensi halaman tertentu.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Revision History */}
        <div className="space-y-6">
          <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden flex flex-col h-full">
            <CardHeader className="bg-slate-50/50 p-5">
              <CardTitle className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <History size={18} className="text-indigo-600" />
                Lini Masa Revisi
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 relative">
              <div className="absolute left-[39px] top-6 bottom-6 w-px bg-slate-100" />
              <div className="space-y-8">
                {student.revisionHistory.map((rev, i) => (
                  <div key={i} className="relative flex gap-4 pl-1">
                    <div
                      className={cn(
                        "w-4 h-4 rounded-full mt-1.5 z-10 border-4 border-white shadow-sm shrink-0",
                        i === 0
                          ? "bg-indigo-600 scale-125 ring-2 ring-indigo-100"
                          : "bg-slate-300",
                      )}
                    />
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center justify-between">
                        <Badge
                          variant="secondary"
                          className="bg-slate-100 text-slate-500 font-bold text-[9px] uppercase tracking-wider rounded-lg px-2"
                        >
                          Versi {rev.version}
                        </Badge>
                        <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                          <Calendar size={10} />
                          {new Date(rev.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="bg-slate-50/50 border border-slate-100 rounded-xl p-3 text-xs">
                        <p className="font-bold text-slate-700 mb-1">
                          {rev.status}
                        </p>
                        <p className="text-slate-500 leading-relaxed line-clamp-2 italic">
                          &quot;{rev.notes}&quot;
                        </p>
                      </div>
                      {rev.feedback && (
                        <div className="flex gap-2 pl-2 border-l-2 border-indigo-100">
                          <CornerDownRight
                            size={14}
                            className="text-indigo-300 shrink-0"
                          />
                          <p className="text-[11px] font-medium text-indigo-600 italic">
                            &quot;{rev.feedback}&quot;
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
