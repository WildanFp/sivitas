"use client";

import * as React from "react";
import {
  Award,
  ExternalLink,
  Calendar,
  Building2,
  ShieldCheck,
  MoreVertical,
  Download,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const certifications = [
  {
    id: 1,
    title: "Sertifikasi ACLS (Advanced Cardiovascular Life Support)",
    issuer: "American Heart Association",
    issueDate: "12 Jan 2025",
    expiryDate: "12 Jan 2027",
    category: "Medical",
    status: "Verified",
    credentialId: "AHA-9932-111",
  },
  {
    id: 2,
    title: "Pelatihan Dasar Penanggulangan Bencana",
    issuer: "BNPB Indonesia",
    issueDate: "20 Nov 2024",
    expiryDate: "No Expiry",
    category: "Internal",
    status: "Verified",
    credentialId: "BNPB-2024-882",
  },
  {
    id: 3,
    title: "IELTS Academic Certificate",
    issuer: "British Council",
    issueDate: "05 Mar 2023",
    expiryDate: "05 Mar 2025",
    category: "Language",
    status: "Expiring Soon",
    credentialId: "BC-2023-4412",
  },
  {
    id: 4,
    title: "Sertifikasi Manajemen Bangsal Klinis",
    issuer: "RSUD Kota Tangerang",
    issueDate: "15 Jan 2026",
    expiryDate: "15 Jan 2028",
    category: "Professional",
    status: "Pending",
    credentialId: "RSUD-TK-2026-001",
  },
];

export function CertificationList() {
  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden bg-white h-full">
      <CardHeader className="p-6 border-b border-slate-50 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-black text-slate-800 flex items-center gap-2">
          <Award size={18} className="text-indigo-600" />
          Daftar Sertifikasi & Lisensi
        </CardTitle>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
          <MoreVertical size={16} />
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-slate-50">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="p-5 hover:bg-slate-50/50 transition-colors group"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 leading-tight mb-1">
                      {cert.title}
                    </h4>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <Building2 size={12} />
                        <span className="text-[11px] font-medium">
                          {cert.issuer}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <Badge
                          variant="outline"
                          className="text-[9px] font-bold px-1.5 py-0 h-4 border-slate-100 text-slate-400 uppercase"
                        >
                          {cert.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <Badge
                    className={cn(
                      "text-[9px] font-black px-2 py-0.5 border-none",
                      cert.status === "Verified"
                        ? "bg-green-50 text-green-600"
                        : cert.status === "Pending"
                          ? "bg-amber-50 text-amber-600"
                          : "bg-rose-50 text-rose-600",
                    )}
                  >
                    {cert.status.toUpperCase()}
                  </Badge>
                  <p className="text-[10px] font-bold text-slate-300 mt-1 uppercase tracking-tighter">
                    ID: {cert.credentialId}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pl-14">
                <div className="flex items-center gap-6">
                  <div className="space-y-0.5">
                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">
                      Diterbitkan
                    </p>
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <Calendar size={12} className="text-slate-400" />
                      <span className="text-[11px] font-bold">
                        {cert.issueDate}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">
                      Kadaluarsa
                    </p>
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <Clock size={12} className="text-slate-400" />
                      <span className="text-[11px] font-bold">
                        {cert.expiryDate}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 rounded-lg text-[10px] font-black border-slate-100 text-slate-500 hover:text-indigo-600 hover:border-indigo-100 hover:bg-indigo-50 transition-all gap-1.5"
                  >
                    <Download size={12} />
                    UNDUH FILE
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 rounded-lg text-slate-400 hover:text-indigo-600"
                  >
                    <ExternalLink size={14} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 bg-slate-50/30 flex justify-center">
          <Button
            variant="link"
            className="text-[10px] font-black text-indigo-600 uppercase tracking-widest"
          >
            Lihat Lebih Banyak
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
