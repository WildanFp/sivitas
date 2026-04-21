import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    useTugasBlokList,
    useCreateTugasBlok,
    useUpdateTugasBlok,
    useDeleteTugasBlok
} from "@/features/blok/hooks/useTugasBlok";
import { TugasTable } from "@/features/blok/components/tugas/TugasTable";
import { TugasFormModal } from "@/features/blok/components/tugas/TugasFormModal";
import { toast } from "sonner";
import { AkademikBlokTugasProject } from "@/features/blok/types/tugas";

import { ConfirmDeleteModal } from "@/features/blok/components/peserta/MahasiswaUI";

interface TugasSectionProps {
    idBlok: number;
}

export function TugasSection({ idBlok }: TugasSectionProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedTugas, setSelectedTugas] = useState<AkademikBlokTugasProject | undefined>();

    const { data: tugasData, isLoading } = useTugasBlokList({ idBlok, limit: 100 });
    const createMutation = useCreateTugasBlok();
    const updateMutation = useUpdateTugasBlok();
    const deleteMutation = useDeleteTugasBlok();

    const handleCreate = () => {
        setSelectedTugas(undefined);
        setIsModalOpen(true);
    };

    const handleEdit = (tugas: AkademikBlokTugasProject) => {
        setSelectedTugas(tugas);
        setIsModalOpen(true);
    };

    const handleDeleteClick = (tugas: AkademikBlokTugasProject) => {
        setSelectedTugas(tugas);
        setIsDeleteModalOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (!selectedTugas) return;

        try {
            await deleteMutation.mutateAsync(selectedTugas.idBloktugas);
            toast.success("Tugas berhasil dihapus");
            setIsDeleteModalOpen(false);
        } catch (error) {
            toast.error("Gagal menghapus tugas");
        }
    };

    const handleSubmit = async (values: any) => {
        try {
            if (selectedTugas) {
                await updateMutation.mutateAsync({
                    id: selectedTugas.idBloktugas,
                    payload: values
                });
                toast.success("Tugas berhasil diperbarui");
            } else {
                await createMutation.mutateAsync(values);
                toast.success("Tugas berhasil ditambahkan");
            }
            setIsModalOpen(false);
        } catch (error) {
            console.error(error);
            toast.error("Gagal menyimpan tugas");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold text-slate-900">Daftar Tugas</h3>
                    <p className="text-sm text-slate-500">
                        Kelola tugas, kuis, UTS, UAS dan project blok
                    </p>
                </div>
                <Button onClick={handleCreate} className="bg-indigo-600 hover:bg-indigo-700">
                    <Plus className="mr-2 h-4 w-4" />
                    Tambah Tugas
                </Button>
            </div>

            <TugasTable
                data={tugasData?.data || []}
                isLoading={isLoading}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
            />

            <TugasFormModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleSubmit}
                initialData={selectedTugas}
                isPending={createMutation.isPending || updateMutation.isPending}
                idBlok={idBlok}
            />

            <ConfirmDeleteModal
                open={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                onConfirm={handleConfirmDelete}
                loading={deleteMutation.isPending}
            />
        </div>
    );
}
