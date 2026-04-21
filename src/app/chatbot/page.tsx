"use client";

import * as React from "react";
import {
  Sparkles,
  MessageSquare,
  Info,
  Settings2,
  Maximize2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatMessages } from "@/features/chatbot/components/ChatMessages";
import { ChatInput } from "@/features/chatbot/components/ChatInput";
import { DocumentSidebar } from "@/features/chatbot/components/DocumentSidebar";

export default function ChatbotPage() {
  return (
    <div className="h-screen flex flex-col bg-[#fafbfc]">
      {/* Top Header Section */}
      <div className="px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 bg-white shadow-sm shrink-0">
        <div>
          <h1 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-3 italic">
            AI Analysis Assistant
            <span className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100 italic">
              <Sparkles size={11} className="fill-indigo-500" />
              Portal AI MORA
            </span>
          </h1>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">
            Analisis dokumen akademik, rangkum penelitian, dan ekstrak wawasan
            cerdas
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 rounded-xl border-slate-100 text-slate-400 hover:text-indigo-600 transition-all"
          >
            <Settings2 size={18} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 rounded-xl border-slate-100 text-slate-400 hover:text-indigo-600 transition-all"
          >
            <Maximize2 size={18} />
          </Button>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 overflow-hidden">
        <div className="max-w-[1700px] h-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Main Chat Pane */}
          <div className="lg:col-span-8 xl:col-span-9 flex flex-col min-h-0 border-r border-slate-100 bg-white">
            {/* Chat Info Bar */}
            <div className="px-6 py-3 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Sistem Aktif
                </span>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-[10px] font-bold text-slate-400">
                  Model: GPT-4o MORA-Core
                </p>
              </div>
            </div>

            {/* Messages Area */}
            <ChatMessages />

            {/* Input Area */}
            <ChatInput />
          </div>

          {/* Document Analysis Sidebar */}
          <div className="lg:col-span-4 xl:col-span-3 h-full overflow-y-auto p-6 bg-slate-50/30 scrollbar-none">
            <div className="flex items-center gap-2 mb-6">
              <MessageSquare size={18} className="text-indigo-600" />
              <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">
                Manajemen Analisis
              </h3>
            </div>

            <DocumentSidebar />

            <div className="mt-8 bg-indigo-600 rounded-2xl p-6 text-white relative overflow-hidden group shadow-lg shadow-indigo-100 italic">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 blur-2xl group-hover:scale-150 transition-transform duration-700" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles
                    size={16}
                    className="text-yellow-400 fill-yellow-400"
                  />
                  <h4 className="text-xs font-black uppercase tracking-wider">
                    Tips AI
                  </h4>
                </div>
                <p className="text-[10px] font-medium text-indigo-100 opacity-90 leading-relaxed italic">
                  Gunakan perintah &quot;berikan ringkasan eksekutif&quot; untuk
                  mendapatkan poin penting dari dokumen yang baru saja diunggah
                  secara instan.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
              <Info size={16} className="text-slate-400 shrink-0 mt-0.5" />
              <p className="text-[10px] font-medium text-slate-500 leading-relaxed italic">
                Privasi Anda terjaga. Dokumen yang diunggah hanya diproses untuk
                sesi analisis ini dan akan dienkripsi secara aman.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
