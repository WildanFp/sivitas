"use client";

import * as React from "react";
import {
    CartesianGrid,
    Line,
    LineChart,
    XAxis,
    YAxis,
    Legend,
} from "recharts";
import { Activity } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
    ChartLegendContent,
} from "@/components/ui/chart";
import type { IzinMonthlyChartPoint } from "@/features/layanan-izin/dummy";

interface IzinMonthlyChartProps {
    data: IzinMonthlyChartPoint[];
}

const chartConfig = {
    sakit: { label: "Sakit", color: "#ef4444" },
    kedukaan: { label: "Kedukaan", color: "#a855f7" },
    lomba: { label: "Lomba", color: "#f59e0b" },
    lainnya: { label: "Lainnya", color: "#2dd4bf" },
} satisfies ChartConfig;

export function IzinMonthlyChart({ data }: IzinMonthlyChartProps) {
    return (
        <Card className="rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden">
            <CardHeader className="p-6 pb-0 flex flex-row items-center justify-between space-y-0">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-teal-400/10 text-teal-600 rounded-xl flex items-center justify-center shadow-inner">
                        <Activity size={20} />
                    </div>
                    <CardTitle className="text-lg font-semibold text-slate-800">
                        Grafik Izin Bulanan
                    </CardTitle>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                        2026
                    </span>
                </div>
            </CardHeader>

            <CardContent className="p-6">
                <div className="w-full h-[220px]">
                    <ChartContainer
                        config={chartConfig}
                        className="w-full h-full aspect-auto [&_.recharts-responsive-container]:!h-full [&_.recharts-responsive-container]:!min-h-0"
                    >
                        <LineChart data={data} margin={{ left: 8, right: 8 }}>
                            <CartesianGrid
                                vertical={false}
                                strokeDasharray="3 3"
                                stroke="#f1f5f9"
                            />
                            <XAxis
                                dataKey="month"
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: "#94a3b8",
                                    fontSize: 12,
                                    fontWeight: 700,
                                }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: "#94a3b8",
                                    fontSize: 12,
                                    fontWeight: 700,
                                }}
                                tickFormatter={(value) => `${value}`}
                            />

                            <ChartTooltip
                                cursor={{ stroke: "#e2e8f0", strokeWidth: 1 }}
                                content={<ChartTooltipContent indicator="line" />}
                            />

                            <Legend
                                verticalAlign="bottom"
                                align="left"
                                content={<ChartLegendContent />}
                            />

                            <Line
                                type="monotone"
                                dataKey="sakit"
                                stroke="var(--color-sakit)"
                                strokeWidth={3}
                                dot={false}
                                activeDot={{
                                    r: 5,
                                    strokeWidth: 2,
                                    fill: "white",
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="kedukaan"
                                stroke="var(--color-kedukaan)"
                                strokeWidth={3}
                                dot={false}
                                activeDot={{
                                    r: 5,
                                    strokeWidth: 2,
                                    fill: "white",
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="lomba"
                                stroke="var(--color-lomba)"
                                strokeWidth={3}
                                dot={false}
                                activeDot={{
                                    r: 5,
                                    strokeWidth: 2,
                                    fill: "white",
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="lainnya"
                                stroke="var(--color-lainnya)"
                                strokeWidth={3}
                                dot={false}
                                activeDot={{
                                    r: 5,
                                    strokeWidth: 2,
                                    fill: "white",
                                }}
                            />
                        </LineChart>
                    </ChartContainer>
                </div>

                <div className="mt-6 border-t border-slate-50 pt-4">
                    <p className="text-[11px] font-medium text-slate-400 leading-relaxed">
                        Ringkasan tren pengajuan izin per bulan berdasarkan
                        kategori.
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}

