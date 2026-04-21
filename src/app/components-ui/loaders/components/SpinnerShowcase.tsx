"use client";

import { Loader2, RefreshCcw, Loader, CircleDashed } from "lucide-react";

export function SpinnerShowcase() {
  const spinners = [
    {
      icon: Loader2,
      label: "Default Spin",
      class: "animate-spin text-indigo-600",
    },
    {
      icon: RefreshCcw,
      label: "CCW Spin",
      class: "animate-spin text-indigo-500 duration-1000",
    },
    {
      icon: Loader,
      label: "Step Spin",
      class: "animate-spin text-slate-400 [animation-timing-function:steps(8)]",
    },
    {
      icon: CircleDashed,
      label: "Dashed Spin",
      class: "animate-spin text-indigo-400",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {spinners.map((spinner) => {
        const Icon = spinner.icon;
        return (
          <div
            key={spinner.label}
            className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col items-center justify-center gap-4 group hover:border-indigo-100 transition-all shadow-sm"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Icon size={24} className={spinner.class} />
            </div>
            <div className="text-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-0.5">
                Variant
              </span>
              <span className="text-xs font-bold text-slate-700">
                {spinner.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
