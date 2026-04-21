"use client";

import React from "react";

export function CustomLoaders() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Bouncing Dots */}
      <div className="bg-white rounded-2xl border border-slate-100 p-8 h-40 flex flex-col items-center justify-center gap-6 shadow-sm group hover:border-indigo-100 transition-all">
        <div className="flex gap-2">
          <div className="w-3 h-3 bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]" />
          <div className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
          <div className="w-3 h-3 bg-indigo-400 rounded-full animate-bounce" />
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
          Bouncing Dots
        </span>
      </div>

      {/* Pulse Ripple */}
      <div className="bg-white rounded-2xl border border-slate-100 p-8 h-40 flex flex-col items-center justify-center gap-6 shadow-sm group hover:border-indigo-100 transition-all">
        <div className="relative w-10 h-10">
          <div className="absolute inset-0 bg-indigo-600 rounded-full animate-ping opacity-20" />
          <div className="relative w-10 h-10 bg-indigo-600 rounded-full border-4 border-indigo-100 flex items-center justify-center" />
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
          Pulse Ripple
        </span>
      </div>

      {/* Squish Bar */}
      <div className="bg-white rounded-2xl border border-slate-100 p-8 h-40 flex flex-col items-center justify-center gap-6 shadow-sm group hover:border-indigo-100 transition-all">
        <div className="flex items-end gap-1.5 h-8">
          <div className="w-1.5 bg-indigo-600 h-3 animate-loader-bar-1" />
          <div className="w-1.5 bg-indigo-500 h-6 animate-loader-bar-2" />
          <div className="w-1.5 bg-indigo-400 h-4 animate-loader-bar-3" />
          <div className="w-1.5 bg-indigo-500 h-8 animate-loader-bar-2" />
          <div className="w-1.5 bg-indigo-600 h-5 animate-loader-bar-1" />
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
          Audio Waves
        </span>
      </div>
    </div>
  );
}
