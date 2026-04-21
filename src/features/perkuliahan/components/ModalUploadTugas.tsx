"use client";

import * as React from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FileUp, Loader2, FileText, X } from "lucide-react";

const ALLOWED_TYPES = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const ALLOWED_EXT = [".pdf", ".doc", ".docx"];

interface ModalUploadTugasProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onUpload: (file: File) => Promise<void>;
    isLoading: boolean;
}

export function ModalUploadTugas({
    open,
    onOpenChange,
    onUpload,
    isLoading,
}: ModalUploadTugasProps) {
    const [file, setFile] = React.useState<File | null>(null);
    const [error, setError] = React.useState<string>("");
    const inputRef = React.useRef<HTMLInputElement>(null);

    React.useEffect(() => {
        if (open) {
            setFile(null);
            setError("");
        }
    }, [open]);

    const validateAndSetFile = (f: File) => {
        setError("");
        if (!ALLOWED_TYPES.includes(f.type)) {
            setError("Format file tidak sesuai. Gunakan PDF, DOC, atau DOCX.");
            return;
        }
        const ext = "." + (f.name.split(".").pop()?.toLowerCase() ?? "");
        if (!ALLOWED_EXT.includes(ext)) {
            setError("Format file tidak sesuai. Gunakan PDF, DOC, atau DOCX.");
            return;
        }
        setFile(f);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0];
        if (f) validateAndSetFile(f);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const f = e.dataTransfer.files?.[0];
        if (f) validateAndSetFile(f);
    };

    const handleDragOver = (e: React.DragEvent) => e.preventDefault();

    const handleRemove = () => {
        setFile(null);
        setError("");
        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    const handleSubmit = async () => {
        if (!file) {
            setError("Pilih file terlebih dahulu");
            return;
        }
        await onUpload(file);
    };

    const formatFileSize = (bytes: number): string => {
        if (bytes < 1024) return bytes + " B";
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
        return (bytes / (1024 * 1024)).toFixed(1) + " MB";
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-md p-0">
                {/* Header */}
                <div className="border-b border-slate-100 px-6 py-4">
                    <DialogHeader className="space-y-0">
                        <DialogTitle className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shadow-inner">
                                <FileUp className="text-indigo-600" size={20} />
                            </div>
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600">
                                    Upload
                                </span>
                                <h2 className="text-lg font-black text-slate-800 tracking-tight">
                                    Unggah Laporan
                                </h2>
                            </div>
                        </DialogTitle>
                    </DialogHeader>
                </div>

                <div className="p-6 space-y-4">
                    <p className="text-sm text-slate-500">
                        Pilih dan upload file laporan. Format yang didukung: PDF, DOC, DOCX.
                    </p>

                    <input
                        ref={inputRef}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                    />

                    {/* Dropzone */}
                    {!file ? (
                        <div
                            onDrop={handleDrop}
                            onDragOver={handleDragOver}
                            onClick={() => inputRef.current?.click()}
                            className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/30 transition-all"
                        >
                            <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-4">
                                <FileUp className="text-slate-300" size={28} />
                            </div>
                            <p className="text-sm font-semibold text-slate-700 mb-1">
                                Drag dan drop file atau klik untuk memilih
                            </p>
                            <p className="text-xs text-slate-400">
                                PDF, DOC, atau DOCX (maks. 10MB)
                            </p>
                        </div>
                    ) : (
                        /* File Preview */
                        <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
                                    <FileText className="text-indigo-600" size={24} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-sm text-slate-700 truncate">
                                        {file.name}
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        {formatFileSize(file.size)}
                                    </p>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={handleRemove}
                                    className="h-9 w-9 text-slate-400 hover:text-red-600 hover:bg-red-50 shrink-0"
                                >
                                    <X size={18} />
                                </Button>
                            </div>
                        </div>
                    )}

                    {error && (
                        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-4 py-2.5 rounded-xl">
                            <span className="font-medium">{error}</span>
                        </div>
                    )}

                    <div className="flex gap-3 pt-2">
                        <Button
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={isLoading}
                            className="flex-1 h-11 rounded-xl border-slate-200 text-slate-600 hover:bg-slate-50"
                        >
                            Batal
                        </Button>
                        <Button
                            onClick={handleSubmit}
                            disabled={!file || isLoading}
                            className="flex-1 h-11 bg-indigo-600 hover:bg-indigo-700 font-semibold"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 size={18} className="animate-spin mr-2" />
                                    Mengupload...
                                </>
                            ) : (
                                <>
                                    <FileUp size={18} className="mr-2" />
                                    Simpan
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
