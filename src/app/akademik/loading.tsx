import { Skeleton } from "@/components/ui/skeleton";

export default function AkademikLoading() {
    return (
        <div className="p-6">
            <div className="max-w-[1600px] mx-auto space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-64" />
                        <Skeleton className="h-4 w-96" />
                    </div>
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-10 w-32" />
                        <Skeleton className="h-10 w-40" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                        <Skeleton
                            key={i}
                            className="h-[120px] w-full rounded-xl"
                        />
                    ))}
                </div>

                <Skeleton className="h-96 w-full rounded-2xl" />
            </div>
        </div>
    );
}
