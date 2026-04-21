"use client";

import { useState } from "react";
import { GraduationCap, BookOpen, Dumbbell } from "lucide-react";
import { TabButton, TabPbl, TabDosen } from "@/features/blok/components";

type ActiveTab = "pbl" | "tutor-pbl" | "trainer";

interface MahasiswaSectionProps {
    idBlok: number;
    totalPbl: number;
}

export function MahasiswaSection({ idBlok, totalPbl }: MahasiswaSectionProps) {
    const [activeTab, setActiveTab] = useState<ActiveTab>("pbl");

    const tabs: { value: ActiveTab; label: string; icon: any }[] = [
        { value: "pbl", label: "PBL", icon: GraduationCap },
        { value: "tutor-pbl", label: "Tutor PBL", icon: BookOpen },
        { value: "trainer", label: "Trainer Skill Lab", icon: Dumbbell },
    ];

    return (
        <div className="space-y-5">
            {/* Sub-tab navigation */}
            <div className="flex items-center gap-1.5 bg-slate-50 rounded-2xl p-1.5 border border-slate-100 w-fit">
                {tabs.map((tab) => (
                    <TabButton
                        key={tab.value}
                        active={activeTab === tab.value}
                        onClick={() => setActiveTab(tab.value)}
                        icon={tab.icon}
                        label={tab.label}
                    />
                ))}
            </div>

            {/* Tab content */}
            <div className="animate-in fade-in duration-300">
                {activeTab === "pbl" && <TabPbl idBlok={idBlok} totalPbl={totalPbl} />}
                {activeTab === "tutor-pbl" && <TabDosen idBlok={idBlok} totalPbl={totalPbl} mode="pbl" />}
                {activeTab === "trainer" && <TabDosen idBlok={idBlok} totalPbl={totalPbl} mode="trainer" />}
            </div>
        </div>
    );
}
