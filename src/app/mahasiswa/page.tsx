"use client";

import * as React from "react";
import { Download, UserPlus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    MahasiswaSearchBar,
    MahasiswaStats,
    MahasiswaTable,
    MahasiswaForm,
} from "@/features/mahasiswa/components";
import { useMahasiswaList } from "@/features/mahasiswa/hooks/useMahasiswa";
import type { Mahasiswa } from "@/features/mahasiswa/types";

export default function MahasiswaPage() {
    const [page, setPage] = React.useState(1);
    const [searchQuery, setSearchQuery] = React.useState("");
    const [formOpen, setFormOpen] = React.useState(false);
    const [editData, setEditData] = React.useState<Mahasiswa | undefined>(undefined);
    const limit = 10;

    const { data, isLoading, isError, error } = useMahasiswaList({
        page,
        limit,
        search: searchQuery || undefined,
    });

    const handleSearchChange = (value: string) => {
        setSearchQuery(value);
        setPage(1);
    };

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
    };

    const handleEdit = (mahasiswa: Mahasiswa) => {
        setEditData(mahasiswa);
        setFormOpen(true);
    };

    const handleAdd = () => {
        setEditData(undefined);
        setFormOpen(true);
    };

    const handleFormClose = () => {
        setFormOpen(false);
        setEditData(undefined);
    };

    if (isError) {
        return (
            <div className="p-6">
                <div className="p-4 text-red-500 bg-red-50 rounded-xl border border-red-100">
                    <p className="font-bold">Error fetching data</p>
                    <pre className="mt-2 text-xs bg-red-100 p-2 rounded overflow-auto">
                        {JSON.stringify((error as any)?.message || error, null, 2)}
                    </pre>
                </div>
            </div>
        );
    }

    // Fallback empty data if loading or undefined
    const safeData = data || {
        result: "",
        detail: "",
        path: "",
        date: "",
        code: 0,
        version: "",
        limit: 10,
        page: 1,
        total: 0,
        totalPage: 1,
        data: [],
    };

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Manajemen Mahasiswa
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <Users size={12} />
                                Data Mahasiswa
                            </span>
                        </h1>
                        <p className="text-sm font-medium text-slate-400 mt-1">
                            Kelola data mahasiswa, status akademik, dan informasi pribadi.
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
                        >
                            <Download size={14} />
                            Unduh Data
                        </Button>

                        <Dialog open={formOpen} onOpenChange={handleFormClose}>
                            <Button
                                onClick={handleAdd}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2"
                            >
                                <UserPlus size={16} />
                                Tambah Mahasiswa
                            </Button>

                            <DialogContent className="sm:max-w-2xl lg:max-w-4xl max-h-[90vh] overflow-y-auto p-6">
                                <DialogHeader className="sr-only">
                                    <DialogTitle>{editData ? "Edit Mahasiswa" : "Tambah Mahasiswa Baru"}</DialogTitle>
                                    <DialogDescription>
                                        {editData ? "Perbarui data mahasiswa." : "Lengkapi formulir untuk menambahkan data mahasiswa baru."}
                                    </DialogDescription>
                                </DialogHeader>
                                <MahasiswaForm onSuccess={handleFormClose} editData={editData} />
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>

                {/* Stats Section */}
                <MahasiswaStats
                    data={safeData}
                    currentPage={page}
                    limit={limit}
                />

                {/* Search Bar */}
                <MahasiswaSearchBar
                    searchQuery={searchQuery}
                    onSearchChange={handleSearchChange}
                />

                {/* Table Section */}
                <MahasiswaTable
                    data={safeData}
                    currentPage={page}
                    limit={limit}
                    onPageChange={handlePageChange}
                    onEdit={handleEdit}
                    isLoading={isLoading}
                />
            </div>
        </div>
    );
}
