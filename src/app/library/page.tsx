"use client";

import React, { useState } from "react";
import { LibraryStats } from "@/features/library/components/LibraryStats";
import { SearchFilters } from "@/features/library/components/SearchFilters";
import { ThesisGrid } from "@/features/library/components/ThesisGrid";
import { mockTheses } from "./constants";
import { Button } from "@/components/ui/button";
import { Library, Download, Upload } from "lucide-react";

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredTheses = mockTheses.filter((thesis) => {
    const matchesSearch =
      thesis.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thesis.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thesis.abstract.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" ||
      thesis.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      (selectedCategory === "ti" &&
        thesis.category === "Teknologi Informasi") ||
      (selectedCategory === "dkv" &&
        thesis.category === "Desain Komunikasi Visual") ||
      (selectedCategory === "manajemen" &&
        thesis.category === "Manajemen Bisnis") ||
      (selectedCategory === "hukum" && thesis.category === "Ilmu Hukum") ||
      (selectedCategory === "psikologi" && thesis.category === "Psikologi") ||
      (selectedCategory === "kedokteran" && thesis.category === "Kedokteran");

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex-1 space-y-8 p-8 pt-6 min-h-screen bg-slate-50/50">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
            Perpustakaan Skripsi
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
              <Library size={12} />
              Portal Literatur
            </span>
          </h1>
          <p className="text-sm font-medium text-slate-400">
            Telusuri koleksi skripsi dan karya ilmiah mahasiswa MORA.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
          >
            <Download size={14} />
            Unduh Katalog
          </Button>
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2">
            <Upload size={16} />
            Unggah Karya
          </Button>
        </div>
      </div>

      <LibraryStats />

      <div className="bg-white rounded-[40px] p-10 ring-1 ring-slate-100 shadow-sm">
        <SearchFilters
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <div className="mt-10">
          <ThesisGrid theses={filteredTheses} />
        </div>
      </div>
    </div>
  );
}
