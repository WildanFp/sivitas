import Link from "next/link";
import * as React from "react";
import {
  Building2,
  CheckCircle,
  Clock,
  GraduationCap,
  BookOpen,
  UserCheck,
  FileText,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Beasiswa } from "../types";

export type BeasiswaCardProps = Beasiswa;

const statusConfig = {
  Open: {
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-100",
    icon: CheckCircle,
    label: "Pendaftaran Dibuka",
  },
  Closed: {
    color: "text-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-100",
    icon: Clock,
    label: "Pendaftaran Ditutup",
  },
  "Coming Soon": {
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-100",
    icon: Clock,
    label: "Segera Hadir",
  },
};

export function BeasiswaCard({
  id,
  title,
  provider,
  deadline,
  status,
  description,
  category,
  minSks,
  minIpk,
  semesterStart,
  semesterEnd,
  registrationRequirement,
  isActive,
  organizer,
}: BeasiswaCardProps) {
  const config = statusConfig[status];
  const StatusIcon = config.icon;

  return (
    <Link href={`/beasiswa/${id}`} className="block h-full">
      <Card
        className={cn(
          "group relative overflow-hidden border-slate-100 bg-white transition-all duration-300 hover:shadow-lg hover:shadow-slate-100 hover:-translate-y-1 rounded-2xl flex flex-col h-full",
          status !== "Open" && "opacity-70 bg-slate-50/50",
        )}
      >
        <div className="p-5 flex-1">
          {/* Header */}
          <div className="flex items-start justify-between mb-4 pr-8">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
                  "bg-indigo-50 text-indigo-600",
                )}
              >
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge
                    variant="secondary"
                    className="text-[10px] font-bold tracking-wider uppercase text-slate-500 bg-slate-100/80"
                  >
                    {category}
                  </Badge>
                  {isActive && (
                    <Badge
                      variant="default"
                      className="text-[10px] font-bold tracking-wider uppercase bg-green-500 hover:bg-green-600"
                    >
                      Aktif
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Building2 size={12} />
                  {provider}
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-4 mb-4">
            <div>
              <h3
                className={cn(
                  "text-lg font-black text-slate-800 tracking-tight line-clamp-2 mb-2 transition-colors",
                  status === "Open" && "group-hover:text-indigo-600",
                )}
              >
                {title}
              </h3>
              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                {description}
              </p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50/50 border border-slate-100/50">
              <div className="space-y-1">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                  Min IPK
                </span>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <AwardIcon className="w-3.5 h-3.5 text-amber-500" />
                  {minIpk.toFixed(2)}
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                  Semester
                </span>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                  {semesterStart} - {semesterEnd}
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                  Min SKS
                </span>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                  {minSks} SKS
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                  Deadline
                </span>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-rose-500" />
                  {new Date(deadline).toLocaleDateString("id-ID", {
                    month: "short",
                    day: "numeric",
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <UserCheck size={10} />
                Syarat Berkas
              </span>
              <div className="flex flex-wrap gap-1.5">
                {registrationRequirement.map((req, index) => (
                  <div
                    key={index}
                    className="text-[10px] font-medium text-slate-600 bg-slate-50 border border-slate-100 px-2 py-1 rounded-md flex items-center gap-1.5"
                  >
                    <FileText className="w-3 h-3 text-indigo-400" />
                    {req}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Status */}
        <div
          className={cn(
            "px-5 py-3 border-t flex items-center justify-between text-xs font-bold",
            status === "Open"
              ? "bg-white border-slate-100"
              : "bg-slate-50 border-slate-100 text-slate-400",
          )}
        >
          <span className={cn("flex items-center gap-1.5", config.color)}>
            <StatusIcon size={14} />
            {config.label}
          </span>
          <span className="text-slate-400 font-medium">{organizer}</span>
        </div>
      </Card>
    </Link>
  );
}

// Helper icon component
function AwardIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  );
}
