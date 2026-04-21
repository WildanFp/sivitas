"use client";

import * as React from "react";
import {
  Award,
  MessageSquareQuote,
  TrendingUp,
  User,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const evaluations = [
  {
    id: 1,
    preceptor: "dr. Ahmad Yani, Sp.A",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad",
    rotation: "Pediatri (Mid-Term)",
    score: 92,
    feedback:
      "Menunjukkan antusiasme yang tinggi dan kemampuan anamnesis yang sangat baik. Perlu lebih teliti dalam dokumentasi resep.",
    date: "20 Jan 2026",
    tags: ["Inisiatif", "Komunikasi"],
  },
  {
    id: 2,
    preceptor: "dr. Siti Aminah, Sp.B",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Siti",
    rotation: "Bedah Umum (Final)",
    score: 85,
    feedback:
      "Disiplin dan memiliki koordinasi motorik yang baik saat assist operasi. Terus tingkatkan pemahaman anatomi klinis.",
    date: "15 Dec 2025",
    tags: ["Psikomotor", "Disiplin"],
  },
];

export function ClerkshipEvaluations() {
  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm overflow-hidden bg-white h-full">
      <CardHeader className="p-4 pb-2 border-b border-slate-50 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-black text-slate-800 flex items-center gap-2">
          <Award size={18} className="text-indigo-600" />
          Evaluasi Preseptor
        </CardTitle>
        <TrendingUp size={16} className="text-green-500" />
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        {evaluations.map((evalItem) => (
          <div
            key={evalItem.id}
            className="relative pl-4 border-l-2 border-indigo-100 pb-4 last:pb-0"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6 border border-slate-100">
                  <AvatarImage src={evalItem.avatar} />
                  <AvatarFallback>
                    <User size={12} />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h5 className="text-[11px] font-bold text-slate-900 leading-tight">
                    {evalItem.preceptor}
                  </h5>
                  <p className="text-[9px] text-slate-400 font-medium">
                    {evalItem.rotation}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-black text-indigo-600 leading-none">
                  {evalItem.score}
                </div>
                <p className="text-[8px] font-bold text-slate-300 uppercase italic">
                  SCORE
                </p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 mb-2 relative">
              <MessageSquareQuote
                size={12}
                className="absolute -top-1 -left-1 text-slate-200"
              />
              <p className="text-[10px] text-slate-600 leading-relaxed italic">
                "{evalItem.feedback}"
              </p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-1">
                {evalItem.tags.map((tag) => (
                  <Badge
                    key={tag}
                    className="bg-white text-slate-500 border-slate-100 text-[8px] font-bold px-1.5 py-0 h-4"
                  >
                    #{tag}
                  </Badge>
                ))}
              </div>
              <span className="text-[9px] font-medium text-slate-400">
                {evalItem.date}
              </span>
            </div>
          </div>
        ))}

        <Button
          variant="outline"
          className="w-full mt-2 text-[10px] font-black border-slate-100 text-slate-400 hover:text-indigo-600 hover:border-indigo-100 hover:bg-indigo-50/30 h-9 rounded-xl transition-all"
        >
          DOWNLOAD REKAP EVALUASI (PDF)
        </Button>
      </CardContent>
    </Card>
  );
}
