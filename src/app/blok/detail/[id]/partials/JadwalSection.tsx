"use client";

import { useJadwalList } from "@/features/blok/hooks/useBlok";
import { TabJadwal } from "@/features/blok/components";
import { Loader2 } from "lucide-react";


interface JadwalSectionProps {
    idBlok: number;
}

export function JadwalSection({ idBlok }: JadwalSectionProps) {
    const { data: jadwalData, isLoading } = useJadwalList(idBlok);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-20">
                <Loader2 className="animate-spin text-indigo-400" size={32} />
            </div>
        );
    }

    return (
        <TabJadwal
            idBlok={idBlok}
            jadwal={jadwalData?.data || []}
        />
    );
}
