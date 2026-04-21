import { AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function CatchAllNotFound() {
  return (
    <div className="flex h-full min-h-[70vh] w-full flex-col items-center justify-center p-8 text-center animate-in fade-in zoom-in duration-500">
      <div className="mb-6 rounded-full bg-indigo-50 p-6 shadow-sm ring-1 ring-indigo-100">
        <AlertCircle className="h-16 w-16 text-indigo-500" />
      </div>
      <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900">
        Halaman Belum Tersedia
      </h1>
      <p className="mx-auto mb-8 max-w-md leading-relaxed text-slate-500">
        Maaf, fitur atau halaman yang Anda tuju saat ini belum tersedia dan masih dalam tahap pengembangan. Silakan kembali lagi nanti.
      </p>
      <Button
        asChild
        className="h-11 rounded-xl bg-indigo-600 px-8 font-semibold text-white shadow-md shadow-indigo-200 transition-all hover:bg-indigo-700 hover:shadow-lg"
      >
        <Link href="/dashboard">Kembali ke Dashboard</Link>
      </Button>
    </div>
  );
}
