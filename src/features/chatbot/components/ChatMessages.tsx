"use client";

import * as React from "react";
import { Bot, User, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

const mockMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content:
      "Halo! Saya adalah Asisten AI MORA. Unggah dokumen penelitian atau catatan kuliah Anda, dan saya akan membantu menganalisis, meringkas, atau mengekstrak informasi penting darinya.",
    timestamp: "16:00",
  },
  {
    id: "2",
    role: "user",
    content:
      "Bisakah kamu membantu saya menganalisis bab 4 skripsi saya yang baru saya unggah?",
    timestamp: "16:05",
  },
  {
    id: "3",
    role: "assistant",
    content:
      "Tentu! Saya melihat dokumen 'Bab_4_Analisis_Data.pdf'. Berdasarkan analisis saya, bab ini membahas tentang hasil pengujian variabel X terhadap Y dengan temuan utama bahwa terdapat korelasi positif yang signifikan sebesar 0.75. Apakah Anda ingin saya merinci metodologi statistiknya?",
    timestamp: "16:06",
  },
];

export function ChatMessages() {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  return (
    <div
      ref={scrollRef}
      className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent"
    >
      {mockMessages.map((message) => (
        <div
          key={message.id}
          className={cn(
            "flex gap-4 max-w-[85%]",
            message.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto",
          )}
        >
          <Avatar
            className={cn(
              "h-10 w-10 border shadow-sm shrink-0",
              message.role === "assistant"
                ? "border-indigo-100 ring-4 ring-indigo-50"
                : "border-slate-100 ring-4 ring-slate-50",
            )}
          >
            <AvatarFallback
              className={
                message.role === "assistant"
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-400"
              }
            >
              {message.role === "assistant" ? (
                <Bot size={20} />
              ) : (
                <User size={20} />
              )}
            </AvatarFallback>
          </Avatar>

          <div
            className={cn(
              "space-y-1",
              message.role === "user" ? "text-right" : "text-left",
            )}
          >
            <div
              className={cn(
                "p-4 rounded-2xl text-sm font-medium leading-relaxed relative",
                message.role === "user"
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100 rounded-tr-none"
                  : "bg-white border border-slate-100 text-slate-700 shadow-sm rounded-tl-none",
              )}
            >
              {message.role === "assistant" && (
                <div className="absolute -top-6 left-0 flex items-center gap-1.5 py-1 px-2 mb-1">
                  <Sparkles
                    size={12}
                    className="text-indigo-500 fill-indigo-500"
                  />
                  <span className="text-[10px] font-black uppercase tracking-widest text-indigo-500">
                    AI Assistant
                  </span>
                </div>
              )}
              {message.content}
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
              {message.timestamp} •{" "}
              {message.role === "assistant" ? "Terverifikasi" : "Terkirim"}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
