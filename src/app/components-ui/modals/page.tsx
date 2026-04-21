"use client";

import React from "react";
import { SimpleModal } from "./components/SimpleModal";
import { FormModal } from "./components/FormModal";
import { WizardModal } from "./components/WizardModal";
import { SizeGallery } from "./components/SizeGallery";
import { StackedModalFlow } from "./components/StackedModalFlow";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Layout,
  Boxes,
  ListChecks,
  Maximize,
  ClipboardList,
  Sparkles,
} from "lucide-react";

export default function ModalsGallery() {
  return (
    <div className="p-6 min-h-screen bg-slate-50/50 dark:bg-black/50">
      <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Modals & Dialogs
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <Layout size={12} />
                Portal Pembimbing
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400">
              Interactive overlay patterns from simple alerts to complex
              multi-step workflows.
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
              All Patterns
            </TabsTrigger>
            <TabsTrigger
              value="sizing"
              className="px-6 py-2 text-xs font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm transition-all"
            >
              Sizing Gallery
            </TabsTrigger>
            <TabsTrigger
              value="workflows"
              className="px-6 py-2 text-xs font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm transition-all"
            >
              Complex Workflows
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-12 m-0 mt-8 outline-none">
            {/* Quick Access Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {/* Basics Column */}
              <section className="space-y-6">
                <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest mb-4">
                  <Boxes className="w-3.5 h-3.5" />
                  Basic Interactions
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-800">
                      Informational
                    </h4>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">
                      Simple dialogs for status updates or announcements.
                    </p>
                  </div>
                  <SimpleModal />
                </div>
              </section>

              {/* Advanced Column */}
              <section className="space-y-6">
                <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest mb-4">
                  <ListChecks className="w-3.5 h-3.5" />
                  Form Integration
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6">
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-800">
                      Data Entry
                    </h4>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">
                      Embedding forms within modals for contextual actions.
                    </p>
                  </div>
                  <FormModal />
                </div>
              </section>

              {/* Wizard Column */}
              <section className="space-y-6">
                <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest mb-4">
                  <Sparkles className="w-3.5 h-3.5" />
                  Guided Workflows
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-6 text-center">
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-800">
                      Multi-step Setup
                    </h4>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">
                      Break down complex processes into small units.
                    </p>
                  </div>
                  <WizardModal />
                </div>
              </section>
            </div>

            {/* Sizing Gallery Integration */}
            <section className="space-y-6">
              <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest mb-4">
                <Maximize className="w-3.5 h-3.5" />
                Response Sizing
              </div>
              <SizeGallery />
            </section>
          </TabsContent>

          <TabsContent
            value="sizing"
            className="m-0 mt-8 outline-none animate-in fade-in duration-500"
          >
            <SizeGallery />
          </TabsContent>

          <TabsContent
            value="workflows"
            className="m-0 mt-8 outline-none grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-500"
          >
            <div className="space-y-4">
              <h3 className="text-lg font-black text-slate-800 tracking-tight">
                Form Modals
              </h3>
              <p className="text-sm text-slate-400 font-medium">
                Use these for quick data entry without leaving the page context.
              </p>
              <FormModal />
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-black text-slate-800 tracking-tight">
                Setup Wizards
              </h3>
              <p className="text-sm text-slate-400 font-medium">
                Perfect for on-boarding or multi-page configurations.
              </p>
              <WizardModal />
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-black text-slate-800 tracking-tight">
                Stacked Position Flow
              </h3>
              <p className="text-sm text-slate-400 font-medium">
                Sequential modals changing screen positions (Top {"->"} Center{" "}
                {"->"} Bottom).
              </p>
              <StackedModalFlow />
            </div>
          </TabsContent>
        </Tabs>

        {/* Footer Info */}
        <footer className="pt-12 border-t flex flex-col items-center text-center space-y-4">
          <div className="p-3 rounded-full bg-primary/10 text-primary">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold">Best Practices for Modals</h3>
            <p className="text-sm text-slate-500 max-w-2xl">
              Always provide a clear way to dismiss overlays. Use Wizards only
              for truly sequential tasks to avoid user fatigue. Align modal size
              with the amount of content provided.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
