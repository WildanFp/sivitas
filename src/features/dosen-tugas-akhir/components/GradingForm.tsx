'use client';

import { useState, useMemo } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { Save, X, AlertCircle } from 'lucide-react';
import type { FormNilai } from '../types/dosenTugasAkhir';

interface GradingFormProps {
    seminarId: number;
    formType: 'form9a' | 'form9b' | 'form11' | 'form17b' | 'form18' | 'form19';
    formTitle: string;
    initialData?: FormNilai;
    onSuccess?: () => void;
    onCancel?: () => void;
    isLoading?: boolean;
}

const FORM_CONFIGS: Record<string, { title: string; fields: Array<{ key: string; label: string; max?: number; unit?: string }> }> = {
    'form9a': {
        title: 'Form Penilaian 9A (Sempro - Pembimbing)',
        fields: [
            { key: 'sikap', label: 'Sikap', max: 100, unit: 'skor' },
            { key: 'penyajian', label: 'Penyajian', max: 100, unit: 'skor' },
            { key: 'kemampuan', label: 'Kemampuan', max: 100, unit: 'skor' },
            { key: 'penguasaan', label: 'Penguasaan', max: 100, unit: 'skor' },
        ],
    },
    'form9b': {
        title: 'Form Penilaian 9B (Sempro - Penelaah/Wakil Komisi)',
        fields: [
            { key: 'sikap', label: 'Sikap', max: 100, unit: 'skor' },
            { key: 'penyajian', label: 'Penyajian', max: 100, unit: 'skor' },
            { key: 'formatPenulisan', label: 'Format Penulisan', max: 100, unit: 'skor' },
            { key: 'tataTulisBahasa', label: 'Tata Tulis Bahasa', max: 100, unit: 'skor' },
        ],
    },
    'form11': {
        title: 'Form Penilaian 11 (Sempro - Pembimbing Akademik)',
        fields: [
            { key: 'judul', label: 'Judul', max: 20 },
            { key: 'pendahuluanLatar', label: 'Pendahuluan Latar Belakang', max: 20 },
            { key: 'pendahuluanTujuan', label: 'Pendahuluan Tujuan', max: 20 },
            { key: 'tinjauanKerangka', label: 'Tinjauan Kerangka Teori', max: 20 },
            { key: 'tinjauanHipotesis', label: 'Tinjauan Hipotesis', max: 20 },
            { key: 'metodeMateri', label: 'Metode Materi', max: 20 },
            { key: 'metodeKetepatan', label: 'Metode Ketepatan', max: 20 },
            { key: 'metodeBatasan', label: 'Metode Batasan', max: 20 },
            { key: 'metodeStatistik', label: 'Metode Statistik', max: 20 },
        ],
    },
    'form17b': {
        title: 'Form Penilaian 17B (Semhas - Penelaah/Wakil Komisi)',
        fields: [
            { key: 'sikap', label: 'Sikap', max: 100 },
            { key: 'penyajian', label: 'Penyajian', max: 100 },
            { key: 'formatPenulisan', label: 'Format Penulisan', max: 100 },
            { key: 'tataTulisBahasa', label: 'Tata Tulis Bahasa', max: 100 },
        ],
    },
    'form18': {
        title: 'Form Penilaian 18 (Semhas - Pembimbing)',
        fields: [
            { key: 'sikap', label: 'Sikap', max: 100 },
            { key: 'penyajian', label: 'Penyajian', max: 100 },
            { key: 'kemampuan', label: 'Kemampuan', max: 100 },
            { key: 'penguasaan', label: 'Penguasaan', max: 100 },
        ],
    },
    'form19': {
        title: 'Form Penilaian 19 (Semhas - Pembimbing Akademik)',
        fields: [
            { key: 'judul', label: 'Judul', max: 20 },
            { key: 'abstrak', label: 'Abstrak', max: 20 },
            { key: 'pendahuluanLatar', label: 'Pendahuluan Latar Belakang', max: 20 },
            { key: 'pendahuluanTujuan', label: 'Pendahuluan Tujuan', max: 20 },
            { key: 'pendahuluanHipotesis', label: 'Pendahuluan Hipotesis', max: 20 },
            { key: 'metodeMateri', label: 'Metode Materi', max: 20 },
            { key: 'metodeKetepatan', label: 'Metode Ketepatan', max: 20 },
            { key: 'metodeBatasan', label: 'Metode Batasan', max: 20 },
            { key: 'metodeStatistik', label: 'Metode Statistik', max: 20 },
            { key: 'hasilRingkas', label: 'Hasil Ringkas', max: 20 },
            { key: 'hasilPenyajian', label: 'Hasil Penyajian', max: 20 },
            { key: 'hasilGambar', label: 'Hasil Gambar', max: 20 },
            { key: 'pembahasanMasalah', label: 'Pembahasan Masalah', max: 20 },
            { key: 'pembahasanKebulatan', label: 'Pembahasan Kebulatan', max: 20 },
            { key: 'pembahasanKeterbatasan', label: 'Pembahasan Keterbatasan', max: 20 },
            { key: 'pembahasanBukti', label: 'Pembahasan Bukti', max: 20 },
            { key: 'daftarPustaka', label: 'Daftar Pustaka', max: 20 },
            { key: 'tataBahasa', label: 'Tata Bahasa', max: 20 },
            { key: 'ketepatanWaktu', label: 'Ketepatan Waktu', max: 20 },
        ],
    },
};

export function GradingForm({ seminarId, formType, formTitle, initialData, onSuccess, onCancel, isLoading: initialLoading }: GradingFormProps) {
    const [formData, setFormData] = useState<Record<string, any>>(initialData || {});
    const [errors, setErrors] = useState<Record<string, string>>({});
    const qc = useQueryClient();

    const config = FORM_CONFIGS[formType];

    const submitMutation = useMutation({
        mutationFn: async (payload: any) => {
            const response = await fetch('/api/dosen/tugas-akhir/submit-grade', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            if (!response.ok) throw new Error('Failed to submit grade');
            return response.json();
        },
        onSuccess: () => {
            toast.success('Nilai berhasil disimpan');
            qc.invalidateQueries({ queryKey: ['seminars'] });
            onSuccess?.();
            onCancel?.();
        },
        onError: (err: any) => {
            toast.error(err.message || 'Gagal menyimpan nilai');
        }
    });

    const totals = useMemo(() => {
        let sum = 0;
        let count = 0;
        config.fields.forEach(f => {
            if (f.max && f.max > 0) {
                const val = parseFloat(formData[f.key]) || 0;
                sum += val;
                count++;
            }
        });
        
        return {
            total: sum,
            average: count > 0 ? (sum / count).toFixed(2) : 0
        };
    }, [formData, config.fields]);

    const handleInputChange = (key: string, value: string) => {
        setFormData(prev => ({ ...prev, [key]: value }));
        if (errors[key]) {
            const newErrors = { ...errors };
            delete newErrors[key];
            setErrors(newErrors);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const newErrors: Record<string, string> = {};
        config.fields.forEach(f => {
            const val = formData[f.key];
            if (val === undefined || val === null || val === '') {
                newErrors[f.key] = 'Wajib diisi';
            } else {
                const num = parseFloat(val);
                if (isNaN(num)) newErrors[f.key] = 'Harus angka';
                else if (f.max && num > f.max) newErrors[f.key] = `Max ${f.max}`;
                else if (num < 0) newErrors[f.key] = 'Min 0';
            }
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        submitMutation.mutate({
            idSeminar: seminarId,
            formType,
            scores: formData,
            total: totals.total,
            average: totals.average
        });
    };

    if (initialLoading) {
        return (
            <Card>
                <CardHeader><Skeleton className="h-8 w-1/2" /></CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-50/50">
                <CardTitle className="text-lg font-bold">{formTitle || config.title}</CardTitle>
                <Button variant="ghost" size="icon" onClick={onCancel}>
                    <X className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                        {config.fields.map(field => (
                            <div key={field.key} className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <Label htmlFor={field.key} className="text-sm font-medium">
                                        {field.label}
                                    </Label>
                                    {field.max && (
                                        <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                                            Max: {field.max}
                                        </span>
                                    )}
                                </div>
                                <div className="relative">
                                    <Input
                                        id={field.key}
                                        type="number"
                                        step="0.01"
                                        placeholder="0"
                                        value={formData[field.key] || ''}
                                        onChange={(e) => handleInputChange(field.key, e.target.value)}
                                        className={cn(
                                            "transition-all",
                                            errors[field.key] ? "border-red-500 bg-red-50/30" : "focus:ring-indigo-400"
                                        )}
                                    />
                                    {field.unit && (
                                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                                            {field.unit}
                                        </span>
                                    )}
                                </div>
                                {errors[field.key] && (
                                    <p className="text-[10px] text-red-500 font-medium flex items-center gap-1">
                                        <AlertCircle className="h-3 w-3" /> {errors[field.key]}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100/50">
                        <div className="flex justify-around items-center">
                            <div className="text-center">
                                <p className="text-[10px] text-indigo-500 uppercase font-bold tracking-wider mb-1">Total Skor</p>
                                <p className="text-2xl font-black text-indigo-700">{totals.total}</p>
                            </div>
                            <div className="w-px h-10 bg-indigo-200/50" />
                            <div className="text-center">
                                <p className="text-[10px] text-indigo-500 uppercase font-bold tracking-wider mb-1">Rata-rata</p>
                                <p className="text-2xl font-black text-indigo-700">{totals.average}</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t">
                        <Button type="button" variant="outline" onClick={onCancel} disabled={submitMutation.isPending}>
                            Batal
                        </Button>
                        <Button 
                            type="submit" 
                            disabled={submitMutation.isPending}
                            className="bg-indigo-600 hover:bg-indigo-700 min-w-[140px]"
                        >
                            {submitMutation.isPending ? (
                                <span className="flex items-center gap-2">
                                    <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                    Menyimpan...
                                </span>
                            ) : (
                                <span className="flex items-center gap-2">
                                    <Save className="h-4 w-4" />
                                    Simpan Nilai
                                </span>
                            )}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
