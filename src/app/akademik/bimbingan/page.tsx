"use client";

import * as React from "react";
import { BookOpenCheck, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BimbinganStats } from "@/features/bimbingan/components/BimbinganStats";
import { BimbinganTable } from "@/features/bimbingan/components/BimbinganTable";
import { ModalAjukanBimbingan } from "@/features/bimbingan/components/ModalAjukanBimbingan";
import {
    useListJadwalBimbingan,
    useHistoryBimbingan,
    useCreateJadwalBimbingan,
} from "@/features/bimbingan/hooks/useBimbingan";
import { CreateJadwalBimbinganBody } from "@/features/bimbingan/types";
import { toast } from "sonner";

export default function BimbinganPage() {
    const [modalOpen, setModalOpen] = React.useState(false);

    const { data: jadwalData, isLoading: loadingJadwal } = useListJadwalBimbingan({
        limit: 50,
    });
    const { data: historyData, isLoading: loadingHistory } = useHistoryBimbingan({
        limit: 50,
    });

    const createMutation = useCreateJadwalBimbingan();

    const handleSubmit = async (body: CreateJadwalBimbinganBody) => {
        try {
            await createMutation.mutateAsync(body);
            toast.success("Pengajuan bimbingan berhasil dikirim");
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Gagal mengajukan bimbingan";
            toast.error(msg);
            throw err;
        }
    };

    const jadwalList = jadwalData?.data ?? [];
    const historyList = historyData?.data ?? [];
    const totalJadwal = jadwalData?.total ?? jadwalList.length;
    const totalHistory = historyData?.total ?? historyList.length;

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Bimbingan Akademik
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <BookOpenCheck size={12} />
                                Jadwal Bimbingan
                            </span>
                        </h1>
                        <p className="text-sm font-medium text-slate-400">
                            Kelola jadwal bimbingan dengan dosen pembimbing akademik
                        </p>
                    </div>
                    <Button
                        onClick={() => setModalOpen(true)}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl px-6 shadow-md shadow-indigo-100 gap-2"
                    >
                        <Plus size={16} />
                        Ajukan Bimbingan
                    </Button>
                </div>

                <BimbinganStats
                    totalJadwal={totalJadwal}
                    totalHistory={totalHistory}
                    isLoading={loadingJadwal && loadingHistory}
                />

                <Tabs defaultValue="jadwal" className="space-y-4">
                    <TabsList className="bg-slate-50 rounded-xl p-1">
                        <TabsTrigger value="jadwal" className="rounded-lg">
                            Jadwal Mendatang
                        </TabsTrigger>
                        <TabsTrigger value="riwayat" className="rounded-lg">
                            Riwayat Bimbingan
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="jadwal" className="space-y-4">
                        <BimbinganTable data={jadwalList} isLoading={loadingJadwal} />
                    </TabsContent>
                    <TabsContent value="riwayat" className="space-y-4">
                        <BimbinganTable data={historyList} isLoading={loadingHistory} />
                    </TabsContent>
                </Tabs>
            </div>

            <ModalAjukanBimbingan
                open={modalOpen}
                onOpenChange={setModalOpen}
                onSubmit={handleSubmit}
                isPending={createMutation.isPending}
            />
        </div>
    );
}
