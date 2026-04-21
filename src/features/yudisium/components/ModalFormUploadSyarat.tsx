"use client";

import * as React from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Upload, FileUp } from "lucide-react";
import { Loader2 } from "lucide-react";

interface ModalFormUploadSyaratProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    file: File | null;
    onFileChange: (file: File | null) => void;
    onSubmit: () => Promise<void>;
    isPending: boolean;
}

const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export function ModalFormUploadSyarat({
    open,
    onOpenChange,
    title,
    file,
    onFileChange,
    onSubmit,
    isPending,
}: ModalFormUploadSyaratProps) {
    const inputId = React.useId();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            const f = files[0];
            if (f.size <= MAX_SIZE) {
                onFileChange(f);
            } else {
                onFileChange(null);
            }
        } else {
            onFileChange(null);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) return;
        await onSubmit();
        onOpenChange(false);
        onFileChange(null);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[420px]">
                <DialogHeader>
                    <DialogTitle className="text-lg font-bold">
                        Upload Syarat Yudisium
                    </DialogTitle>
                    <p className="text-sm text-slate-500 mt-1">
                        Unggah dokumen untuk syarat: <strong>{title}</strong>
                    </p>
                </DialogHeader>
                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4 mt-4"
                >
                    <input
                        id={inputId}
                        type="file"
                        accept=".xls,.xlsx,.pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                    />
                    <div
                        onClick={() =>
                            document.getElementById(inputId)?.click()
                        }
                        className="border-2 border-dashed border-indigo-300 rounded-xl p-8 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-indigo-50/50 hover:border-indigo-400 transition-colors min-h-[180px]"
                    >
                        {file ? (
                            <>
                                <FileUp className="h-16 w-16 text-indigo-500" />
                                <p className="text-sm font-medium text-slate-700 text-center">
                                    {file.name}
                                </p>
                                <p className="text-xs text-slate-500">
                                    Klik untuk mengganti file
                                </p>
                            </>
                        ) : (
                            <>
                                <Upload className="h-16 w-16 text-slate-300" />
                                <p className="text-sm text-center text-slate-600">
                                    Klik untuk memilih file syarat{" "}
                                    <strong>{title}</strong>
                                </p>
                                <p className="text-xs text-slate-500">
                                    Ukuran maksimal 5MB. Format: PDF, DOC, DOCX,
                                    XLS, XLSX
                                </p>
                            </>
                        )}
                    </div>
                    <Button
                        type="submit"
                        disabled={!file || isPending}
                        className="bg-indigo-600 hover:bg-indigo-700"
                    >
                        {isPending ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            "Upload File"
                        )}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
