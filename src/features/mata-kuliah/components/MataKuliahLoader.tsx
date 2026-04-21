import { cn } from "@/lib/utils";

interface MataKuliahLoaderProps {
    className?: string;
    size?: "sm" | "md" | "lg";
}

export function MataKuliahLoader({ className, size = "md" }: MataKuliahLoaderProps) {
    const dotSize = {
        sm: "w-2 h-2",
        md: "w-3 h-3",
        lg: "w-4 h-4",
    };

    return (
        <div className={cn("flex items-center justify-center gap-2", className)}>
            <div className={cn(dotSize[size], "bg-indigo-600 rounded-full animate-bounce [animation-delay:-0.3s]")} />
            <div className={cn(dotSize[size], "bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]")} />
            <div className={cn(dotSize[size], "bg-indigo-400 rounded-full animate-bounce")} />
        </div>
    );
}
