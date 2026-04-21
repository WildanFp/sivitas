import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
    BookOpen,
    Calendar,
    User,
    GraduationCap,
    MapPin,
    Beaker,
    Monitor,
    Calculator,
    Languages,
    Pencil,
    Trash2,
    FolderOpen,
    Eye,
} from "lucide-react";
import { AkademikBlok } from "../../types";

interface BlokCardProps {
    blok: AkademikBlok;
    isCompact?: boolean;
    onDetail?: (blok: AkademikBlok) => void;
    onDelete?: (id: string | number) => void;
}

const getBlokTheme = (code: string) => {
    const themes = [
        {
            color: "bg-emerald-500",
            lightColor: "bg-emerald-50",
            textColor: "text-emerald-600",
            borderColor: "border-emerald-100",
            icon: Calculator,
        },
        {
            color: "bg-blue-500",
            lightColor: "bg-blue-50",
            textColor: "text-blue-600",
            borderColor: "border-blue-100",
            icon: Monitor,
        },
        {
            color: "bg-violet-500",
            lightColor: "bg-violet-50",
            textColor: "text-violet-600",
            borderColor: "border-violet-100",
            icon: Beaker,
        },
        {
            color: "bg-amber-500",
            lightColor: "bg-amber-50",
            textColor: "text-amber-600",
            borderColor: "border-amber-100",
            icon: Languages,
        },
        {
            color: "bg-rose-500",
            lightColor: "bg-rose-50",
            textColor: "text-rose-600",
            borderColor: "border-rose-100",
            icon: GraduationCap,
        },
    ];

    const index =
        (code || "").split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) %
        themes.length;
    return themes[index];
};

export function BlokCard({
    blok,
    isCompact,
    onDetail,
    onDelete,
}: BlokCardProps) {
    const theme = getBlokTheme(blok.kodeBlok);
    const Icon = theme.icon;

    return (
        <div className="relative group select-none">
            <Card
                className={cn(
                    "rounded-2xl border transition-all duration-300 overflow-hidden",
                    "bg-white",
                    theme.borderColor,
                    "hover:shadow-md relative"
                )}
            >
                {!isCompact && (
                    <div className="absolute inset-0 z-30 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-white/20 backdrop-blur-[2px]">
                        {onDetail && (
                            <Button
                                variant="secondary"
                                size="icon"
                                onClick={() => onDetail(blok)}
                                className="h-10 w-10 rounded-2xl bg-white shadow-xl hover:text-indigo-600 border-none transition-all duration-300 scale-75 group-hover:scale-100"
                            >
                                <Eye size={18} />
                            </Button>
                        )}
                        {onDelete && (
                            <Button
                                variant="secondary"
                                size="icon"
                                onClick={() => onDelete(blok.idBlok)}
                                className="h-10 w-10 rounded-2xl bg-white shadow-xl hover:text-red-600 border-none transition-all duration-300 scale-75 group-hover:scale-100 delay-75"
                            >
                                <Trash2 size={18} />
                            </Button>
                        )}
                    </div>
                )}

                <div className={cn(
                    "flex transition-all duration-500",
                    !isCompact && "group-hover:blur-[4px] group-hover:scale-[0.98]"
                )}>
                    <div className={cn("w-1.5 shrink-0 transition-opacity duration-500", !isCompact && "group-hover:opacity-20", theme.color)} />

                    <div className="p-4 flex gap-4 w-full">
                        <div className="flex-1 min-w-0 space-y-3">
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div
                                        className={cn(
                                            "p-2 rounded-xl shrink-0 transition-transform duration-300 bg-linear-to-br",
                                            theme.lightColor,
                                            theme.textColor,
                                        )}
                                    >
                                        <Icon size={18} />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <Badge
                                                variant="outline"
                                                className={cn(
                                                    "font-black text-[9px] px-2 h-5 rounded-full shrink-0 border-none",
                                                    theme.lightColor,
                                                    theme.textColor,
                                                )}
                                            >
                                                {blok.kodeBlok}
                                            </Badge>
                                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest opacity-80">
                                                SEM {blok.semester}
                                            </span>
                                        </div>
                                        <h4 className="font-black text-slate-800 text-sm truncate tracking-tight">
                                            {blok.namaBlok}
                                        </h4>
                                    </div>
                                </div>
                                <div
                                    className={cn(
                                        "px-3 py-1 rounded-full text-[10px] font-black shrink-0 shadow-sm",
                                        theme.color,
                                        "text-white",
                                    )}
                                >
                                    {blok.totalPbl} PBL
                                </div>
                            </div>

                            {!isCompact && (
                                <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-3 border-t border-slate-200/50">
                                    <div className="flex items-center gap-2 min-w-0 group/info">
                                        <div className="p-1 rounded-md bg-white/50 text-slate-500">
                                            <User size={12} />
                                        </div>
                                        <span className="text-[11px] font-bold text-slate-600 truncate">
                                            {blok.namaDosen || "No Dosen"}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2 min-w-0 group/info">
                                        <div className="p-1 rounded-md bg-white/50 text-slate-500">
                                            <Calendar size={12} />
                                        </div>
                                        <span className="text-[11px] font-bold text-slate-600 truncate">
                                            TA {blok.tahunAkademik}
                                        </span>
                                    </div>
                                    {blok.linkFolder && (
                                        <div className="flex items-center gap-2 min-w-0 group/info col-span-2">
                                            <div className="p-1 rounded-md bg-white/50 text-slate-500">
                                                <FolderOpen size={12} />
                                            </div>
                                            <a href={blok.linkFolder} target="_blank" rel="noreferrer" className="text-[11px] font-bold text-blue-600 truncate hover:underline">
                                                Link Folder
                                            </a>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
}
