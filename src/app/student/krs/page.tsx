"use client";

import React, { useState, useEffect } from "react";
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragStartEvent,
    DragOverEvent,
    DragEndEvent,
    defaultDropAnimationSideEffects,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { restrictToWindowEdges } from "@dnd-kit/modifiers";
import { DroppableColumn } from "@/features/study-plan-card/components/DroppableColumn";
import { DraggableSubjectCard } from "@/features/study-plan-card/components/DraggableSubjectCard";
import { KrsStats } from "@/features/study-plan-card/components/KrsStats";
import { KrsPagination } from "@/features/study-plan-card/components/KrsPagination";
import { Button } from "@/components/ui/button";
import { CreditCard, Download, Plus, Info } from "lucide-react";
import { useKrsListPaginated } from "@/features/study-plan-card/hooks/useStudyPlan";
import { Krs } from "@/features/study-plan-card/types";
import { StudyPlanFilter } from "@/features/study-plan-card/components/StudyPlanFilter";
import { toast } from "sonner";
import { studyPlanService } from "@/features/study-plan-card/services/studyPlanService";

interface Subject {
    id: string;
    code: string;
    name: string;
    teacher: string;
    sks: number;
    day: string;
    time: string;
    group: string;
    room: string;
}

const initialAvailableSubjects: Subject[] = [
    {
        id: "1",
        code: "MATH402",
        name: "Kalkulus & Analisis Lanjut",
        teacher: "Prof. Alberto Ricci",
        sks: 4,
        day: "Senin",
        time: "08:00 - 10:00",
        group: "CS-01",
        room: "Lab 402, Gedung A",
    },
    {
        id: "2",
        code: "PHYS201",
        name: "Mekanika Kuantum I",
        teacher: "Dr. Elena Gilbert",
        sks: 3,
        day: "Selasa",
        time: "10:30 - 12:30",
        group: "PHYS-02",
        room: "Auditorium 1",
    },
];

const mapKrsToSubject = (krs: Krs): Subject => ({
    id: krs.idKrs.toString(),
    code: krs.kodeMatakuliah || "UNKNOWN",
    name: krs.namaMatakuliah || "Mata Kuliah Tanpa Nama",
    teacher: krs.namaDosen || "Belum ditentukan",
    sks: krs.sksMatakuliah || 0,
    day: "Senin",
    time: "08:00 - 10:00",
    group: `Sem ${krs.semester}`,
    room: `TA ${krs.tahunAkademik}`,
});

export default function KrsPage() {
    const [search, setSearch] = useState("");
    const [semester, setSemester] = useState<string | undefined>();
    const [isSyncing, setIsSyncing] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const limit = 10;

    const { data: krsData, isLoading, refetch } = useKrsListPaginated({
        search: search || undefined,
        semester: semester ? Number(semester) : undefined,
        page: currentPage,
        limit,
    });

    const [availableSubjects, setAvailableSubjects] = useState<Subject[]>([]);
    const [chosenSubjects, setChosenSubjects] = useState<Subject[]>([]);
    const [activeId, setActiveId] = useState<string | null>(null);

    useEffect(() => {
        if (krsData?.data) {
            const mapped = krsData.data.map(mapKrsToSubject);
            setChosenSubjects(mapped);
            setAvailableSubjects(
                initialAvailableSubjects.filter(
                    (s) => !mapped.find((m) => m.code === s.code)
                )
            );
        }
    }, [krsData]);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [search, semester]);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleSync = async () => {
        setIsSyncing(true);
        try {
            await studyPlanService.syncKrs();
            toast.success("KRS berhasil disinkronkan");
            refetch();
        } catch (error) {
            toast.error("Gagal melakukan sinkronisasi");
        } finally {
            setIsSyncing(false);
        }
    };

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const findContainer = (id: string) => {
        if (availableSubjects.find((item) => item.id === id)) return "available";
        if (chosenSubjects.find((item) => item.id === id)) return "chosen";
        return id;
    };

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragOver = (event: DragOverEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeContainer = findContainer(active.id as string);
        const overContainer = findContainer(over.id as string);

        if (activeContainer !== overContainer) {
            if (activeContainer === "available" && overContainer === "chosen") {
                const item = availableSubjects.find((i) => i.id === active.id);
                if (item) {
                    setAvailableSubjects((prev) =>
                        prev.filter((i) => i.id !== active.id)
                    );
                    setChosenSubjects((prev) => {
                        const overIndex =
                            over.id === "chosen"
                                ? prev.length
                                : prev.findIndex((i) => i.id === over.id);
                        const newItems = [...prev];
                        newItems.splice(
                            overIndex >= 0 ? overIndex : prev.length,
                            0,
                            item
                        );
                        return newItems;
                    });
                }
            } else if (
                activeContainer === "chosen" &&
                overContainer === "available"
            ) {
                const item = chosenSubjects.find((i) => i.id === active.id);
                if (item) {
                    setChosenSubjects((prev) =>
                        prev.filter((i) => i.id !== active.id)
                    );
                    setAvailableSubjects((prev) => {
                        const overIndex =
                            over.id === "available"
                                ? prev.length
                                : prev.findIndex((i) => i.id === over.id);
                        const newItems = [...prev];
                        newItems.splice(
                            overIndex >= 0 ? overIndex : prev.length,
                            0,
                            item
                        );
                        return newItems;
                    });
                }
            }
        }
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeContainer = findContainer(active.id as string);
        const overContainer = findContainer(over.id as string);

        if (activeContainer === overContainer) {
            if (activeContainer === "available") {
                const oldIndex = availableSubjects.findIndex(
                    (i) => i.id === active.id
                );
                const newIndex = availableSubjects.findIndex(
                    (i) => i.id === over.id
                );
                setAvailableSubjects((items) =>
                    arrayMove(items, oldIndex, newIndex)
                );
            } else {
                const oldIndex = chosenSubjects.findIndex(
                    (i) => i.id === active.id
                );
                const newIndex = chosenSubjects.findIndex(
                    (i) => i.id === over.id
                );
                setChosenSubjects((items) =>
                    arrayMove(items, oldIndex, newIndex)
                );
            }
        }
        setActiveId(null);
    };

    const activeSubject = [...availableSubjects, ...chosenSubjects].find(
        (s) => s.id === activeId
    );

    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
                            Kartu Rencana Studi
                            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
                                <CreditCard size={12} />
                                Portal KRS
                            </span>
                        </h1>
                        <p className="text-sm font-medium text-slate-400">
                            Pilih dan susun mata kuliah Anda untuk semester
                            mendatang secara interaktif
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
                        >
                            <Download size={14} />
                            Simpan Draft
                        </Button>
                        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-10 px-6 shadow-md shadow-indigo-100 transition-all gap-2">
                            <Plus size={16} />
                            Ajukan KRS
                        </Button>
                    </div>
                </div>

                {/* Stats Cards */}
                {!isLoading && krsData?.data && (
                    <KrsStats
                        data={krsData.data}
                        totalMk={krsData.total}
                    />
                )}

                <StudyPlanFilter
                    onSearchChange={setSearch}
                    onSemesterChange={setSemester}
                    onSync={handleSync}
                    loading={isSyncing || isLoading}
                />

                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCorners}
                    onDragStart={handleDragStart}
                    onDragOver={handleDragOver}
                    onDragEnd={handleDragEnd}
                    modifiers={[restrictToWindowEdges]}
                >
                    <div className="flex flex-col lg:flex-row gap-8 min-h-[600px]">
                        <div className="lg:w-[70%]">
                            <DroppableColumn
                                id="available"
                                title="Mata Kuliah Tersedia"
                                description="Cari dan tarik mata kuliah yang ingin Anda ambil semester ini"
                                items={availableSubjects}
                                gridCols={2}
                            />
                        </div>

                        <div className="lg:w-[30%]">
                            <DroppableColumn
                                id="chosen"
                                title="Rencana Studi Saya"
                                description="Letakkan mata kuliah di sini untuk mendaftar"
                                items={chosenSubjects}
                                isCompact={true}
                                className="sticky top-24"
                            />
                        </div>
                    </div>

                    <DragOverlay
                        dropAnimation={{
                            sideEffects: defaultDropAnimationSideEffects({
                                styles: {
                                    active: {
                                        opacity: "0.5",
                                    },
                                },
                            }),
                        }}
                    >
                        {activeSubject ? (
                            <DraggableSubjectCard subject={activeSubject} />
                        ) : null}
                    </DragOverlay>
                </DndContext>

                {/* Pagination */}
                {krsData && krsData.totalPage > 1 && (
                    <KrsPagination
                        currentPage={currentPage}
                        totalPages={krsData.totalPage}
                        onPageChange={handlePageChange}
                    />
                )}

                {/* Info Footer */}
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                    <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                            <Info size={16} className="text-indigo-500" />
                            Informasi KRS
                        </h4>
                        <p className="text-xs font-medium text-slate-400">
                            Pastikan mata kuliah yang Anda pilih sesuai dengan rencana studi yang telah disetujui oleh dosen wali.
                        </p>
                    </div>
                    <div className="flex items-center gap-6">
                        {krsData && (
                            <div className="text-center">
                                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-0.5">
                                    Menampilkan
                                </p>
                                <p className="text-sm font-bold text-slate-600 tabular-nums">
                                    {krsData.data.length} dari {krsData.total} MK
                                </p>
                            </div>
                        )}
                        <div className="text-center">
                            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-0.5">
                                Halaman
                            </p>
                            <p className="text-sm font-bold text-slate-600 tabular-nums">
                                {currentPage} {krsData && `dari ${krsData.totalPage}`}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
