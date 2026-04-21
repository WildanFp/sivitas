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
import { Loader2, User, Briefcase, MapPin, Phone } from "lucide-react";
import { useEmployeeDetail } from "../hooks/useEmployee";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";

interface EmployeeDetailDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    employeeId: number | null;
}

export function EmployeeDetailDialog({
    open,
    onOpenChange,
    employeeId,
}: EmployeeDetailDialogProps) {
    const { data, isLoading, isError } = useEmployeeDetail(employeeId);
    const employee = data?.data;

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
                    <DialogTitle>Detail Pegawai</DialogTitle>
                    <DialogDescription>
                        Informasi lengkap data pegawai
                    </DialogDescription>
                </DialogHeader>

                {isLoading ? (
                    <div className="flex flex-col items-center justify-center p-12 space-y-4">
                        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
                        <p className="text-sm text-slate-500">Memuat data pegawai...</p>
                    </div>
                ) : isError || !employee ? (
                    <div className="flex flex-col items-center justify-center p-12 text-center space-y-2">
                        <div className="h-12 w-12 rounded-full bg-red-50 flex items-center justify-center text-red-500 mb-2">
                            <User size={24} />
                        </div>
                        <h3 className="font-semibold text-slate-900">Gagal memuat data</h3>
                        <p className="text-sm text-slate-500">
                            Terjadi kesalahan saat mengambil data pegawai. Silakan coba lagi.
                        </p>
                    </div>
                ) : (
                    <ScrollArea className="flex-1">
                        <div className="p-6 pt-2 space-y-8">
                            {/* Header Section */}
                            <div className="flex flex-col md:flex-row gap-6 items-start">
                                <Avatar className="h-24 w-24 ring-4 ring-slate-50 shrink-0">
                                    <AvatarImage src={employee.foto || undefined} alt={employee.namaPegawai} />
                                    <AvatarFallback className="bg-linear-to-br from-indigo-500 to-pink-500 text-white text-2xl font-bold">
                                        {getInitials(employee.namaPegawai)}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="space-y-2 flex-1">
                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900">{employee.namaPegawai}</h2>
                                        <p className="text-slate-500 font-medium">{employee.jabatanStruktural}</p>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        <Badge variant="secondary" className="font-medium">
                                            NIP: {employee.noIndukPegawai}
                                        </Badge>
                                        <Badge variant="outline" className={employee.status === 1 ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-50 text-slate-700 border-slate-200"}>
                                            {employee.status === 1 ? "Aktif" : "Tidak Aktif"}
                                        </Badge>
                                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                            {employee.namaJenisKepegawaian || "-"}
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
                                        <span className="font-medium text-slate-900">{employee.nik}</span>

                                        <span className="text-slate-500">Jenis Kelamin</span>
                                        <span className="font-medium text-slate-900">
                                            {employee.jenisKelamin === "L" ? "Laki-laki" : "Perempuan"}
                                        </span>

                                        <span className="text-slate-500">Tempat, Tgl Lahir</span>
                                        <span className="font-medium text-slate-900">
                                            {employee.tempatLahir}, {formatDate(employee.tanggalLahir)}
                                        </span>

                                        <span className="text-slate-500">Agama</span>
                                        <span className="font-medium text-slate-900">
                                            {employee.namaAgama || "-"}
                                        </span>

                                        <span className="text-slate-500">Kewarganegaraan</span>
                                        <span className="font-medium text-slate-900">{employee.kewarganegaraan}</span>

                                        <span className="text-slate-500">Status Pernikahan</span>
                                        <span className="font-medium text-slate-900">
                                            {employee.namaStatusPernikahan || "-"}
                                        </span>
                                    </div>
                                </div>

                                {/* Employment Information */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-indigo-600 mb-2">
                                        <Briefcase size={18} />
                                        <h3 className="font-semibold">Kepegawaian</h3>
                                    </div>
                                    <div className="grid grid-cols-[140px_1fr] gap-y-3 text-sm">
                                        <span className="text-slate-500">Jabatan Fungsional</span>
                                        <span className="font-medium text-slate-900">{employee.jabatanFungsional || "-"}</span>

                                        <span className="text-slate-500">Lokasi Kantor</span>
                                        <span className="font-medium text-slate-900">{employee.lokasiKantor}</span>

                                        <span className="text-slate-500">Tanggal Bergabung</span>
                                        <span className="font-medium text-slate-900">{formatDate(employee.tanggalBergabung)}</span>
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
                                        <span className="font-medium text-slate-900">{employee.email}</span>

                                        <span className="text-slate-500">No. Telepon 1</span>
                                        <span className="font-medium text-slate-900">{employee.noTelepon1}</span>

                                        <span className="text-slate-500">No. Telepon 2</span>
                                        <span className="font-medium text-slate-900">{employee.noTelepon2 || "-"}</span>
                                    </div>
                                </div>

                                {/* Address Information */}
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-indigo-600 mb-2">
                                        <MapPin size={18} />
                                        <h3 className="font-semibold">Alamat Domisili</h3>
                                    </div>
                                    <div className="text-sm text-slate-900 space-y-1">
                                        <p className="font-medium">{employee.domisiliJalan}</p>
                                        <p>
                                            RT {employee.domisiliRt} / RW {employee.domisiliRw}
                                        </p>
                                        <p>
                                            {employee.domisiliDusun}, Kel. {employee.domisiliKelurahan}
                                        </p>
                                        <p>
                                            {employee.namaKota}, {employee.namaProvinsi} {employee.domisiliKodepos}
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
