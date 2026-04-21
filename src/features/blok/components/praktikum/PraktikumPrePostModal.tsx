"use client";

import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Praktikum } from "@/features/blok/types/praktikum";

interface PraktikumPrePostModalProps {
    isOpen: boolean;
    onClose: () => void;
    idBlok: number;
    jadwal: Praktikum;
}

export const PraktikumPrePostModal: React.FC<PraktikumPrePostModalProps> = ({
    isOpen, onClose, idBlok, jadwal
}) => {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-xl">Nilai Pre/Post Test Praktikum</DialogTitle>
                    <DialogDescription>
                        Kelola paket soal dan nilai pre/post tes untuk jadwal <span className="font-semibold">{jadwal.topik}</span>
                    </DialogDescription>
                </DialogHeader>
                <div className="py-6 flex flex-col items-center justify-center min-h-[300px] border-2 border-dashed border-slate-200 rounded-xl mt-4">
                    <p className="text-slate-500 font-medium">Coming soon: Integrasi API Choose Paket Pre/Post test</p>
                </div>
            </DialogContent>
        </Dialog>
    );
};
