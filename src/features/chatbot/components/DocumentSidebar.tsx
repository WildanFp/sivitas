"use client";

import * as React from "react";
import {
  FileText,
  Upload,
  PieChart,
  Target,
  Zap,
  MoreVertical,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const uploadedFiles = [
  {
    id: 1,
    name: "Bab_4_Analisis_Data.pdf",
    size: "2.4 MB",
    status: "Analyzed",
    date: "27 Jan 2026",
  },
  {
    id: 2,
    name: "Metodologi_Penelitian_V2.docx",
    size: "1.1 MB",
    status: "Processing",
    date: "27 Jan 2026",
  },
];

const insights = [
  {
    label: "Sentimen Utama",
    text: "Objektif & Analitis",
    icon: Target,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
  },
  {
    label: "Kualitas Argumen",
    text: "Sangat Kuat",
    icon: Zap,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
  },
  {
    label: "Data Teridentifikasi",
    text: "14 Tabel, 3 Grafik",
    icon: PieChart,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
];

export function DocumentSidebar() {
  return (
    <div className="space-y-6">
      {/* Upload Zone */}
      <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden bg-white group border-dashed border-2 hover:border-indigo-200 transition-all">
        <CardContent className="p-6 text-center space-y-3">
          <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mx-auto group-hover:scale-110 transition-transform">
            <Upload size={24} />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-700">Analisis Baru</h4>
            <p className="text-[10px] text-slate-400 font-medium">
              Tarik file PDF atau DOCX ke sini
            </p>
          </div>
          <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-[10px] h-9 rounded-xl uppercase tracking-widest">
            PILIH FILE
          </Button>
        </CardContent>
      </Card>

      {/* Files List */}
      <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden bg-white">
        <CardHeader className="p-5 border-b border-slate-50 flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-[11px] font-black text-slate-400 uppercase tracking-widest leading-none">
            Dokumen Aktif
          </CardTitle>
          <Badge className="bg-indigo-50 text-indigo-600 border-none font-bold text-[9px] h-5">
            {uploadedFiles.length} FILE
          </Badge>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-slate-50">
            {uploadedFiles.map((file) => (
              <div
                key={file.id}
                className="p-4 hover:bg-slate-50/50 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    <FileText size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-700 truncate">
                      {file.name}
                    </p>
                    <p className="text-[10px] font-medium text-slate-400">
                      {file.size} • {file.date}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <MoreVertical size={14} />
                  </Button>
                </div>
                {file.status === "Processing" && (
                  <div className="mt-3 space-y-1.5">
                    <div className="flex justify-between items-center text-[9px] font-black text-slate-400 uppercase tracking-tighter">
                      <span>Menganalisis Konten...</span>
                      <span>45%</span>
                    </div>
                    <Progress
                      value={45}
                      className="h-1 bg-slate-50"
                      indicatorClassName="bg-indigo-600"
                    />
                  </div>
                )}
                {file.status === "Analyzed" && (
                  <div className="mt-2 flex items-center gap-1.5 text-green-600">
                    <CheckCircle2 size={10} strokeWidth={3} />
                    <span className="text-[9px] font-black uppercase tracking-widest">
                      Selesai Dianalisis
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Insights Summary */}
      <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden bg-white">
        <CardHeader className="p-5 border-b border-slate-50">
          <CardTitle className="text-[11px] font-black text-slate-400 uppercase tracking-widest leading-none">
            AI Insight Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5 space-y-4">
          {insights.map((insight, i) => (
            <div key={i} className="flex items-start gap-3">
              <div
                className={`p-2 rounded-lg ${insight.bgColor} ${insight.color} shrink-0`}
              >
                <insight.icon size={16} />
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest leading-none mb-1">
                  {insight.label}
                </p>
                <p className="text-xs font-bold text-slate-700">
                  {insight.text}
                </p>
              </div>
            </div>
          ))}
          <div className="pt-4 border-t border-slate-50">
            <p className="text-[10px] font-medium text-slate-400 leading-relaxed italic">
              &quot;Bab ini memiliki kepadatan informasi yang tinggi dengan
              argumen statistik yang valid.&quot;
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
