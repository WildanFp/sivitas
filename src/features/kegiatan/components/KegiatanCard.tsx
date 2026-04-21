import * as React from "react";
import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface KegiatanCardProps {
  title: string;
  description?: string;
  icon: LucideIcon;
  iconBgColor: string;
  iconColor: string;
}

export function KegiatanCard({
  title,
  description,
  icon: Icon,
  iconBgColor,
  iconColor,
}: KegiatanCardProps) {
  return (
    <Card className="group relative overflow-hidden border-slate-100 bg-white p-5 transition-all duration-300 hover:shadow-lg hover:shadow-slate-100 hover:-translate-y-1">
      {/* Icon */}
      <div className="flex items-start justify-between mb-4">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBgColor} transition-transform duration-300 group-hover:scale-110`}
        >
          <Icon className={`h-6 w-6 ${iconColor}`} />
        </div>
      </div>

      {/* Content */}
      <div className="space-y-2">
        <h3 className="text-base font-black text-slate-800 tracking-tight line-clamp-2">
          {title}
        </h3>
        {description && (
          <p className="text-xs font-medium text-slate-400 line-clamp-2">
            {description}
          </p>
        )}
      </div>

      {/* Hover Effect Border */}
      <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-slate-100 group-hover:ring-2 group-hover:ring-indigo-100 transition-all duration-300" />
    </Card>
  );
}
