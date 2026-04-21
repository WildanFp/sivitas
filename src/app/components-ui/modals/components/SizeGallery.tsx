"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Maximize2 } from "lucide-react";

type ModalSize = "sm" | "md" | "lg" | "xl" | "full";

export function SizeGallery() {
  const [activeSize, setActiveSize] = React.useState<ModalSize | null>(null);

  const sizes: { id: ModalSize; label: string; class: string }[] = [
    { id: "sm", label: "Small", class: "sm:max-w-sm" },
    { id: "md", label: "Medium", class: "sm:max-w-md" },
    { id: "lg", label: "Large", class: "sm:max-w-lg" },
    { id: "xl", label: "Extra Large", class: "sm:max-w-2xl" },
    { id: "full", label: "Full Width", class: "max-w-[calc(100%-4rem)]" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {sizes.map((size) => (
        <Dialog
          key={size.id}
          open={activeSize === size.id}
          onOpenChange={(open) => setActiveSize(open ? size.id : null)}
        >
          <DialogTrigger asChild>
            <Button
              variant="outline"
              className="flex flex-col items-center justify-center p-8 h-auto gap-3 rounded-2xl border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-indigo-600 group-hover:scale-110 transition-all">
                <Maximize2 size={20} />
              </div>
              <div className="text-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-indigo-600/60 block">
                  Modal Size
                </span>
                <span className="text-sm font-bold text-slate-800">
                  {size.label}
                </span>
              </div>
            </Button>
          </DialogTrigger>
          <DialogContent
            className={
              size.class +
              " rounded-2xl border-slate-100 shadow-2xl p-0 overflow-hidden"
            }
          >
            <DialogHeader className="p-8 pb-4">
              <DialogTitle className="text-2xl font-black text-slate-800 tracking-tight">
                {size.label} Size
              </DialogTitle>
              <DialogDescription className="text-sm font-medium text-slate-400">
                This is a demonstration of the <strong>{size.id}</strong> width
                configuration for the dialog content.
              </DialogDescription>
            </DialogHeader>
            <div className="p-8 pt-0 space-y-4">
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-12 flex items-center justify-center text-center font-bold text-slate-400 text-xs italic">
                Content container adapting to {size.label} width
              </div>
              <div className="flex justify-end pt-4 border-t border-slate-100/50">
                <Button
                  onClick={() => setActiveSize(null)}
                  className="h-10 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-8"
                >
                  Dismiss
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
