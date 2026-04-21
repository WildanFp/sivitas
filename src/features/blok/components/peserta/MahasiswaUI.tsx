import { ElementType } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function TabButton({ active, onClick, icon: Icon, label }: {
    active: boolean;
    onClick: () => void;
    icon: ElementType;
    label: string;
}) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all",
                active
                    ? "bg-white text-indigo-600 shadow-sm shadow-indigo-100/50 scale-[1.02]"
                    : "text-slate-400 hover:text-slate-600 hover:bg-slate-100/50"
            )}
        >
            <Icon size={16} />
            {label}
        </button>
    );
}

export function EmptyState({ label }: { label: string }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 bg-slate-50/50 rounded-3xl border border-slate-100 border-dashed text-center">
            <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-slate-50 flex items-center justify-center mb-4">
                <Trash2 className="h-8 w-8 text-slate-200" strokeWidth={1.5} />
            </div>
            <h3 className="text-sm font-bold text-slate-600">Belum ada {label}</h3>
            <p className="text-xs text-slate-400 mt-1">Silakan tambahkan data baru</p>
        </div>
    );
}

export function ConfirmDeleteModal({ open, onClose, onConfirm, loading }: {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    loading: boolean;
}) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-[32px] p-8 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center mb-6">
                    <Trash2 className="text-red-500" size={28} />
                </div>
                <h3 className="text-xl font-black text-slate-800 mb-2">Hapus Data?</h3>
                <p className="text-sm font-medium text-slate-500 leading-relaxed mb-8">
                    Tindakan ini tidak dapat dibatalkan. Data akan dihapus secara permanen dari sistem.
                </p>
                <div className="flex gap-3">
                    <Button variant="outline" onClick={onClose} className="flex-1 h-12 rounded-2xl font-bold border-slate-100 text-slate-500 hover:bg-slate-50">
                        Batal
                    </Button>
                    <Button onClick={onConfirm} disabled={loading} className="flex-1 h-12 rounded-2xl font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-100">
                        {loading ? <Loader2 className="animate-spin h-4 w-4" /> : "Ya, Hapus"}
                    </Button>
                </div>
            </div>
        </div>
    );
}
