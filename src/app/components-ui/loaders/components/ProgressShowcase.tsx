"use client";

import * as React from "react";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";

export function ProgressShowcase() {
  const [progress, setProgress] = React.useState(13);

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(66), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-8">
      {/* Basic Progress */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-800">
              Standard Progress
            </h4>
            <p className="text-xs text-slate-400 font-medium">
              Standard determinate progress indicator.
            </p>
          </div>
          <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg tabular-nums">
            {progress}%
          </span>
        </div>
        <Progress
          value={progress}
          className="h-3 bg-slate-50 [&>div]:bg-indigo-600"
        />
        <div className="flex items-center gap-4 pt-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0">
            Adjust Demo:
          </span>
          <Slider
            value={[progress]}
            onValueChange={(v) => setProgress(v[0])}
            max={100}
            step={1}
            className="w-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Indeterminate */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm">
          <h4 className="text-sm font-bold text-slate-800">Indeterminate</h4>
          <p className="text-xs text-slate-400 font-medium leading-relaxed">
            Used when wait time is unknown.
          </p>
          <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden relative border border-slate-100/50">
            <div className="absolute top-0 h-full bg-indigo-600 animate-progress-indeterminate w-1/3 rounded-full" />
          </div>
        </div>

        {/* Multi-step Mini */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 shadow-sm">
          <h4 className="text-sm font-bold text-slate-800">Segmented</h4>
          <p className="text-xs text-slate-400 font-medium leading-relaxed">
            Showing progress through discrete tasks.
          </p>
          <div className="flex gap-2 h-2">
            <div className="flex-1 bg-indigo-600 rounded-full" />
            <div className="flex-1 bg-indigo-600 rounded-full" />
            <div className="flex-1 bg-indigo-600/20 rounded-full relative overflow-hidden">
              <div className="absolute top-0 left-0 h-full bg-indigo-600 w-1/2" />
            </div>
            <div className="flex-1 bg-slate-50 rounded-full border border-slate-100" />
          </div>
          <div className="flex justify-between">
            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">
              Step 3 of 4
            </span>
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
              75%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
