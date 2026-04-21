"use client";

import * as React from "react";
import { Send, Upload, Trash2, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function ChatInput() {
  const [value, setValue] = React.useState("");
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  };

  return (
    <div className="p-4 md:p-6 border-t border-slate-100 bg-white shadow-[0_-4px_24px_-10px_rgba(0,0,0,0.05)] rounded-b-2xl">
      {/* Quick Actions Bar */}
      <div className="flex items-center gap-2 mb-4">
        <Button
          variant="outline"
          size="sm"
          className="h-8 rounded-lg text-[10px] font-black border-slate-100 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 gap-1.5 uppercase tracking-widest px-3"
        >
          <Upload size={12} />
          Unggah Dokumen
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="h-8 rounded-lg text-[10px] font-black border-slate-100 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 gap-1.5 uppercase tracking-widest px-3"
        >
          <Layers size={12} />
          Template Analisis
        </Button>
        <div className="ml-auto flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-slate-300 hover:text-red-500 hover:bg-red-50"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </div>

      <div className="relative flex items-end gap-3">
        <div className="relative flex-1 group">
          <Textarea
            ref={textareaRef}
            placeholder="Tanyakan sesuatu tentang dokumen Anda..."
            className="w-full min-h-[56px] max-h-32 pr-12 py-4 rounded-xl bg-slate-50 border-none focus-visible:ring-indigo-600/20 text-sm font-medium resize-none transition-all placeholder:text-slate-400"
            value={value}
            onChange={handleInput}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                // Handle send
              }
            }}
          />
          <div className="absolute right-3 bottom-3 flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-300">
              {value.length}/1000
            </span>
          </div>
        </div>
        <Button
          className="h-14 w-14 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-100 shrink-0 transition-transform active:scale-95"
          disabled={!value.trim()}
        >
          <Send size={24} />
        </Button>
      </div>
      <p className="text-center text-[9px] font-bold text-slate-300 uppercase tracking-[0.2em] mt-3">
        AI MORA dapat melakukan kesalahan. Verifikasi informasi penting.
      </p>
    </div>
  );
}
