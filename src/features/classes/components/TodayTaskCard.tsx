"use client";

import * as React from "react";
import {
  MoreHorizontal,
  Plus,
  Check,
  MessageSquare,
  FileText,
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const forumItems = [
  {
    id: 1,
    icon: MessageSquare,
    badge: "Baru",
    title: "Kuis jika Anda menjadi motivator",
    subject: "Biografi",
    teacher: "Ibu Diana Smith",
    type: "Tugas",
    action: "Tambah atau Buat",
    actionIcon: Plus,
  },
  {
    id: 2,
    icon: FileText,
    badge: "Pembaruan",
    title: "Diskusi tentang Tren UI/UX",
    subject: "Prinsip Desain",
    teacher: "Bpk. John Doe",
    type: "Tugas",
    action: "Tandai Selesai",
    actionIcon: Check,
  },
  {
    id: 3,
    icon: FileText,
    badge: "Baru",
    title: "Kuis jika Anda menjadi motivator",
    subject: "Biografi",
    teacher: "Ibu Diana Smith",
    type: "Tugas",
    action: "Tambah atau Buat",
    actionIcon: Plus,
  },
  {
    id: 4,
    icon: FileText,
    badge: "Pembaruan",
    title: "Diskusi tentang Tren UI/UX",
    subject: "Prinsip Desain",
    teacher: "Bpk. John Doe",
    type: "Tugas",
    action: "Tandai Selesai",
    actionIcon: Check,
  },
];

const todoItems = [
  {
    id: 1,
    title: "Makalah Riset tentang Komputasi Kuantum",
    subject: "Fisika",
    deadline: "Besok, 10:00",
    status: "Sedang Berjalan",
    statusColor: "text-teal-500",
    statusBg: "bg-teal-50",
  },
  {
    id: 2,
    title: "Tugas Matematika - Kalkulus III",
    subject: "Matematika",
    deadline: "Hari Ini, 23:59",
    status: "Mendesak",
    statusColor: "text-pink-600",
    statusBg: "bg-pink-50",
  },
  {
    id: 3,
    title: "Proyek Grup: Etika AI",
    subject: "Ilmu Komputer",
    deadline: "28 Jan 2026",
    status: "Mendatang",
    statusColor: "text-indigo-600",
    statusBg: "bg-indigo-50",
  },
  {
    id: 4,
    title: "Esai Sejarah: Seni Renaisans",
    subject: "Sejarah",
    deadline: "Selesai",
    status: "Selesai",
    statusColor: "text-teal-600",
    statusBg: "bg-teal-50",
  },
];

const memberItems = [
  {
    id: 1,
    name: "Ibu Diana Smith",
    role: "Pengajar",
    status: "online",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Diana",
  },
  {
    id: 2,
    name: "John Doe",
    role: "Asisten",
    status: "online",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
  },
  {
    id: 3,
    name: "Elena Gilbert",
    role: "Mahasiswa",
    status: "online",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
  },
  {
    id: 4,
    name: "Marcus Aurelius",
    role: "Mahasiswa",
    status: "offline",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
  },
  {
    id: 5,
    name: "Sophia Loren",
    role: "Mahasiswa",
    status: "online",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia",
  },
];

export function TodayTaskCard() {
  const [activeTab, setActiveTab] = React.useState("Forum");
  const tabs = ["Forum", "Tugas", "Anggota"];

  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm flex flex-col bg-white overflow-hidden min-h-[450px]">
      <CardHeader className="p-6 pb-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-slate-800 tracking-tight">
            Tugas Hari Ini
          </CardTitle>
          <div className="flex bg-slate-50 p-1 rounded-xl">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-1.5 text-xs font-semibold rounded-lg transition-all",
                  activeTab === tab
                    ? "bg-white text-indigo-600 shadow-sm"
                    : "text-slate-400 hover:text-slate-600",
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4 pt-2 h-full">
        {activeTab === "Forum" && (
          <div className="space-y-4">
            {forumItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-6 mb-0 p-4 rounded-2xl hover:bg-slate-50 group transition-all"
              >
                {/* Icon and Badge */}
                <div className="relative">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shadow-inner group-hover:bg-white group-hover:shadow-md transition-all">
                    <item.icon size={22} />
                  </div>
                  <Badge className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-pink-500 text-white border-white border-2 text-[8px] font-bold uppercase shadow-sm">
                    {item.badge}
                  </Badge>
                </div>

                {/* Text and Subject */}
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-800 tracking-tight leading-none group-hover:text-indigo-600 transition-colors">
                    {item.title}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {item.subject}
                    </span>
                    <span className="text-[11px] font-medium text-slate-300">
                      •
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {item.teacher}
                    </span>
                  </div>
                </div>

                {/* Task Type */}
                <div className="text-center">
                  <Badge
                    variant="outline"
                    className="border-slate-100 text-slate-500 font-bold text-[10px] uppercase px-3 py-1 rounded-lg"
                  >
                    {item.type}
                  </Badge>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 text-slate-300 hover:text-slate-600 rounded-xl"
                  >
                    <MoreHorizontal size={20} />
                  </Button>
                  <Button
                    className={cn(
                      "h-9 px-4 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2",
                      item.action === "Tambah atau Buat"
                        ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100"
                        : "bg-teal-500 text-white hover:bg-teal-600 shadow-teal-100",
                    )}
                  >
                    <item.actionIcon size={14} strokeWidth={3} />
                    {item.action}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "Tugas" && (
          <div className="space-y-4">
            {todoItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-6 p-4 rounded-2xl hover:bg-slate-50 group transition-all"
              >
                {/* Task Info */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-slate-800 tracking-tight leading-none group-hover:text-indigo-600 transition-colors">
                      {item.title}
                    </p>
                    <Badge
                      className={cn(
                        "text-[8px] font-black uppercase px-1.5 py-0 shadow-none border-none",
                        item.statusBg,
                        item.statusColor,
                      )}
                    >
                      {item.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      {item.subject}
                    </span>
                    <span className="text-[11px] font-medium text-slate-300">
                      •
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">
                      {item.deadline}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 text-slate-300 hover:text-slate-600 rounded-xl"
                  >
                    <MoreHorizontal size={20} />
                  </Button>
                  <Button
                    className={cn(
                      "h-9 px-4 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2",
                      item.status === "Done"
                        ? "bg-slate-100 text-slate-400 hover:bg-slate-200"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50",
                    )}
                  >
                    {item.status === "Done" ? (
                      <>
                        <Check size={14} strokeWidth={3} />
                        Detail
                      </>
                    ) : (
                      <>
                        <Plus size={14} strokeWidth={3} />
                        Lihat Tugas
                      </>
                    )}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "Anggota" && (
          <div className="grid grid-cols-2 gap-4">
            {memberItems.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 group transition-all cursor-pointer border border-transparent hover:border-slate-100"
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-100 shadow-inner group-hover:shadow-md transition-all relative">
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div
                    className={cn(
                      "absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white",
                      member.status === "online"
                        ? "bg-teal-500"
                        : "bg-slate-300",
                    )}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate group-hover:text-indigo-600 transition-colors">
                    {member.name}
                  </p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    {member.role}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-slate-300 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg shrink-0"
                >
                  <MessageSquare size={16} />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
