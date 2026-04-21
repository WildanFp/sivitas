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
import {
  Rocket,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  User,
  Book,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const steps = [
  { id: 1, title: "Personal Info", icon: User },
  { id: 2, title: "Class Selection", icon: Book },
  { id: 3, title: "Preferences", icon: Sparkles },
];

export function WizardModal() {
  const [currentStep, setCurrentStep] = React.useState(1);
  const [isOpen, setIsOpen] = React.useState(false);

  const nextStep = () =>
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const handleComplete = () => {
    toast.success("Setup completed successfully!");
    setIsOpen(false);
    setTimeout(() => setCurrentStep(1), 300);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="rounded-xl border-indigo-100 bg-indigo-50/50 text-indigo-600 font-bold text-xs h-11 px-8 hover:bg-indigo-100 transition-all gap-2 uppercase tracking-widest border-2"
        >
          <Rocket size={16} />
          Launch Setup Wizard
        </Button>
      </DialogTrigger>
      <DialogContent className="rounded-2xl border-slate-100 shadow-2xl sm:max-w-2xl p-0 overflow-hidden">
        {/* Wizard Progress Header */}
        <div className="bg-slate-50 border-b border-slate-100 p-6">
          <div className="flex items-center justify-between relative">
            {/* Progress Line */}
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0" />
            <div
              className="absolute top-1/2 left-0 h-0.5 bg-indigo-600 -translate-y-1/2 z-0 transition-all duration-500"
              style={{
                width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
              }}
            />

            {steps.map((step) => {
              const Icon = step.icon;
              const isActive = currentStep >= step.id;
              const isCurrent = currentStep === step.id;

              return (
                <div
                  key={step.id}
                  className="relative z-10 flex flex-col items-center gap-2"
                >
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                      isCurrent
                        ? "bg-indigo-600 text-white ring-4 ring-indigo-100 shadow-lg scale-110"
                        : isActive
                          ? "bg-indigo-600 text-white"
                          : "bg-white border-2 border-slate-200 text-slate-400",
                    )}
                  >
                    {isActive && step.id < currentStep ? (
                      <CheckCircle2 size={20} />
                    ) : (
                      <Icon size={20} />
                    )}
                  </div>
                  <span
                    className={cn(
                      "text-[10px] font-black uppercase tracking-widest",
                      isCurrent
                        ? "text-indigo-600"
                        : isActive
                          ? "text-slate-600"
                          : "text-slate-400",
                    )}
                  >
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-8 space-y-6">
          <DialogHeader className="space-y-2">
            <DialogTitle className="text-2xl font-black text-slate-800 tracking-tight">
              {currentStep === 1 && "Start your journey"}
              {currentStep === 2 && "Choose your content"}
              {currentStep === 3 && "Finalize your setup"}
            </DialogTitle>
            <DialogDescription className="text-sm font-medium text-slate-400">
              {currentStep === 1 &&
                "We need some basic information to personalize your dashboard."}
              {currentStep === 2 &&
                "Select the subjects and modules you want to follow this semester."}
              {currentStep === 3 &&
                "Review your choices and set your learning preferences."}
            </DialogDescription>
          </DialogHeader>

          {/* Step Content Placeholder */}
          <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-12 flex flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-300">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-indigo-600 mb-4">
              {currentStep === 1 && <User size={32} />}
              {currentStep === 2 && <Book size={32} />}
              {currentStep === 3 && <Sparkles size={32} />}
            </div>
            <h4 className="font-bold text-slate-700">
              Step {currentStep} Content
            </h4>
            <p className="text-xs font-medium text-slate-400 mt-1">
              Interactive content for this step goes here.
            </p>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <Button
              variant="ghost"
              onClick={prevStep}
              disabled={currentStep === 1}
              className="rounded-xl font-bold text-xs text-slate-400 hover:text-slate-600 hover:bg-slate-50 disabled:opacity-0 transition-opacity"
            >
              <ChevronLeft size={16} className="mr-2" />
              Previous
            </Button>

            {currentStep < steps.length ? (
              <Button
                onClick={nextStep}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-11 px-8 shadow-md shadow-indigo-100 transition-all gap-2"
              >
                Next Step
                <ChevronRight size={16} />
              </Button>
            ) : (
              <Button
                onClick={handleComplete}
                className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs rounded-xl h-11 px-8 shadow-md shadow-teal-100 transition-all gap-2"
              >
                Complete Setup
                <CheckCircle2 size={16} />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
