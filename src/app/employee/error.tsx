"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="p-6">
      <div className="max-w-[1600px] mx-auto">
        <Alert variant="destructive" className="border-red-200">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle className="font-bold">Terjadi Kesalahan</AlertTitle>
          <AlertDescription className="mt-2">
            <p className="text-sm mb-4">
              {error.message || "Gagal memuat halaman karyawan"}
            </p>
            <Button
              onClick={reset}
              variant="outline"
              className="border-red-200 text-red-700 hover:bg-red-50"
            >
              Coba Lagi
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}
