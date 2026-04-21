"use client";

import * as React from "react";
import { MoreHorizontal, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function EnrolledCourses() {
  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm h-full flex flex-col bg-white overflow-hidden">
      <CardHeader className="p-6 pb-0 flex flex-row items-center justify-between space-y-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-500 rounded-xl flex items-center justify-center shadow-inner">
            <BookOpen size={20} />
          </div>
          <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight leading-tight">
            3 Mata Kuliah Terpopuler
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

      <CardContent className="p-6 flex-1 flex flex-col items-center justify-center">
        <div className="flex-1 flex flex-col items-center justify-center relative w-full">
          <div className="w-56 h-56 rounded-full border-18 border-slate-50 flex items-center justify-center relative shadow-inner">
            <svg className="absolute -top-[18px] -left-[18px] w-56 h-56 -rotate-90">
              {/* Desain: 120 (approx 22.47%) */}
              <circle
                cx="112"
                cy="112"
                r="103"
                fill="transparent"
                stroke="currentColor"
                className="text-indigo-600 animate-in fade-in duration-1000"
                strokeWidth="18"
                strokeDasharray="145.4 647.16"
                strokeDashoffset="0"
                strokeLinecap="round"
              />
              {/* Pemasaran: 249 (approx 46.63%) */}
              <circle
                cx="112"
                cy="112"
                r="103"
                fill="transparent"
                stroke="currentColor"
                className="text-pink-400 animate-in fade-in duration-1000 delay-200"
                strokeWidth="18"
                strokeDasharray="301.7 647.16"
                strokeDashoffset="-145.4"
                strokeLinecap="round"
              />
              {/* Pemrograman: 165 (approx 30.90%) */}
              <circle
                cx="112"
                cy="112"
                r="103"
                fill="transparent"
                stroke="currentColor"
                className="text-teal-400 animate-in fade-in duration-1000 delay-400"
                strokeWidth="18"
                strokeDasharray="200.0 647.16"
                strokeDashoffset="-447.1"
                strokeLinecap="round"
              />
            </svg>
            <div className="text-center z-10 animate-in zoom-in duration-700">
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">
                Total Mahasiswa
              </p>
              <p className="text-3xl font-black text-slate-800 tracking-tighter">
                534
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-4 w-full border-t border-slate-50 pt-8">
          <div className="flex flex-col items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-indigo-600 shadow-sm" />
            <div className="text-center">
              <p className="text-[10px] font-black text-slate-800">120</p>
              <p className="text-[9px] font-semibold text-slate-400 uppercase">
                Desain
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-pink-400 shadow-sm" />
            <div className="text-center">
              <p className="text-[10px] font-black text-slate-800">249</p>
              <p className="text-[9px] font-semibold text-slate-400 uppercase">
                Pemasaran
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-teal-400 shadow-sm" />
            <div className="text-center">
              <p className="text-[10px] font-black text-slate-800">165</p>
              <p className="text-[9px] font-semibold text-slate-400 uppercase">
                Pemrograman
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
