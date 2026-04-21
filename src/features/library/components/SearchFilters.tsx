"use client";

import React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { libraryCategories } from "@/app/library/constants";
import { cn } from "@/lib/utils";

interface SearchFiltersProps {
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (id: string) => void;
}

export function SearchFilters({
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}: SearchFiltersProps) {
  return (
    <div className="space-y-6 mb-8">
      {/* Search Bar */}
      <div className="relative group max-w-2xl">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search className="size-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
        </div>
        <Input
          type="text"
          placeholder="Cari judul skripsi, penulis, atau kata kunci..."
          className="h-14 pl-12 pr-4 bg-white border-none ring-1 ring-slate-200/60 rounded-2xl shadow-sm focus-visible:ring-2 focus-visible:ring-indigo-500 text-lg transition-all"
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {libraryCategories.map((category) => {
          const isActive = selectedCategory === category.id;
          return (
            <Button
              key={category.id}
              variant="outline"
              className={cn(
                "h-10 px-6 rounded-full border-none ring-1 transition-all duration-300 font-medium",
                isActive
                  ? "bg-indigo-600 text-white ring-indigo-600 shadow-lg shadow-indigo-100 scale-105"
                  : "bg-white text-slate-600 ring-slate-200/60 hover:ring-indigo-200 hover:bg-indigo-50/30",
              )}
              onClick={() => onCategoryChange(category.id)}
            >
              {category.name}
              <span
                className={cn(
                  "ml-2 text-xs px-2 py-0.5 rounded-full",
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-500",
                )}
              >
                {category.count}
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
