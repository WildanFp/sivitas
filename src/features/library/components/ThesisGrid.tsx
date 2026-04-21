"use client";

import React from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Thesis } from "@/app/library/constants";
import {
  FileText,
  User,
  Calendar,
  Download,
  Eye,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ThesisGridProps {
  theses: Thesis[];
}

export function ThesisGrid({ theses }: ThesisGridProps) {
  if (theses.length === 0) {
    return (
      <div className="py-20 flex flex-col items-center justify-center bg-white rounded-[32px] ring-1 ring-slate-100 shadow-sm">
        <div className="size-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <FileText className="size-10 text-slate-300" />
        </div>
        <h3 className="text-xl font-semibold text-slate-700">
          Tidak ada hasil ditemukan
        </h3>
        <p className="text-slate-400">
          Coba gunakan kata kunci pencarian yang berbeda.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {theses.map((thesis) => (
        <Card
          key={thesis.id}
          className="group border-none shadow-sm ring-1 ring-slate-100/50 rounded-[32px] overflow-hidden flex flex-col bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
        >
          {thesis.thumbnail && (
            <div className="relative h-48 w-full overflow-hidden">
              <img
                src={thesis.thumbnail}
                alt={thesis.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          )}
          <CardContent
            className={cn("p-8 pb-4 flex-1", thesis.thumbnail && "pt-6")}
          >
            <div className="flex justify-between items-start mb-6">
              <Badge className="bg-indigo-50 text-indigo-600 hover:bg-indigo-100 border-none rounded-lg px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                {thesis.category}
              </Badge>
              <span className="flex items-center text-slate-400 text-sm font-medium">
                <Calendar className="size-4 mr-1.5" />
                {thesis.year}
              </span>
            </div>

            <h3 className="text-xl font-bold text-slate-800 leading-tight mb-4 group-hover:text-indigo-600 transition-colors">
              {thesis.title}
            </h3>

            <div className="space-y-3 mb-6">
              <div className="flex items-center text-slate-600">
                <div className="size-8 rounded-full bg-slate-50 flex items-center justify-center mr-3 ring-1 ring-slate-100">
                  <User className="size-4 text-slate-400" />
                </div>
                <span className="text-sm font-medium">{thesis.author}</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed line-clamp-3 italic">
                "{thesis.abstract}"
              </p>
            </div>

            <div className="flex items-center gap-4 py-4 mt-auto border-t border-slate-50">
              <div className="flex items-center text-slate-400">
                <Download className="size-4 mr-1.5" />
                <span className="text-xs font-semibold">
                  {thesis.downloads}
                </span>
              </div>
              <div className="flex items-center text-slate-400">
                <Eye className="size-4 mr-1.5" />
                <span className="text-xs font-semibold">{thesis.views}</span>
              </div>
            </div>
          </CardContent>

          <CardFooter className="px-8 pb-8 pt-0 mt-auto">
            <Button className="w-full h-12 bg-slate-50 hover:bg-indigo-600 text-slate-600 hover:text-white rounded-2xl border-none shadow-none group/btn transition-all duration-300 font-bold">
              Baca Selengkapnya
              <ArrowRight className="size-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
