import * as React from "react";
import {
  Bell,
  Home,
  CheckCheck,
  AlertCircle,
  BookOpen,
  Trophy,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export function DashboardTopbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  const notifications = [
    {
      id: 1,
      title: "Tugas Berhasil Dikirim",
      description: "Algoritma Lanjut: Tahapan 1 telah diunggah.",
      time: "2 menit yang lalu",
      icon: BookOpen,
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      id: 2,
      title: "Penghargaan Akademik Diterima",
      description: "Anda mendapatkan lencana 'Peneliti Terbaik' untuk Q1.",
      time: "1 jam yang lalu",
      icon: Trophy,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      id: 3,
      title: "Diperlukan Revisi",
      description: "Arsitektur Cloud: Pembimbing meminta perubahan.",
      time: "3 jam yang lalu",
      icon: AlertCircle,
      color: "text-rose-600",
      bg: "bg-rose-50",
    },
  ];

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50 px-8 flex items-center justify-between sticky top-0">
      <div className="flex items-center gap-6">
        <SidebarTrigger className="h-9 w-9 border border-slate-200 text-slate-400 hover:text-slate-600 rounded-xl" />

        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink
                href="/"
                className="flex items-center gap-2 text-slate-400"
              >
                <Home size={16} />
                Dashboard
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="font-semibold text-slate-800">
                Kelas
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex items-center gap-4 relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "relative p-2.5 rounded-xl transition-all group",
            isOpen
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200"
              : "bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-white hover:shadow-md",
          )}
        >
          <Bell size={20} />
          <span
            className={cn(
              "absolute top-2 right-2 w-2.5 h-2.5 border-2 rounded-full shadow-sm transition-all animate-pulse",
              isOpen
                ? "bg-white border-indigo-600"
                : "bg-pink-500 border-white group-hover:scale-110",
            )}
          />
        </button>

        {/* Notification Dropdown */}
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute top-14 right-0 w-[400px] bg-white rounded-[32px] border border-slate-100 shadow-2xl shadow-slate-200/50 z-50 overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-top-4 duration-300">
              {/* Header */}
              <div className="p-6 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-slate-800">
                    Notifikasi
                  </h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                    Anda memiliki 3 pembaruan baru
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-lg text-slate-400 hover:text-indigo-600 transition-colors"
                >
                  <CheckCheck size={18} />
                </Button>
              </div>

              {/* List */}
              <div className="max-h-[400px] overflow-y-auto scrollbar-hide">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="p-5 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 group cursor-pointer"
                  >
                    <div className="flex gap-4">
                      <div
                        className={cn(
                          "h-11 w-11 rounded-2xl flex items-center justify-center shrink-0 border-2 border-white shadow-sm ring-1 ring-slate-100",
                          notif.bg,
                          notif.color,
                        )}
                      >
                        <notif.icon size={20} />
                      </div>
                      <div className="space-y-1 pr-4">
                        <h4 className="text-xs font-black text-slate-800 leading-tight">
                          {notif.title}
                        </h4>
                        <p className="text-[11px] font-medium text-slate-500 leading-relaxed">
                          {notif.description}
                        </p>
                        <p className="text-[10px] font-bold text-indigo-500 pt-1 flex items-center gap-1.5 uppercase tracking-widest">
                          <Bell size={10} />
                          {notif.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="p-4 bg-slate-50/50">
                <Button className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 group">
                  Lihat Semua Aktivitas
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
