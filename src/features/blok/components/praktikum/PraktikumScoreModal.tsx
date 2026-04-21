"use client";

import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

interface PraktikumScoreModalProps {
    isOpen: boolean;
    onClose: () => void;
    idBlok: number;
}

export const PraktikumScoreModal: React.FC<PraktikumScoreModalProps> = ({ isOpen, onClose, idBlok }) => {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-xl">Olah Nilai Akhir Praktikum</DialogTitle>
                    <DialogDescription>
                        Manajemen nilai rekapitulasi akhir praktikum blok ini.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-6 flex flex-col items-center justify-center min-h-[300px] border-2 border-dashed border-slate-200 rounded-xl mt-4">
                    <p className="text-slate-500 font-medium">Coming soon: Rekap Penilaian Akhir</p>
                </div>
            </DialogContent>
        </Dialog>
    );
};
