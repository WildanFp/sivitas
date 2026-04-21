"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Info } from "lucide-react";

export function SimpleModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="rounded-xl border-slate-100 font-bold text-xs h-10 px-6 hover:bg-slate-50 transition-all gap-2"
        >
          <Info size={14} className="text-indigo-600" />
          Simple Modal
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-2xl border-slate-100 shadow-2xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">
            Information
          </DialogTitle>
          <DialogDescription className="text-sm font-medium text-slate-400">
            This is a simple informational modal intended to provide quick
            context or feedback to the user.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 text-sm text-slate-600 font-medium leading-relaxed">
          <p>
            You can use this pattern for announcements, quick tips, or simple
            confirmations where minimal interaction is required.
          </p>
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            className="rounded-xl border-slate-100 font-bold text-xs h-10 px-6"
          >
            Dismiss
          </Button>
          <Button
            type="button"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all"
          >
            Understood
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
