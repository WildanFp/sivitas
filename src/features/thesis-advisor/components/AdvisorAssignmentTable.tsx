"use client";

import * as React from "react";
import {
  Search,
  MoreHorizontal,
  UserPlus,
  ChevronLeft,
  GraduationCap,
  Loader2,
} from "lucide-react";
import { cn, getDefaultAvatar, getInitials } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGlobalMahasiswaList } from "@/hooks/useGlobal";
import { useDeletePA } from "../hooks/useThesisAdvisor";
import { Advisor } from "@/app/thesis-advisor/constants";
import { StudentAssignmentDialog } from "./StudentAssignmentDialog";

interface AdvisorAssignmentTableProps {
  selectedAdvisor: Advisor;
  onBack: () => void;
}

export function AdvisorAssignmentTable({
  selectedAdvisor,
  onBack,
}: AdvisorAssignmentTableProps) {
  const { data: mhsResponse, isLoading } = useGlobalMahasiswaList({
    limit: 1000,
  });

  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [deleteId, setDeleteId] = React.useState<number | null>(null);

  const deletePAMutation = useDeletePA();

  const assignedStudents = React.useMemo(() => {
    if (!mhsResponse?.data) return [];
    return mhsResponse.data
      .filter((s) => s.idDosenpa?.toString() === selectedAdvisor.id)
      .map((s) => ({
        id: s.noIndukmahasiswa || s.idMahasiswa.toString(),
        realId: s.idMahasiswa,
        name: s.namaMahasiswa,
        researchArea: "Riset Akademik",
        department: "Fakultas",
        progress: Math.floor(Math.random() * 100), // Default mock progress
        advisor: selectedAdvisor.name,
        avatar: s.foto ? s.foto : getDefaultAvatar(s.jenisKelamin, s.namaMahasiswa),
        status: s.status === 1 ? "Aktif" : "Non-Aktif",
      }));
  }, [mhsResponse, selectedAdvisor]);

  const handleDelete = (idMahasiswa: number) => {
    setDeleteId(idMahasiswa);
  };

  const confirmDelete = () => {
    if (deleteId) {
      deletePAMutation.mutate(
        { idMahasiswa: deleteId },
        {
          onSettled: () => setDeleteId(null),
        }
      );
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="h-10 w-10 rounded-xl bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 transition-all"
          >
            <ChevronLeft size={20} />
          </Button>
          <div>
            <h2 className="text-lg font-bold text-slate-800 tracking-tight flex items-center gap-2">
              Penugasan untuk {selectedAdvisor.name}
            </h2>
            <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <GraduationCap size={14} className="text-indigo-400" />
              {selectedAdvisor.department}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-64">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={14}
            />
            <Input
              placeholder="Cari mahasiswa..."
              className="pl-9 h-9 bg-white border-slate-100 rounded-xl text-xs font-medium focus-visible:ring-indigo-600/20"
            />
          </div>
          <Button
            onClick={() => setIsDialogOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl h-9 px-4 shadow-sm transition-all gap-2"
          >
            <UserPlus size={14} />
            Tugaskan Mahasiswa
          </Button>
        </div>
      </div>

      <StudentAssignmentDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        selectedAdvisor={selectedAdvisor}
      />

      <div className="space-y-4">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest px-2">
          Mahasiswa yang Ditugaskan ({assignedStudents.length})
        </h3>
        <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow className="hover:bg-transparent border-slate-100">
                <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 pl-6">
                  Mahasiswa
                </TableHead>
                <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12">
                  Area Riset
                </TableHead>
                <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                  Progres
                </TableHead>
                <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-center">
                  Status
                </TableHead>
                <TableHead className="text-[10px] font-black uppercase tracking-widest text-slate-400 h-12 text-right pr-6">
                  Aksi
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assignedStudents.length > 0 ? (
                assignedStudents.map((student) => (
                  <TableRow
                    key={student.id}
                    className="hover:bg-slate-50/50 border-slate-50 transition-colors group"
                  >
                    <TableCell className="py-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-50 shadow-inner group-hover:scale-105 transition-transform relative border border-slate-100/50 shrink-0">
                          <Avatar className="w-full h-full rounded-none">
                            <AvatarImage
                              src={student.avatar}
                              alt={student.name}
                              className="object-cover"
                            />
                            <AvatarFallback className="rounded-none bg-slate-200 text-slate-500 font-bold text-xs uppercase">
                              {getInitials(student.name)}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-800 tracking-tight text-sm">
                            {student.name}
                          </span>
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">
                            {student.id}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-slate-700">
                          {student.researchArea}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          {student.department}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="py-4 text-center">
                      <div className="flex flex-col items-center gap-1.5">
                        <span className="text-xs font-black text-slate-800 tabular-nums">
                          {student.progress}%
                        </span>
                        <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                          <div
                            className={cn(
                              "h-full rounded-full transition-all duration-1000",
                              student.progress > 80
                                ? "bg-teal-500"
                                : student.progress > 30
                                  ? "bg-indigo-500"
                                  : "bg-teal-500",
                            )}
                            style={{ width: `${student.progress}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="py-4 text-center">
                      <Badge
                        variant="secondary"
                        className="bg-slate-100 text-slate-500 border-none font-bold text-[10px] uppercase px-3 py-1 rounded-lg"
                      >
                        {student.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-4 text-right pr-6">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-slate-300 hover:text-slate-600 rounded-lg"
                        >
                          <MoreHorizontal size={18} />
                        </Button>
                        <Button
                          onClick={() => handleDelete(student.realId)}
                          disabled={deletePAMutation.isPending}
                          className="h-8 px-4 rounded-xl text-[10px] font-bold bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-red-500 hover:border-red-100 shadow-sm transition-all flex items-center gap-2"
                        >
                          Lepaskan
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="py-12 text-center text-slate-400 text-sm font-medium italic"
                  >
                    Belum ada mahasiswa yang ditugaskan ke pembimbing ini.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Lepaskan Mahasiswa?</AlertDialogTitle>
            <AlertDialogDescription>
              Tindakan ini akan menghapus penugasan pembimbing untuk mahasiswa ini. Anda dapat menugaskannya kembali nanti.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deletePAMutation.isPending} className="rounded-xl">Batal</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                confirmDelete();
              }}
              disabled={deletePAMutation.isPending}
              className="bg-red-600 hover:bg-red-700 text-white rounded-xl"
            >
              {deletePAMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Memproses...
                </>
              ) : (
                "Lepaskan"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
