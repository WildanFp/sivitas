import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle } from "lucide-react";

interface SubmissionStatusModalProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    status: "success" | "error" | "idle";
    title?: string;
    message: string;
    onConfirm?: () => void;
}

export function SubmissionStatusModal({
    isOpen,
    onOpenChange,
    status,
    title,
    message,
    onConfirm,
}: SubmissionStatusModalProps) {
    const isSuccess = status === "success";

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md rounded-2xl border-slate-100 shadow-2xl">
                <DialogHeader className="flex flex-col items-center text-center gap-4 py-4">
                    <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 ${isSuccess ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                            }`}
                    >
                        {isSuccess ? (
                            <CheckCircle2 size={32} />
                        ) : (
                            <XCircle size={32} />
                        )}
                    </div>
                    <div className="space-y-2">
                        <DialogTitle className="text-xl font-bold text-slate-800 text-center">
                            {title || (isSuccess ? "Berhasil" : "Gagal")}
                        </DialogTitle>
                        <DialogDescription className="text-sm font-medium text-slate-500 text-center max-w-[300px] mx-auto leading-relaxed">
                            {message}
                        </DialogDescription>
                    </div>
                </DialogHeader>
                <DialogFooter className="sm:justify-center pb-2">
                    <Button
                        type="button"
                        onClick={() => {
                            onOpenChange(false);
                            onConfirm?.();
                        }}
                        className={`min-w-[120px] rounded-xl font-bold text-xs h-10 shadow-lg transition-all ${isSuccess
                            ? "bg-green-600 hover:bg-green-700 shadow-green-100 text-white"
                            : "bg-red-600 hover:bg-red-700 shadow-red-100 text-white"
                            }`}
                    >
                        {isSuccess ? "Selesai" : "Coba Lagi"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
