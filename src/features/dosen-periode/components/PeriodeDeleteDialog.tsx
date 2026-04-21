"use client";

import * as React from "react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

interface PeriodeDeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  periodeName: string | undefined;
  onConfirm: () => void;
  isPending?: boolean;
}

export function PeriodeDeleteDialog({
  open,
  onOpenChange,
  periodeName,
  onConfirm,
  isPending = false,
}: PeriodeDeleteDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="rounded-2xl">
        <AlertDialogHeader className="space-y-1">
          <AlertDialogTitle className="text-lg font-semibold text-slate-800">
            Hapus Periode?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-sm text-slate-500">
            Apakah Anda yakin ingin menghapus periode{" "}
            <span className="font-semibold text-slate-800">"{periodeName}"</span>
            ? Tindakan ini tidak dapat dibatalkan.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-2">
          <AlertDialogCancel className="rounded-xl h-10 font-bold text-xs border-slate-200 text-slate-600 hover:bg-slate-50">
            Batal
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            disabled={isPending}
            className="rounded-xl h-10 font-bold text-xs bg-red-600 hover:bg-red-700 shadow-sm shadow-red-100"
          >
            {isPending ? "Menghapus..." : "Hapus"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
