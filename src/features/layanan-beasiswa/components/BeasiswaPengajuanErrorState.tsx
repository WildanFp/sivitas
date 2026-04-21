import * as React from "react";

function toSerializableError(error: unknown) {
    if (error instanceof Error)
        return { message: error.message, stack: error.stack };
    return error;
}

export function BeasiswaPengajuanErrorState({
    error,
}: {
    error: unknown;
}) {
    return (
        <div className="p-6">
            <div className="p-4 text-red-500 bg-red-50 rounded-xl border border-red-100">
                <p className="font-bold">Error fetching data</p>
                <pre className="mt-2 text-xs bg-red-100 p-2 rounded overflow-auto">
                    {JSON.stringify(toSerializableError(error), null, 2)}
                </pre>
            </div>
        </div>
    );
}
