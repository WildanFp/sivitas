"use client";

import * as React from "react";
import {
  Building2,
  Calendar,
  MapPin,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const rotations = [
  {
    id: 1,
    department: "Pediatri",
    location: "RSUD Kota Tangerang",
    dates: "13 Jan - 24 Feb 2026",
    status: "Active",
    type: "Major",
    color: "bg-indigo-600",
  },
  {
    id: 2,
    department: "Obstetri & Ginekologi",
    location: "RS Medika Utama",
    dates: "02 Mar - 12 Apr 2026",
    status: "Upcoming",
    type: "Major",
    color: "bg-teal-500",
  },
  {
    id: 3,
    department: "Ilmu Penyakit Dalam",
    location: "RS bhayangkara",
    dates: "20 Apr - 30 May 2026",
    status: "Upcoming",
    type: "Major",
    color: "bg-pink-500",
  },
  {
    id: 4,
    department: "Bedah Umum",
    location: "RSUD Kota Tangerang",
    dates: "01 Nov - 12 Dec 2025",
    status: "Completed",
    type: "Major",
    color: "bg-slate-400",
  },
];

export function RotationSchedules() {
  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden bg-white h-full">
      <CardHeader className="p-4 pb-2 border-b border-slate-50 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-black text-slate-800 flex items-center gap-2">
          <Calendar size={18} className="text-indigo-600" />
          Jadwal Rotasi Klinis
        </CardTitle>
        <Badge
          variant="secondary"
          className="bg-indigo-50 text-indigo-600 border-none text-[10px] font-bold"
        >
          4 Rotasi
        </Badge>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-slate-50">
          {rotations.map((rotation) => (
            <div
              key={rotation.id}
              className={cn(
                "p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors cursor-pointer group",
                rotation.status === "Active" &&
                "bg-indigo-50/30 ring-1 ring-inset ring-indigo-50",
              )}
            >
              <div
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm",
                  rotation.color,
                )}
              >
                <Building2 size={20} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h4 className="text-xs font-bold text-slate-900 truncate">
                    {rotation.department}
                  </h4>
                  <Badge
                    className={cn(
                      "text-[8px] px-1 py-0 border-none font-bold",
                      rotation.status === "Active"
                        ? "bg-indigo-600 text-white"
                        : rotation.status === "Upcoming"
                          ? "bg-teal-100 text-teal-700"
                          : "bg-slate-100 text-slate-500",
                    )}
                  >
                    {rotation.status === "Active"
                      ? "SEDANG BERJALAN"
                      : rotation.status.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <MapPin size={10} />
                    <span className="text-[10px] font-medium">
                      {rotation.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Calendar size={10} />
                    <span className="text-[10px] font-medium">
                      {rotation.dates}
                    </span>
                  </div>
                </div>
              </div>
              <ChevronRight
                size={16}
                className="text-slate-300 group-hover:text-slate-500 transition-colors"
              />
            </div>
          ))}
        </div>
        <div className="p-4 pt-2">
          <Button
            variant="ghost"
            className="w-full text-[10px] font-bold text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 p-2 h-auto rounded-lg transition-all"
          >
            LIHAT SELURUH JADWAL
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
