import * as React from "react";
import { useForm } from "react-hook-form";
import {
  Upload,
  X,
  FileText,
  CheckCircle2,
  AlertCircle,
  UserCheck,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Beasiswa } from "../types";

interface BeasiswaApplicationFormProps {
  selectedBeasiswa: Beasiswa[];
  onRemoveBeasiswa: (id: string) => void;
  onSubmit: (data: Record<string, unknown>) => void;
}

export function BeasiswaApplicationForm({
  selectedBeasiswa,
  onRemoveBeasiswa,
  onSubmit,
}: BeasiswaApplicationFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleFormSubmit = async (data: Record<string, unknown>) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    onSubmit(data);
    setIsSubmitting(false);
  };

  if (selectedBeasiswa.length === 0) {
    return null;
  }

  return (
    <Card className="border-indigo-100 shadow-xl shadow-indigo-50/50 mt-8 animate-in slide-in-from-bottom-4 duration-700">
      <CardHeader className="bg-indigo-50/50 border-b border-indigo-50">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-black text-indigo-950 flex items-center gap-2">
              <FileText className="h-5 w-5 text-indigo-600" />
              Formulir Pengajuan Beasiswa
            </CardTitle>
            <CardDescription className="text-indigo-600/80 font-medium">
              Lengkapi dokumen untuk {selectedBeasiswa.length} beasiswa yang
              dipilih
            </CardDescription>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
              Selected
            </span>
            <div className="text-2xl font-black text-indigo-600">
              {selectedBeasiswa.length}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-8">
        {/* Selected Scholarships List */}
        <div className="space-y-3">
          <Label className="text-sm font-bold text-slate-700">
            Beasiswa yang Dipilih
          </Label>
          <div className="grid gap-3">
            {selectedBeasiswa.map((beasiswa) => (
              <div
                key={beasiswa.id}
                className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200 shadow-sm group hover:border-indigo-200 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">
                    #{beasiswa.id}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">
                      {beasiswa.title}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {beasiswa.provider}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  type="button"
                  onClick={() => onRemoveBeasiswa(beasiswa.id)}
                  className="text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg"
                >
                  <X size={16} />
                  <span className="sr-only">Hapus</span>
                </Button>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Personal Documents */}
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-2 pb-2 border-b border-slate-100">
                <UserCheck className="w-4 h-4" />
                Dokumen Pribadi
              </h3>

              <div className="space-y-2">
                <Label
                  htmlFor="ktp"
                  className="text-xs font-bold text-slate-600"
                >
                  Scan KTP (Kartu Tanda Penduduk){" "}
                  <span className="text-red-500">*</span>
                </Label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50/50 hover:border-indigo-200 transition-colors cursor-pointer group bg-slate-50/30">
                  <Upload className="h-8 w-8 text-slate-300 mb-2 group-hover:text-indigo-400 group-hover:scale-110 transition-transform" />
                  <p className="text-xs text-slate-500 font-medium">
                    Klik untuk upload atau drag & drop
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    PDF, JPG, PNG (Max. 2MB)
                  </p>
                  <Input
                    id="ktp"
                    type="file"
                    className="hidden"
                    {...register("ktp", { required: true })}
                  />
                </div>
                {errors.ktp && (
                  <span className="text-xs text-red-500 font-medium flex items-center gap-1">
                    <AlertCircle size={10} /> Dokumen wajib diupload
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="kk"
                  className="text-xs font-bold text-slate-600"
                >
                  Scan Kartu Keluarga <span className="text-red-500">*</span>
                </Label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50/50 hover:border-indigo-200 transition-colors cursor-pointer group bg-slate-50/30">
                  <Upload className="h-8 w-8 text-slate-300 mb-2 group-hover:text-indigo-400 group-hover:scale-110 transition-transform" />
                  <p className="text-xs text-slate-500 font-medium">
                    Klik untuk upload atau drag & drop
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    PDF, JPG, PNG (Max. 2MB)
                  </p>
                  <Input
                    id="kk"
                    type="file"
                    className="hidden"
                    {...register("kk", { required: true })}
                  />
                </div>
                {errors.kk && (
                  <span className="text-xs text-red-500 font-medium flex items-center gap-1">
                    <AlertCircle size={10} /> Dokumen wajib diupload
                  </span>
                )}
              </div>
            </div>

            {/* Academic Documents */}
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-2 pb-2 border-b border-slate-100">
                <BookOpen className="w-4 h-4" />
                Dokumen Akademik
              </h3>

              <div className="space-y-2">
                <Label
                  htmlFor="transkrip"
                  className="text-xs font-bold text-slate-600"
                >
                  Transkrip Nilai Terakhir{" "}
                  <span className="text-red-500">*</span>
                </Label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50/50 hover:border-indigo-200 transition-colors cursor-pointer group bg-slate-50/30">
                  <Upload className="h-8 w-8 text-slate-300 mb-2 group-hover:text-indigo-400 group-hover:scale-110 transition-transform" />
                  <p className="text-xs text-slate-500 font-medium">
                    Klik untuk upload atau drag & drop
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    PDF only (Max. 5MB)
                  </p>
                  <Input
                    id="transkrip"
                    type="file"
                    className="hidden"
                    {...register("transkrip", { required: true })}
                  />
                </div>
                {errors.transkrip && (
                  <span className="text-xs text-red-500 font-medium flex items-center gap-1">
                    <AlertCircle size={10} /> Dokumen wajib diupload
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="other_docs"
                  className="text-xs font-bold text-slate-600"
                >
                  Dokumen Pendukung Lainnya
                </Label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50/50 hover:border-indigo-200 transition-colors cursor-pointer group bg-slate-50/30">
                  <Upload className="h-8 w-8 text-slate-300 mb-2 group-hover:text-indigo-400 group-hover:scale-110 transition-transform" />
                  <p className="text-xs text-slate-500 font-medium">
                    Sertifikat, Surat Rekomendasi, dll.
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Zip/PDF (Max. 10MB)
                  </p>
                  <Input
                    id="other_docs"
                    type="file"
                    className="hidden"
                    {...register("other_docs")}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-xs font-bold text-slate-600">
              Catatan Tambahan (Opsional)
            </Label>
            <Textarea
              id="notes"
              placeholder="Tuliskan catatan tambahan jika ada..."
              className="min-h-[80px] text-sm resize-none bg-slate-50 border-slate-200 focus:border-indigo-300 focus:ring-indigo-100"
              {...register("notes")}
            />
          </div>

          <div className="pt-4 flex justify-end">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 h-11 rounded-xl shadow-lg shadow-indigo-200 transition-all hover:translate-y-[-2px]"
            >
              {isSubmitting ? (
                <>Processing...</>
              ) : (
                <>
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Ajukan Lamaran Beasiswa
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
