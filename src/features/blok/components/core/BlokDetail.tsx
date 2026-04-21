import { AkademikBlok, KomponenEvaluasi } from "../../types";
import {
    Calendar as CalendarIcon,
    User,
    BookOpen,
    FileText,
    Link as LinkIcon,
    Clock,
    Users,
    Percent,
    Save,
    Loader2,
    Edit2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { BlokEvaluasiForm } from "../evaluasi/BlokEvaluasiForm";
import { useState, useMemo, useCallback, useEffect } from "react";
import { PersonSelectionModal } from "../shared/PersonSelectionModal";
import { useUpdateBlok, useUpdateKomponenEvaluasi } from "../../hooks/useBlok";
import { useGlobalDosenList, useGlobalPegawaiList } from "@/hooks/useGlobal";
import { useMataKuliahList } from "@/features/mata-kuliah/hooks/useMataKuliah";
import { toast } from "sonner";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
interface BlokDetailProps {
    blok: AkademikBlok;
}

// Sub-components to isolate re-renders during typing
const TotalPblInput = ({ value, onChange }: { value: string, onChange: (v: string) => void }) => {
    const [local, setLocal] = useState(value);
    useEffect(() => { setLocal(value); }, [value]);
    return (
        <input
            type="number"
            value={local ?? 0}
            onChange={(e) => setLocal(e.target.value)}
            onBlur={() => onChange(local)}
            className="w-16 h-8 text-sm font-bold text-slate-900 border-b-2 border-transparent focus:border-indigo-500 bg-transparent outline-none transition-all"
        />
    );
};

const DeskripsiTextarea = ({ value, onChange }: { value: string, onChange: (v: string) => void }) => {
    const [local, setLocal] = useState(value);
    useEffect(() => { setLocal(value); }, [value]);
    return (
        <textarea
            value={local ?? ""}
            onChange={(e) => setLocal(e.target.value)}
            onBlur={() => onChange(local)}
            rows={3}
            placeholder="Masukkan deskripsi blok..."
            className="w-full text-sm text-slate-700 leading-relaxed border-2 border-transparent focus:border-indigo-100 rounded-xl p-2 bg-slate-50/50 outline-none transition-all resize-none hover:bg-slate-50"
        />
    );
};

export function BlokDetail({ blok }: BlokDetailProps) {
    const updateBlokMutation = useUpdateBlok();
    const updateEvalMutation = useUpdateKomponenEvaluasi();

    const { data: mkData } = useMataKuliahList({ limit: 1000 });
    const { data: dosenData, isLoading: loadingDosen } = useGlobalDosenList({ limit: 1000 });
    const { data: pegawaiData, isLoading: loadingPegawai } = useGlobalPegawaiList({ limit: 1000 });

    const [idDosen, setIdDosen] = useState<number>(Number(blok.idDosen));
    const [idsAdmin, setIdsAdmin] = useState<number[]>(
        (blok.idsAdmin || blok.idsPic) ? (blok.idsAdmin || blok.idsPic)!.split(',').map((s: string) => parseInt(s.trim())).filter((n: number) => !isNaN(n)) : []
    );
    const [idsSekretaris, setIdsSekretaris] = useState<number[]>(blok.idsSekretaris ? blok.idsSekretaris.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n)) : []);
    const [totalPbl, setTotalPbl] = useState<string>(String(blok.totalPbl || 0));
    const [deskripsi, setDeskripsi] = useState<string>(blok.deskripsi || "");
    const [tanggalMulai, setTanggalMulai] = useState<string>(blok.tanggalMulai || "");
    const [tanggalSelesai, setTanggalSelesai] = useState<string>(blok.tanggalSelesai || "");
    const [status, setStatus] = useState<number>(blok.status);
    const [semester, setSemester] = useState<number>(blok.semester);
    const [idMatakuliah, setIdMatakuliah] = useState<number>(Number(blok.idMatakuliah));
    const [tahunAkademik, setTahunAkademik] = useState<string>(blok.tahunAkademik);
    const [evaluasiList, setEvaluasiList] = useState<KomponenEvaluasi[]>([]);
    const handleEvaluasiChange = useCallback((list: KomponenEvaluasi[]) => {
        setEvaluasiList(list);
    }, []);

    const selectedMk = useMemo(() => {
        return mkData?.data?.find(mk => mk.idMatakuliah === idMatakuliah);
    }, [mkData, idMatakuliah]);

    const [modalOpen, setModalOpen] = useState<'koordinator' | 'pic' | 'sekretaris' | null>(null);
    const [mkSearchOpen, setMkSearchOpen] = useState(false);
    const [mkSearchQuery, setMkSearchQuery] = useState("");

    const formatDate = (dateString: string | null) => {
        if (!dateString) return "Date";
        try {
            return format(new Date(dateString), "dd MMMM yyyy", { locale: id });
        } catch (e) {
            return dateString;
        }
    };

    const dosenOptions = useMemo(() =>
        dosenData?.data?.map(d => ({ id: d.idDosen, name: d.namaDosen || d.nip, info: d.nip })) || []
        , [dosenData]);

    const pegawaiOptions = useMemo(() =>
        pegawaiData?.data?.map(p => ({ id: p.idPegawai, name: p.namaPegawai || p.noIndukPegawai, info: p.noIndukPegawai })) || []
        , [pegawaiData]);

    const selectedDosenName = useMemo(() =>
        dosenOptions.find(d => d.id === idDosen)?.name || blok.namaDosen || "-"
        , [dosenOptions, idDosen, blok.namaDosen]);

    const selectedPics = useMemo(() => {
        if (idsAdmin.length === 0) return [];
        return idsAdmin.map(id => dosenOptions.find(d => d.id === id)?.name).filter(Boolean) as string[];
    }, [idsAdmin, dosenOptions]);

    const selectedSekretaris = useMemo(() => {
        if (idsSekretaris.length === 0) return [];
        return idsSekretaris.map(id => pegawaiOptions.find(p => p.id === id)?.name).filter(Boolean) as string[];
    }, [idsSekretaris, pegawaiOptions]);

    const handleSaveAll = async () => {
        const totalBobot = evaluasiList.reduce((sum, item) => sum + Number(item.bobot || 0), 0);
        const isEvalValid = Math.abs(totalBobot - 100) < 0.1;

        if (!isEvalValid && evaluasiList.length > 0) {
            toast.error("Total bobot harus 100%");
            return;
        }

        try {
            // Update Blok - Sertakan field wajib lainnya dari data asli 'blok'
            await updateBlokMutation.mutateAsync({
                id: blok.idBlok,
                payload: {
                    ...blok,
                    idDosen,
                    idsAdmin,
                    idsSekretaris,
                    totalPbl: Number(totalPbl),
                    deskripsi,
                    tanggalMulai,
                    tanggalSelesai,
                    status,
                    semester,
                    idMatakuliah,
                    tahunAkademik,
                } as any
            });

            // Update Evaluations - Sertakan idBlok dan nama komponen
            if (evaluasiList.length > 0) {
                const evalPromises = evaluasiList.map(item =>
                    updateEvalMutation.mutateAsync({
                        id: item.idKomponenevaluasi,
                        idBlok: blok.idBlok,
                        payload: {
                            idBlok: Number(blok.idBlok),
                            komponen: item.komponen,
                            bobot: Number(item.bobot)
                        }
                    })
                );
                await Promise.all(evalPromises);
            }

            toast.success("Seluruh data berhasil disimpan");
            // Optional: Invalidate queries to refresh data
        } catch (error) {
            toast.error("Gagal menyimpan data. Periksa kembali input Anda.");
            console.error(error);
        }
    };

    const isPending = updateBlokMutation.isPending || updateEvalMutation.isPending;

    return (
        <div className="space-y-6">
            {/* Header / Banner */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <Badge variant="outline" className="bg-white text-slate-600 border-slate-200">
                                {blok.kodeBlok}
                            </Badge>
                            <Badge className={blok.status === 1 ? "bg-emerald-500 hover:bg-emerald-600" : "bg-slate-500 hover:bg-slate-600"}>
                                {blok.status === 1 ? "Aktif" : "Tidak Aktif"}
                            </Badge>
                        </div>
                        <Popover open={mkSearchOpen} onOpenChange={setMkSearchOpen}>
                            <PopoverTrigger asChild>
                                <button className="group h-auto p-0 border-none bg-transparent hover:bg-slate-100/50 rounded-xl transition-all focus:ring-0 text-left w-full outline-none flex items-center gap-2 pr-4 min-h-[44px]">
                                    <h2 className="text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                        {selectedMk?.kodeMatakuliah || blok.kodeBlok}
                                        {tahunAkademik ? `-${tahunAkademik}` : ''}
                                        {semester ? `-${semester}` : ''}
                                    </h2>
                                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all border border-slate-200">
                                        <Edit2 size={12} className="text-slate-500" />
                                    </div>
                                </button>
                            </PopoverTrigger>
                            <PopoverContent className="p-0 border-slate-100 shadow-2xl rounded-2xl overflow-hidden w-[400px]" align="start">
                                <Command shouldFilter={false}>
                                    <CommandInput
                                        placeholder="Cari Mata Kuliah (Kode atau Nama)..."
                                        value={mkSearchQuery}
                                        onValueChange={setMkSearchQuery}
                                        className="border-none focus:ring-0 py-3"
                                    />
                                    <CommandList className="max-h-[300px]">
                                        <CommandEmpty className="py-6 text-center text-sm text-slate-400 font-medium">
                                            Mata kuliah tidak ditemukan.
                                        </CommandEmpty>
                                        <CommandGroup className="p-2">
                                            {mkData?.data
                                                ?.filter(mk =>
                                                    mk.namaMatakuliah?.toLowerCase().includes(mkSearchQuery.toLowerCase()) ||
                                                    mk.kodeMatakuliah?.toLowerCase().includes(mkSearchQuery.toLowerCase())
                                                )
                                                .slice(0, 50) // Limit displayed items for performance
                                                .map((mk) => (
                                                    <CommandItem
                                                        key={mk.idMatakuliah}
                                                        value={String(mk.idMatakuliah)}
                                                        onSelect={(val) => {
                                                            setIdMatakuliah(Number(val));
                                                            setMkSearchOpen(false);
                                                            setMkSearchQuery("");
                                                        }}
                                                        className={cn(
                                                            "flex flex-col items-start gap-0.5 p-3 rounded-xl cursor-pointer transition-all mb-1",
                                                            idMatakuliah === mk.idMatakuliah ? "bg-indigo-50 text-indigo-600" : "hover:bg-slate-50"
                                                        )}
                                                    >
                                                        <div className="flex items-center justify-between w-full">
                                                            <span className="font-bold text-sm">{mk.kodeMatakuliah}</span>
                                                            {idMatakuliah === mk.idMatakuliah && (
                                                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                                            )}
                                                        </div>
                                                        <span className={cn(
                                                            "text-xs font-medium",
                                                            idMatakuliah === mk.idMatakuliah ? "text-indigo-400" : "text-slate-400"
                                                        )}>
                                                            {mk.namaMatakuliah}
                                                        </span>
                                                    </CommandItem>
                                                ))}
                                        </CommandGroup>
                                    </CommandList>
                                </Command>
                            </PopoverContent>
                        </Popover>

                        <p className="text-slate-500 font-medium flex items-center gap-2 mt-1 px-1">
                            <BookOpen size={16} className="text-indigo-400" />
                            {selectedMk?.namaMatakuliah || blok.namaMatakuliah || "-"}
                        </p>
                    </div>
                    <div className="text-right space-y-2 flex flex-col items-end">
                        <div className="text-sm text-slate-500 font-medium">Tahun Akademik</div>
                        <Select
                            value={tahunAkademik}
                            onValueChange={setTahunAkademik}
                        >
                            <SelectTrigger className="h-8 w-auto min-w-[100px] border-0 shadow-none bg-transparent hover:bg-slate-100/50 text-lg font-bold text-slate-900 rounded transition-all focus:ring-0 px-2">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl border-slate-100 shadow-xl">
                                {Array.from({ length: 10 }, (_, i) => {
                                    const year = 2020 + i;
                                    const val = `${year}`;
                                    return (
                                        <SelectItem key={val} value={val} className="text-sm font-bold">
                                            {val}
                                        </SelectItem>
                                    );
                                })}
                            </SelectContent>
                        </Select>
                        <Select
                            value={String(semester)}
                            onValueChange={(val) => setSemester(Number(val))}
                        >
                            <SelectTrigger className="h-8 w-auto min-w-[120px] px-3 bg-emerald-50 border-emerald-100 text-emerald-600 text-sm font-bold rounded-full hover:bg-emerald-100 transition-colors focus:ring-0">
                                <SelectValue placeholder="Pilih Semester" />
                            </SelectTrigger>
                            <SelectContent className="rounded-2xl border-emerald-100 shadow-2xl">
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((s) => (
                                    <SelectItem
                                        key={s}
                                        value={String(s)}
                                        className="text-sm font-bold text-slate-700 focus:bg-emerald-50 focus:text-emerald-600 rounded-lg"
                                    >
                                        Semester {s}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Informasi Umum */}
                <div className="space-y-4">
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
                        Informasi Umum
                    </h3>

                    <div className="grid gap-4">
                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                                <CalendarIcon className="text-indigo-600" size={16} />
                            </div>
                            <div className="flex-1">
                                <div className="text-xs text-slate-500 font-medium uppercase mb-1">Periode</div>
                                <div className="flex items-center gap-2">
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <button className="text-sm font-bold text-slate-900 border-b-2 border-transparent focus:border-indigo-500 bg-transparent outline-none transition-all hover:bg-slate-100 px-1 rounded">
                                                {formatDate(tanggalMulai)}
                                            </button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={tanggalMulai ? new Date(tanggalMulai) : undefined}
                                                onSelect={(date) => setTanggalMulai(date ? format(date, "yyyy-MM-dd") : "")}
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                    <span className="text-slate-400 font-bold">-</span>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <button className="text-sm font-bold text-slate-900 border-b-2 border-transparent focus:border-indigo-500 bg-transparent outline-none transition-all hover:bg-slate-100 px-1 rounded">
                                                {formatDate(tanggalSelesai)}
                                            </button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={tanggalSelesai ? new Date(tanggalSelesai) : undefined}
                                                onSelect={(date) => setTanggalSelesai(date ? format(date, "yyyy-MM-dd") : "")}
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                                <Clock className="text-indigo-600" size={16} />
                            </div>
                            <div className="flex-1">
                                <div className="text-xs text-slate-500 font-medium uppercase mb-1">Total PBL</div>
                                <div className="flex items-center gap-2">
                                    <TotalPblInput value={totalPbl} onChange={setTotalPbl} />
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                                <FileText className="text-indigo-600" size={16} />
                            </div>
                            <div className="flex-1">
                                <div className="text-xs text-slate-500 font-medium uppercase mb-1">Deskripsi</div>
                                <DeskripsiTextarea value={deskripsi} onChange={setDeskripsi} />
                            </div>
                        </div>

                        {blok.linkFolder && (
                            <div className="flex gap-3">
                                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                                    <LinkIcon className="text-indigo-600" size={16} />
                                </div>
                                <div>
                                    <div className="text-xs text-slate-500 font-medium uppercase">Link Folder</div>
                                    <a
                                        href={blok.linkFolder}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm font-semibold text-blue-600 hover:underline break-all"
                                    >
                                        {blok.linkFolder}
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Personil */}
                <div className="space-y-4">
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
                        Personil
                    </h3>

                    <div className="grid gap-4">
                        <div
                            className="flex gap-3 p-3 rounded-2xl transition-all hover:bg-slate-50 cursor-pointer active:scale-95 group border border-transparent hover:border-slate-100"
                            onClick={() => setModalOpen('koordinator')}
                        >
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 group-hover:bg-indigo-100 transition-colors">
                                <User className="text-indigo-600" size={18} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Koordinator (Dosen)</span>
                                <span className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight mt-0.5">
                                    {selectedDosenName}
                                </span>
                            </div>
                        </div>

                        <div
                            className="flex gap-3 p-3 rounded-2xl transition-all hover:bg-slate-50 cursor-pointer active:scale-95 group border border-transparent hover:border-slate-100"
                            onClick={() => setModalOpen('pic')}
                        >
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 group-hover:bg-indigo-100 transition-colors">
                                <Users className="text-indigo-600" size={18} />
                            </div>
                            <div className="flex flex-col flex-1">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">PIC Blok</span>
                                <div className="mt-1.5 space-y-1.5">
                                    {selectedPics.length > 0 ? (
                                        selectedPics.map((name, i) => (
                                            <div key={i} className="flex items-center gap-2 group/item">
                                                <div className="w-1 h-1 rounded-full bg-indigo-300 group-hover/item:bg-indigo-500" />
                                                <span className="text-sm font-bold text-slate-700 leading-tight group-hover:text-indigo-600">
                                                    {name}
                                                </span>
                                            </div>
                                        ))
                                    ) : (
                                        <span className="text-sm font-bold text-slate-400">-</span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div
                            className="flex gap-3 p-3 rounded-2xl transition-all hover:bg-slate-50 cursor-pointer active:scale-95 group border border-transparent hover:border-slate-100"
                            onClick={() => setModalOpen('sekretaris')}
                        >
                            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 group-hover:bg-indigo-100 transition-colors">
                                <Users className="text-indigo-600" size={18} />
                            </div>
                            <div className="flex flex-col flex-1">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sekretaris</span>
                                <div className="mt-1.5 space-y-1.5">
                                    {selectedSekretaris.length > 0 ? (
                                        selectedSekretaris.map((name, i) => (
                                            <div key={i} className="flex items-center gap-2 group/item">
                                                <div className="w-1 h-1 rounded-full bg-indigo-300 group-hover/item:bg-indigo-500" />
                                                <span className="text-sm font-bold text-slate-700 leading-tight group-hover:text-indigo-600">
                                                    {name}
                                                </span>
                                            </div>
                                        ))
                                    ) : (
                                        <span className="text-sm font-bold text-slate-400">-</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Komponen Evaluasi */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div className="space-y-4">
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                            <Percent className="text-indigo-600" size={16} />
                        </div>
                        Komponen Nilai
                    </h3>
                    <div className="pl-0">
                        <BlokEvaluasiForm
                            idBlok={blok.idBlok}
                            hideSubmit={true}
                            onChange={handleEvaluasiChange}
                        />
                    </div>
                </div>
            </div>

            {/* Pindahkan Button */}
            <div className="flex justify-end pt-4">
                <Button
                    onClick={handleSaveAll}
                    disabled={isPending}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-12 px-8 rounded-xl shadow-lg shadow-indigo-100 min-w-[200px]"
                >
                    {isPending ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Menyimpan...
                        </>
                    ) : (
                        <>
                            <Save className="mr-2 h-4 w-4" />
                            Simpan
                        </>
                    )}
                </Button>
            </div>

            {/* Metadata Footer */}
            <div className="pt-6 border-t border-slate-100 flex gap-6 text-xs text-slate-400">
                <div>Created: {formatDate(blok.createdAt)}</div>
                <div>Updated: {formatDate(blok.updatedAt)}</div>
            </div>

            {/* Selection Modals */}
            <PersonSelectionModal
                isOpen={modalOpen === 'koordinator'}
                onClose={() => setModalOpen(null)}
                title="Pilih Koordinator (Dosen)"
                people={dosenOptions}
                selectedIds={[idDosen]}
                onSelect={(ids) => setIdDosen(ids[0] as number)}
                isLoading={loadingDosen}
            />

            <PersonSelectionModal
                isOpen={modalOpen === 'pic'}
                onClose={() => setModalOpen(null)}
                title="Pilih PIC Blok"
                people={dosenOptions}
                selectedIds={idsAdmin}
                onSelect={(ids) => setIdsAdmin(ids as number[])}
                isMultiple={true}
                isLoading={loadingDosen}
            />

            <PersonSelectionModal
                isOpen={modalOpen === 'sekretaris'}
                onClose={() => setModalOpen(null)}
                title="Pilih Sekretaris"
                people={pegawaiOptions}
                selectedIds={idsSekretaris}
                onSelect={(ids) => setIdsSekretaris(ids as number[])}
                isMultiple={true}
                isLoading={loadingPegawai}
            />
        </div>
    );
}
