"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Layers,
  ChevronRight,
  CheckCircle2,
  ArrowUp,
  ArrowDown,
  Move,
} from "lucide-react";
import { toast } from "sonner";

export function StackedModalFlow() {
  const [openTop, setOpenTop] = React.useState(false);
  const [openCenter, setOpenCenter] = React.useState(false);
  const [openBottom, setOpenBottom] = React.useState(false);

  const resetAll = () => {
    setOpenTop(false);
    setOpenCenter(false);
    setOpenBottom(false);
    setTimeout(() => toast.info("All modals cleared"), 300);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <Button
        onClick={() => {
          resetAll();
          setTimeout(() => setOpenTop(true), 100);
        }}
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-11 px-8 shadow-md shadow-indigo-100 transition-all gap-2 uppercase tracking-widest"
      >
        <Layers size={16} />
        Start Overlaid Flow
      </Button>

      {/* Step 1: Top Modal */}
      <Dialog open={openTop} onOpenChange={setOpenTop}>
        <DialogContent
          hideOverlay={true}
          className="rounded-2xl border-slate-100 shadow-2xl sm:max-w-md top-[15%] translate-y-0 transition-all duration-500 ease-in-out"
        >
          <DialogHeader>
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center mb-2">
              <ArrowUp size={20} />
            </div>
            <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">
              Step 1: Top Position
            </DialogTitle>
            <DialogDescription className="text-sm font-medium text-slate-400">
              Modals will now stack. Continue to see the next one.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 text-sm text-slate-600 font-medium">
            This modal will stay open when you move to the center.
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenTop(false)}
              className="rounded-xl border-slate-100 text-xs font-bold"
            >
              Close
            </Button>
            <Button
              onClick={() => setOpenCenter(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl gap-2 px-6"
            >
              Continue
              <ChevronRight size={14} />
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Step 2: Center Modal */}
      <Dialog open={openCenter} onOpenChange={setOpenCenter}>
        <DialogContent
          hideOverlay={true}
          className="rounded-2xl border-slate-100 shadow-2xl sm:max-w-md transition-all duration-500 ease-in-out"
        >
          <DialogHeader>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
              <Move size={20} />
            </div>
            <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">
              Step 2: Center Position
            </DialogTitle>
            <DialogDescription className="text-sm font-medium text-slate-400">
              Notice that Step 1 is still visible behind this one.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 text-sm text-slate-600 font-medium">
            Stacking provides context for sequential multi-part tasks.
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenCenter(false)}
              className="rounded-xl border-slate-100 text-xs font-bold"
            >
              Close Center
            </Button>
            <Button
              onClick={() => setOpenBottom(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl gap-2 px-6"
            >
              Continue
              <ChevronRight size={14} />
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Step 3: Bottom Modal */}
      <Dialog open={openBottom} onOpenChange={setOpenBottom}>
        <DialogContent
          hideOverlay={true}
          className="rounded-2xl border-slate-100 shadow-2xl sm:max-w-md top-auto bottom-[10%] translate-y-0 transition-all duration-500 ease-in-out"
        >
          <DialogHeader>
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-2">
              <ArrowDown size={20} />
            </div>
            <DialogTitle className="text-xl font-black text-slate-800 tracking-tight">
              Step 3: Bottom Position
            </DialogTitle>
            <DialogDescription className="text-sm font-medium text-slate-400">
              Final result: All three modals are visible at once.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 text-sm text-slate-600 font-medium">
            Click finish to clear all active overlays.
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenBottom(false)}
              className="rounded-xl border-slate-100 text-xs font-bold"
            >
              Close Bottom
            </Button>
            <Button
              onClick={() => {
                toast.success("Stacking sequence finalized!");
                resetAll();
              }}
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl gap-2 px-6"
            >
              Finish & Clear All
              <CheckCircle2 size={14} />
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
