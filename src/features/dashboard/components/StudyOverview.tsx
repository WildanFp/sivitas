"use client";

import * as React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { ChevronDown, Share2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";

const data = [
  { name: "Jan", completed: 24, lessons: 24 },
  { name: "Feb", completed: 13, lessons: 22 },
  { name: "Mar", completed: 38, lessons: 42 },
  { name: "Apr", completed: 39, lessons: 20 },
  { name: "May", completed: 48, lessons: 21 },
  { name: "Jun", completed: 38, lessons: 25 },
  { name: "Jul", completed: 43, lessons: 21 },
];

const chartConfig = {
  completed: {
    label: "Selesai",
    color: "#6366f1",
  },
  lessons: {
    label: "Pelajaran",
    color: "#2dd4bf",
  },
} satisfies ChartConfig;

export function StudyOverview() {
  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm h-full flex flex-col bg-white">
      <CardHeader className="p-6 pb-0 flex flex-row items-center justify-between space-y-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-400/10 text-yellow-600 rounded-xl flex items-center justify-center shadow-inner">
            <Share2 size={20} />
          </div>
          <CardTitle className="text-lg font-semibold text-slate-800">
            Ikhtisar belajar
          </CardTitle>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            size="sm"
            className="h-10 px-4 gap-2 rounded-xl border-slate-200 text-slate-600 font-semibold"
          >
            30 hari terakhir <ChevronDown size={14} className="opacity-50" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 border-slate-200 text-slate-400 hover:text-slate-600 rounded-xl"
          >
            <Share2 size={16} />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-6 flex-1 flex flex-col">
        <div className="flex-1 w-full min-h-[300px]">
          <ChartContainer config={chartConfig} className="w-full h-full">
            <BarChart data={data}>
              <defs>
                <pattern
                  id="diagonalHatch"
                  patternUnits="userSpaceOnUse"
                  width="4"
                  height="4"
                  patternTransform="rotate(45)"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="4"
                    stroke="#6366f1"
                    strokeWidth="2"
                  />
                </pattern>
                <pattern
                  id="diagonalHatchTeal"
                  patternUnits="userSpaceOnUse"
                  width="4"
                  height="4"
                  patternTransform="rotate(45)"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="4"
                    stroke="#2dd4bf"
                    strokeWidth="2"
                  />
                </pattern>
              </defs>
              <CartesianGrid
                vertical={false}
                strokeDasharray="3 3"
                stroke="#f1f5f9"
              />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 700 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 700 }}
                tickFormatter={(value) => `${value}`}
              />
              <ChartTooltip
                cursor={{ fill: "#f8fafc", radius: 8 }}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar
                dataKey="lessons"
                fill="url(#diagonalHatchTeal)"
                radius={[4, 4, 0, 0]}
                barSize={16}
                name="Pelajaran Berjalan"
              />
              <Bar
                dataKey="completed"
                fill="url(#diagonalHatch)"
                radius={[4, 4, 0, 0]}
                barSize={16}
                name="Tugas Selesai"
              />
            </BarChart>
          </ChartContainer>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 justify-start border-t border-slate-50 pt-6">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Total Belajar
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-teal-400" />
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Tugas Selesai
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Pelajaran Berjalan
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
