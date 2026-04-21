"use client";

import * as React from "react";
import {
  ClipboardList,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  Search,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const logs = [
  {
    id: 1,
    activity: "Anamnesis Pasien Kejang Demam",
    type: "Skill",
    date: "27 Jan 2026, 09:12",
    status: "Verified",
    preceptor: "dr. Ahmad Yani, Sp.A",
  },
  {
    id: 2,
    activity: "Pemasangan IV Catheter pada Balita",
    type: "Procedure",
    date: "26 Jan 2026, 14:30",
    status: "Pending",
    preceptor: "dr. Sarah Wijaya, Sp.A",
  },
  {
    id: 3,
    activity: "Monitoring TTV Bangsal Melati",
    type: "Daily Log",
    date: "26 Jan 2026, 08:00",
    status: "Verified",
    preceptor: "Ns. Budi Santoso",
  },
  {
    id: 4,
    activity: "Diskusi Kasus: Bronkopneumonia",
    type: "Case Study",
    date: "25 Jan 2026, 11:00",
    status: "Draft",
    preceptor: "dr. Ahmad Yani, Sp.A",
  },
];

export function ClerkshipLogs() {
  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden bg-white h-full">
      <CardHeader className="p-4 pb-2 border-b border-slate-50">
        <div className="flex flex-row items-center justify-between mb-4">
          <CardTitle className="text-sm font-black text-slate-800 flex items-center gap-2">
            <ClipboardList size={18} className="text-indigo-600" />
            Logbook Aktivitas
          </CardTitle>
          <Badge
            variant="outline"
            className="text-[10px] font-bold border-indigo-100 text-indigo-600"
          >
            24 Total
          </Badge>
        </div>
        <div className="relative">
          <Search
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
            size={14}
          />
          <Input
            placeholder="Cari aktivitas..."
            className="h-8 pl-8 text-[11px] bg-slate-50 border-none rounded-lg focus-visible:ring-1 focus-visible:ring-indigo-200"
          />
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-slate-50">
          {logs.map((log) => (
            <div
              key={log.id}
              className="p-4 hover:bg-slate-50/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "w-7 h-7 rounded-lg flex items-center justify-center",
                      log.type === "Skill"
                        ? "bg-blue-50 text-blue-600"
                        : log.type === "Procedure"
                          ? "bg-orange-50 text-orange-600"
                          : log.type === "Case Study"
                            ? "bg-purple-50 text-purple-600"
                            : "bg-slate-50 text-slate-600",
                    )}
                  >
                    <FileText size={14} />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-black text-slate-800 leading-tight">
                      {log.activity}
                    </h5>
                    <span className="text-[9px] font-medium text-slate-400 uppercase tracking-tighter">
                      {log.type}
                    </span>
                  </div>
                </div>
                {log.status === "Verified" ? (
                  <Badge className="bg-green-50 text-green-600 border-none text-[8px] font-black h-5 px-1.5 flex items-center gap-1">
                    <CheckCircle2 size={10} />
                    VERIFIKASI
                  </Badge>
                ) : log.status === "Pending" ? (
                  <Badge className="bg-yellow-50 text-yellow-600 border-none text-[8px] font-black h-5 px-1.5 flex items-center gap-1">
                    <Clock size={10} />
                    WAITING
                  </Badge>
                ) : (
                  <Badge className="bg-slate-100 text-slate-500 border-none text-[8px] font-black h-5 px-1.5 flex items-center gap-1">
                    <AlertCircle size={10} />
                    DRAFT
                  </Badge>
                )}
              </div>
              <div className="flex items-center justify-between pl-9 mt-1">
                <div className="flex items-center gap-1 text-slate-400">
                  <Clock size={10} />
                  <span className="text-[9px] font-medium">{log.date}</span>
                </div>
                <span className="text-[9px] font-bold text-slate-500">
                  {log.preceptor}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
