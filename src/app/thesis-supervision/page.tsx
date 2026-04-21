"use client";

import * as React from "react";
import {
  BookOpenCheck,
  Download,
  LayoutGrid,
  FileText,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SupervisionStats } from "@/features/thesis-supervision/components/SupervisionStats";
import { SubmissionList } from "@/features/thesis-supervision/components/SubmissionList";
import { ReviewPanel } from "@/features/thesis-supervision/components/ReviewPanel";
import { SupervisedStudent, ThesisStatus } from "./constants";

export default function ThesisSupervisionPage() {
  const [selectedStudent, setSelectedStudent] =
    React.useState<SupervisedStudent | null>(null);

  const handleAction = (
    studentId: string,
    newStatus: ThesisStatus,
    feedback: string,
  ) => {
    // In a real app, this would be an API call
    console.log(
      `Action for student ${studentId}: ${newStatus} with feedback: ${feedback}`,
    );
    setSelectedStudent(null);
    // Refresh data would happen here
  };

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Supervisi Skripsi
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <BookOpenCheck size={12} />
                Portal Pembimbing
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400">
              Tinjau pengajuan, berikan masukan, dan kelola alur persetujuan
              skripsi
            </p>
          </div>
          <div className="flex items-center gap-2">
            {!selectedStudent && (
              <>
                <Button
                  variant="outline"
                  className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
                >
                  <Download size={14} />
                  Arsip Laporan
                </Button>
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2">
                  <Settings size={16} />
                  Pengaturan Pembimbing
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Overview Stats - Only show on dashboard */}
        {!selectedStudent && <SupervisionStats />}

        {/* Main Management Section */}
        <section className="pt-2">
          {!selectedStudent ? (
            <SubmissionList
              onSelect={(student) => setSelectedStudent(student)}
            />
          ) : (
            <ReviewPanel
              student={selectedStudent}
              onBack={() => setSelectedStudent(null)}
              onAction={handleAction}
            />
          )}
        </section>

        {/* Quick Links & Info Box - Only show on dashboard */}
        {!selectedStudent && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-linear-to-br from-indigo-500/5 to-transparent border border-indigo-100 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-indigo-100 flex items-center justify-center text-indigo-600">
                  <FileText size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">
                    Panduan Meninjau bagi Pembimbing
                  </h4>
                  <p className="text-xs font-medium text-slate-400">
                    Pastikan masukan diberikan dalam waktu 5 hari kerja setelah
                    pengajuan.
                  </p>
                </div>
              </div>
              <Button className="h-9 rounded-xl bg-white border border-indigo-100 text-indigo-600 hover:bg-indigo-50 font-bold text-xs shadow-none whitespace-nowrap px-6">
                Buka Buku Panduan
              </Button>
            </div>

            <div className="bg-linear-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 flex items-center justify-between text-white relative overflow-hidden group shadow-lg shadow-indigo-200 border border-white/10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:scale-125 transition-transform duration-700" />
              <div className="relative z-10">
                <p className="text-[10px] font-black uppercase tracking-widest text-indigo-100/80 mb-1">
                  Penjadwalan Sidang
                </p>
                <h4 className="text-sm font-bold tracking-tight">
                  Pendaftaran Maret Dibuka
                </h4>
                <p className="text-xs font-medium text-indigo-100/60 italic">
                  28 mahasiswa memenuhi syarat sidang
                </p>
              </div>
              <div className="relative z-10 w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner border border-white/20 transition-transform group-hover:rotate-12">
                <LayoutGrid size={20} className="text-white" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
