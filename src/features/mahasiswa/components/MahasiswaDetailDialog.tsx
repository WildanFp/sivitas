import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Loader2, User, GraduationCap, MapPin, Phone } from "lucide-react";
import { useMahasiswaDetail } from "../hooks/useMahasiswa";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";

interface MahasiswaDetailDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    mahasiswaId: number | null;
}

export function MahasiswaDetailDialog({
    open,
    onOpenChange,
    mahasiswaId,
}: MahasiswaDetailDialogProps) {
    const { data, isLoading, isError } = useMahasiswaDetail(mahasiswaId);
    const mahasiswa = data?.data;

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return "-";
        return format(new Date(dateString), "d MMMM yyyy", { locale: idLocale });
    };

    if (!open) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col p-0 overflow-hidden gap-0">
                <DialogHeader className="p-6 pb-2">
                    <DialogTitle>Detail Mahasiswa</DialogTitle>
                    <DialogDescription>
                        Informasi lengkap data mahasiswa
                    </DialogDescription>
                </DialogHeader>

                {isLoading ? (
                    <div className="flex flex-col items-center justify-center p-12 space-y-4">
                        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
                        <p className="text-sm text-slate-500">Memuat data mahasiswa...</p>
                    </div>
                ) : isError || !mahasiswa ? (
                    <div className="flex flex-col items-center justify-center p-12 text-center space-y-2">
                        <div className="h-12 w-12 rounded-full bg-red-50 flex items-center justify-center text-red-500 mb-2">
                            <User size={24} />
                        </div>
                        <h3 className="font-semibold text-slate-900">Gagal memuat data</h3>
                        <p className="text-sm text-slate-500">
                            Terjadi kesalahan saat mengambil data mahasiswa. Silakan coba lagi.
                        </p>
                    </div>
                ) : (
                    <ScrollArea className="flex-1">
                        <div className="p-6 pt-2 space-y-8">
                            {/* Header Section */}
                            <div className="flex flex-col md:flex-row gap-6 items-start">
                                <Avatar className="h-24 w-24 ring-4 ring-slate-50 shrink-0">
                                    <AvatarImage src={mahasiswa.foto || undefined} alt={mahasiswa.namaMahasiswa} />
                                    <AvatarFallback className="bg-linear-to-br from-indigo-500 to-pink-500 text-white text-2xl font-bold">
                                        {getInitials(mahasiswa.namaMahasiswa)}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="space-y-2 flex-1">
                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900">{mahasiswa.namaMahasiswa}</h2>
                                        <p className="text-slate-500 font-medium">Angkatan {mahasiswa.periodePenerimaan}</p>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        <Badge variant="secondary" className="font-medium">
                                            NIM: {mahasiswa.noIndukmahasiswa}
                                        </Badge>
                                        <Badge variant="outline" className={mahasiswa.status === 1 ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-50 text-slate-700 border-slate-200"}>
                                            {mahasiswa.status === 1 ? "Aktif" : "Tidak Aktif"}
                                        </Badge>
                                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                            {mahasiswa.namaJalurpenerimaan || "Jalur Penerimaan"}
                                        </Badge>
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Personal Information */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-indigo-600 mb-2">
                                        <User size={18} />
                                        <h3 className="font-semibold">Informasi Pribadi</h3>
                                    </div>
                                    <div className="grid grid-cols-[140px_1fr] gap-y-3 text-sm">
                                        <span className="text-slate-500">NIK</span>
                                        <span className="font-medium text-slate-900">{mahasiswa.nik}</span>

                                        <span className="text-slate-500">NISN</span>
                                        <span className="font-medium text-slate-900">{mahasiswa.noInduksiswanasional || "-"}</span>

                                        <span className="text-slate-500">Jenis Kelamin</span>
                                        <span className="font-medium text-slate-900">
                                            {mahasiswa.jenisKelamin === "L" || mahasiswa.jenisKelamin === "l" ? "Laki-laki" : "Perempuan"}
                                        </span>

                                        <span className="text-slate-500">Tempat, Tgl Lahir</span>
                                        <span className="font-medium text-slate-900">
                                            {mahasiswa.tempatLahir}, {formatDate(mahasiswa.tanggalLahir)}
                                        </span>

                                        <span className="text-slate-500">Agama</span>
                                        <span className="font-medium text-slate-900">
                                            {mahasiswa.namaAgama || "-"}
                                        </span>

                                        <span className="text-slate-500">Kewarganegaraan</span>
                                        <span className="font-medium text-slate-900">{mahasiswa.kewarganegaraan}</span>
                                    </div>
                                </div>

                                {/* Academic Information */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-indigo-600 mb-2">
                                        <GraduationCap size={18} />
                                        <h3 className="font-semibold">Akademik</h3>
                                    </div>
                                    <div className="grid grid-cols-[140px_1fr] gap-y-3 text-sm">
                                        <span className="text-slate-500">Dosen PA</span>
                                        <span className="font-medium text-slate-900">{mahasiswa.namaDosenpa || "-"}</span>

                                        <span className="text-slate-500">No. Registrasi</span>
                                        <span className="font-medium text-slate-900">{mahasiswa.noRegistrasipenerimaan}</span>

                                        <span className="text-slate-500">Semester</span>
                                        <span className="font-medium text-slate-900">{mahasiswa.semester || "-"}</span>

                                        <span className="text-slate-500">Tahun Akademik</span>
                                        <span className="font-medium text-slate-900">{mahasiswa.tahunAkademik || "-"}</span>
                                    </div>
                                </div>

                                {/* Contact Information */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-indigo-600 mb-2">
                                        <Phone size={18} />
                                        <h3 className="font-semibold">Kontak</h3>
                                    </div>
                                    <div className="grid grid-cols-[140px_1fr] gap-y-3 text-sm">
                                        <span className="text-slate-500">Email</span>
                                        <span className="font-medium text-slate-900">{mahasiswa.email}</span>

                                        <span className="text-slate-500">No. Telepon 1</span>
                                        <span className="font-medium text-slate-900">{mahasiswa.noTelepon1}</span>

                                        <span className="text-slate-500">No. Telepon 2</span>
                                        <span className="font-medium text-slate-900">{mahasiswa.noTelepon2 || "-"}</span>

                                        <span className="text-slate-500">Email Unsoed</span>
                                        <span className="font-medium text-slate-900">{mahasiswa.emailunsoed || "-"}</span>
                                    </div>
                                </div>

                                {/* Address Information */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-indigo-600 mb-2">
                                        <MapPin size={18} />
                                        <h3 className="font-semibold">Alamat Domisili</h3>
                                    </div>
                                    <div className="text-sm text-slate-900 space-y-1">
                                        <p className="font-medium">{mahasiswa.domisiliJalan}</p>
                                        <p>
                                            RT {mahasiswa.domisiliRt} / RW {mahasiswa.domisiliRw}
                                        </p>
                                        <p>
                                            {mahasiswa.domisiliDusun}, Kel. {mahasiswa.domisiliKelurahan}, Kec. {mahasiswa.domisiliKecamatan}
                                        </p>
                                        <p>
                                            {mahasiswa.namaDomisiliKota || mahasiswa.domisiliKota}, {mahasiswa.namaDomisiliProvinsi || mahasiswa.domisiliProvinsi} {mahasiswa.domisiliKodepos}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ScrollArea>
                )}
            </DialogContent>
        </Dialog>
    );
}
