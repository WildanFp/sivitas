"use client";

import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  BookOpen,
  User,
  Calendar,
  Clock,
  MapPin,
  GripVertical,
  FlaskConical,
  Binary,
  Globe,
  PenTool,
  Atom,
  Calculator,
  Laptop,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Subject {
  id: string;
  code: string;
  name: string;
  teacher: string;
  sks: number;
  day: string;
  time: string;
  group: string;
  room: string;
}

interface DraggableSubjectCardProps {
  subject: Subject;
  isCompact?: boolean;
}

const getSubjectTheme = (code: string | null | undefined) => {
  if (!code) {
    return {
      color: "bg-slate-500",
      lightColor: "bg-slate-50",
      textColor: "text-slate-600",
      borderColor: "border-slate-100",
      icon: BookOpen,
    };
  }

  const prefix = code.split(/\d/)[0].toUpperCase();
  switch (prefix) {
    case "KUP":
      return {
        color: "bg-rose-500",
        lightColor: "bg-rose-50",
        textColor: "text-rose-600",
        borderColor: "border-rose-100",
        icon: FlaskConical,
      };
    case "KUB":
      return {
        color: "bg-teal-500",
        lightColor: "bg-teal-50",
        textColor: "text-teal-600",
        borderColor: "border-teal-100",
        icon: FlaskConical,
      };
    case "MATH":
      return {
        color: "bg-blue-500",
        lightColor: "bg-blue-50",
        textColor: "text-blue-600",
        borderColor: "border-blue-100",
        icon: Calculator,
      };
    case "PHYS":
      return {
        color: "bg-purple-500",
        lightColor: "bg-purple-50",
        textColor: "text-purple-600",
        borderColor: "border-purple-100",
        icon: Atom,
      };
    case "CHEM":
      return {
        color: "bg-emerald-500",
        lightColor: "bg-emerald-50",
        textColor: "text-emerald-600",
        borderColor: "border-emerald-100",
        icon: FlaskConical,
      };
    case "HIST":
      return {
        color: "bg-amber-500",
        lightColor: "bg-amber-50",
        textColor: "text-amber-600",
        borderColor: "border-amber-100",
        icon: Globe,
      };
    case "CS":
      return {
        color: "bg-indigo-500",
        lightColor: "bg-indigo-50",
        textColor: "text-indigo-600",
        borderColor: "border-indigo-100",
        icon: Laptop,
      };
    case "DS":
      return {
        color: "bg-rose-500",
        lightColor: "bg-rose-50",
        textColor: "text-rose-600",
        borderColor: "border-rose-100",
        icon: Binary,
      };
    case "ENG":
      return {
        color: "bg-cyan-500",
        lightColor: "bg-cyan-50",
        textColor: "text-cyan-600",
        borderColor: "border-cyan-100",
        icon: PenTool,
      };
    default:
      return {
        color: "bg-slate-500",
        lightColor: "bg-slate-50",
        textColor: "text-slate-600",
        borderColor: "border-slate-100",
        icon: BookOpen,
      };
  }
};

export function DraggableSubjectCard({
  subject,
  isCompact,
}: DraggableSubjectCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: subject.id });

  const theme = getSubjectTheme(subject.code);
  const Icon = theme.icon;

  const style = {
    transform: CSS.Translate.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "relative group select-none",
        isDragging && "opacity-50 scale-[1.02] rotate-1",
      )}
    >
      <Card
        className={cn(
          "rounded-2xl border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white overflow-hidden",
          isDragging && "ring-2 ring-indigo-500 shadow-2xl",
        )}
      >
        <div className="flex">
          {/* Side Accent */}
          <div className={cn("w-1.5 shrink-0", theme.color)} />

          <div className="p-4 flex gap-4 w-full">
            <div
              {...attributes}
              {...listeners}
              className="flex items-center text-slate-300 hover:text-slate-500 cursor-grab active:cursor-grabbing shrink-0"
            >
              <GripVertical size={20} />
            </div>

            <div className="flex-1 min-w-0 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={cn(
                      "p-2 rounded-xl shrink-0 transition-transform group-hover:scale-110 duration-300",
                      theme.lightColor,
                      theme.textColor,
                    )}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge
                        variant="outline"
                        className={cn(
                          "font-black text-[9px] px-2 h-5 rounded-full shrink-0 border-none",
                          theme.lightColor,
                          theme.textColor,
                        )}
                      >
                        {subject.code}
                      </Badge>
                      <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                        {subject.group}
                      </span>
                    </div>
                    <h4 className="font-black text-slate-800 text-sm truncate tracking-tight group-hover:text-indigo-600 transition-colors">
                      {subject.name}
                    </h4>
                  </div>
                </div>
                <div
                  className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-black shrink-0 shadow-sm",
                    theme.color,
                    "text-white",
                  )}
                >
                  {subject.sks} SKS
                </div>
              </div>

              {!isCompact && (
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-1 border-t border-slate-50">
                  <div className="flex items-center gap-2 min-w-0 group/info">
                    <div className="p-1 rounded-md bg-slate-50 text-slate-400 group-hover/info:text-indigo-500 group-hover/info:bg-indigo-50 transition-colors">
                      <User size={12} />
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 truncate">
                      {subject.teacher}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 min-w-0 group/info">
                    <div className="p-1 rounded-md bg-slate-50 text-slate-400 group-hover/info:text-indigo-500 group-hover/info:bg-indigo-50 transition-colors">
                      <Calendar size={12} />
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 truncate">
                      {subject.day}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 min-w-0 group/info">
                    <div className="p-1 rounded-md bg-slate-50 text-slate-400 group-hover/info:text-indigo-500 group-hover/info:bg-indigo-50 transition-colors">
                      <Clock size={12} />
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 truncate">
                      {subject.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 min-w-0 group/info">
                    <div className="p-1 rounded-md bg-slate-50 text-slate-400 group-hover/info:text-indigo-500 group-hover/info:bg-indigo-50 transition-colors">
                      <MapPin size={12} />
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 truncate">
                      {subject.room}
                    </span>
                  </div>
                </div>
              )}

              {isCompact && (
                <div className="flex items-center gap-4 pt-1 border-t border-slate-50">
                  <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-400">
                    <Calendar size={12} className={theme.textColor} />
                    {subject.day.substring(0, 3).toUpperCase()}
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-black text-slate-400">
                    <Clock size={12} className={theme.textColor} />
                    {subject.time.split(" ")[0]}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
