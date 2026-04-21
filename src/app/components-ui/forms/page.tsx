"use client";

import React from "react";
import { LoginForm } from "./components/LoginForm";
import { RegisterForm } from "./components/RegisterForm";
import { ProfileSettingsForm } from "./components/ProfileSettingsForm";
import { ContactForm } from "./components/ContactForm";
import { AdvancedControlsForm } from "./components/AdvancedControlsForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ClipboardList,
  UserPlus,
  UserCog,
  MessageSquare,
  Settings2,
} from "lucide-react";

export default function FormsGallery() {
  return (
    <div className="p-6 min-h-screen bg-slate-50/50 dark:bg-black/50">
      <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Forms Gallery
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                <ClipboardList size={12} />
                Portal Pembimbing
              </span>
            </h1>
            <p className="text-sm font-medium text-slate-400">
              A comprehensive collection of form patterns built with shadcn/ui
              and react-hook-form.
            </p>
          </div>
        </div>

        {/* Categories Tabs */}
        <Tabs defaultValue="all" className="space-y-8">
          <TabsList className="bg-white/50 backdrop-blur-sm dark:bg-zinc-900/50 h-11 p-1 border border-slate-100 rounded-xl shadow-sm">
            <TabsTrigger
              value="all"
              className="px-6 py-2 text-xs font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm transition-all"
            >
              All Forms
            </TabsTrigger>
            <TabsTrigger
              value="auth"
              className="px-6 py-2 text-xs font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm transition-all"
            >
              Authentication
            </TabsTrigger>
            <TabsTrigger
              value="profile"
              className="px-6 py-2 text-xs font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm transition-all"
            >
              Profile
            </TabsTrigger>
            <TabsTrigger
              value="support"
              className="px-6 py-2 text-xs font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm transition-all"
            >
              Support
            </TabsTrigger>
            <TabsTrigger
              value="advanced"
              className="px-6 py-2 text-xs font-bold rounded-lg data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm transition-all"
            >
              Advanced
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-12 m-0 mt-8 outline-none">
            {/* Grid Layout for All Forms */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
              <section className="space-y-6">
                <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest mb-4">
                  <UserPlus className="w-3.5 h-3.5" />
                  Authentication
                </div>
                <div className="space-y-8">
                  <LoginForm />
                  <RegisterForm />
                </div>
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest mb-4">
                  <UserCog className="w-3.5 h-3.5" />
                  User Profile
                </div>
                <ProfileSettingsForm />
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest mb-4">
                  <MessageSquare className="w-3.5 h-3.5" />
                  Support
                </div>
                <ContactForm />
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-2 text-indigo-600 font-black text-[10px] uppercase tracking-widest mb-4">
                  <Settings2 className="w-3.5 h-3.5" />
                  Complex Controls
                </div>
                <AdvancedControlsForm />
              </section>
            </div>
          </TabsContent>

          <TabsContent
            value="auth"
            className="m-0 mt-8 space-y-8 outline-none max-w-md mx-auto"
          >
            <LoginForm />
            <RegisterForm />
          </TabsContent>

          <TabsContent
            value="profile"
            className="m-0 mt-8 outline-none max-w-2xl mx-auto"
          >
            <ProfileSettingsForm />
          </TabsContent>

          <TabsContent
            value="support"
            className="m-0 mt-8 outline-none max-w-md mx-auto"
          >
            <ContactForm />
          </TabsContent>

          <TabsContent
            value="advanced"
            className="m-0 mt-8 outline-none max-w-md mx-auto"
          >
            <AdvancedControlsForm />
          </TabsContent>
        </Tabs>

        {/* Footer Info */}
        <footer className="pt-12 border-t flex flex-col items-center text-center space-y-4">
          <div className="p-3 rounded-full bg-primary/10 text-primary">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold">Building Custom Forms?</h3>
            <p className="text-sm text-slate-500 max-w-md">
              Refer to the <code>/components/ui/form.tsx</code> component for
              the underlying structure and Shadcn UI documentation for more
              patterns.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
