"use client";

import React from "react";
import { SkeletonShowcase } from "./components/SkeletonShowcase";
import { SpinnerShowcase } from "./components/SpinnerShowcase";
import { ProgressShowcase } from "./components/ProgressShowcase";
import { CustomLoaders } from "./components/CustomLoaders";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Box, Activity, Layers, ClipboardList } from "lucide-react";

export default function LoadersGallery() {
  return (
    <div className="p-6 min-h-screen bg-slate-50/50 dark:bg-black/50">
      <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Loading Indicators
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <Loader2 size={12} className="animate-spin" />
                Portal Pembimbing
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400">
              Provide visual feedback during data fetching, processing, and
              system transitions.
            </p>
          </div>
        </div>

        {/* Gallery Categories */}
        <Tabs defaultValue="all" className="space-y-8">
          <TabsList className="bg-white/50 backdrop-blur-sm dark:bg-zinc-900/50 h-11 p-1 border border-slate-100 rounded-xl shadow-sm">
            <TabsTrigger
              value="all"
              className="px-6 py-2 text-xs font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm transition-all"
            >
              All Variants
            </TabsTrigger>
            <TabsTrigger
              value="skeletons"
              className="px-6 py-2 text-xs font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm transition-all"
            >
              Skeletons
            </TabsTrigger>
            <TabsTrigger
              value="progress"
              className="px-6 py-2 text-xs font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm transition-all"
            >
              Progress
            </TabsTrigger>
            <TabsTrigger
              value="animations"
              className="px-6 py-2 text-xs font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm transition-all"
            >
              Animations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-12 m-0 mt-8 outline-none">
            {/* Skeletons Section */}
            <section className="space-y-6">
              <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest mb-4">
                <Layers className="w-3.5 h-3.5" />
                Skeleton Loading (Content Placeholders)
              </div>
              <SkeletonShowcase />
            </section>

            {/* Spinners & Progress */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
              <section className="space-y-6 xl:col-span-1">
                <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest mb-4">
                  <Box className="w-3.5 h-3.5" />
                  Spinners & Icons
                </div>
                <SpinnerShowcase />
              </section>

              <section className="space-y-6 xl:col-span-2">
                <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest mb-4">
                  <Activity className="w-3.5 h-3.5" />
                  Progress Indicators
                </div>
                <ProgressShowcase />
              </section>
            </div>

            {/* Custom Animations */}
            <section className="space-y-6">
              <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest mb-4">
                <Loader2 className="w-3.5 h-3.5" />
                Custom & Micro-Animations
              </div>
              <CustomLoaders />
            </section>
          </TabsContent>

          <TabsContent
            value="skeletons"
            className="m-0 mt-8 outline-none animate-in fade-in duration-500"
          >
            <SkeletonShowcase />
          </TabsContent>

          <TabsContent
            value="progress"
            className="m-0 mt-8 outline-none animate-in fade-in duration-500"
          >
            <ProgressShowcase />
          </TabsContent>

          <TabsContent
            value="animations"
            className="m-0 mt-8 space-y-8 outline-none animate-in fade-in duration-500"
          >
            <SpinnerShowcase />
            <CustomLoaders />
          </TabsContent>
        </Tabs>

        {/* Footer Info */}
        <footer className="pt-12 border-t flex flex-col items-center text-center space-y-4">
          <div className="p-3 rounded-full bg-primary/10 text-primary">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold">UX tip: The 1-Second Rule</h3>
            <p className="text-sm text-slate-500 max-w-2xl">
              Use spinners for short processes (under 1 second), and progress
              bars for longer waits. Skeletons are best for initial page loads
              to reduce perceived wait time.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
