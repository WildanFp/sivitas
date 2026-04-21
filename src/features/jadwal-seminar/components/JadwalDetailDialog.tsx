"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, Clock, Calendar, MapPin, User, Save } from "lucide-react";
import { JadwalSeminar } from "../types";
import { useSeminarDetail, useUpdateSeminarStatus } from "../hooks/useJadwalSeminar";
import { toast } from "sonner";

interface JadwalDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  seminarId: number | null;
}

const getTypeBadge = (jenis: string) => {
  switch (jenis) {
    case "usulan":
      return (
        <Badge className="bg-indigo-50 text-indigo-600 border border-indigo-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Seminar Usulan
        </Badge>
      );
    case "hasil":
      return (
        <Badge className="bg-purple-50 text-purple-600 border border-purple-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Seminar Hasil
        </Badge>
      );
    default:
      return (
        <Badge className="font-bold text-[10px] px-2.5 py-0.5 rounded-md">
          {jenis}
        </Badge>
      );
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "scheduled":
      return (
        <Badge className="bg-blue-50 text-blue-600 border border-blue-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Terjadwal
        </Badge>
      );
    case "completed":
      return (
        <Badge className="bg-green-50 text-green-600 border border-green-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Selesai
        </Badge>
      );
    case "pending":
      return (
        <Badge className="bg-orange-50 text-orange-600 border border-orange-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Pending
        </Badge>
      );
    case "submitted":
      return (
        <Badge className="bg-yellow-50 text-yellow-600 border border-yellow-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Diajukan
        </Badge>
      );
    case "approved":
      return (
        <Badge className="bg-teal-50 text-teal-600 border border-teal-100 font-bold text-[10px] px-2.5 py-0.5 rounded-md shadow-none">
          Disetujui
        </Badge>
      );
    default:
      return (
        <Badge className="font-bold text-[10px] px-2.5 py-0.5 rounded-md">
          {status}
        </Badge>
      );
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export function JadwalDetailDialog({
  open,
  onOpenChange,
  seminarId,
}: JadwalDetailDialogProps) {
  // Local state for status selection
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [isStatusChanged, setIsStatusChanged] = useState(false);

  // Reset status when seminar changes
  useEffect(() => {
    if (seminarId) {
      setSelectedStatus(""); // Will be set after data loads
      setIsStatusChanged(false);
    }
  }, [seminarId]);

  // Fetch seminar detail with dosen info (only when modal is open and seminarId exists)
  const { data: seminarDetail, isLoading: detailLoading } = useSeminarDetail(seminarId || 0);

  // Update status when detail data loads
  useEffect(() => {
    if (seminarDetail?.data?.status) {
      setSelectedStatus(seminarDetail.data.status);
      setIsStatusChanged(false);
    }
  }, [seminarDetail]);

  // Status update mutation
  const updateMutation = useUpdateSeminarStatus();

  // Use detailed data if available
  const seminarData = seminarDetail?.data;

  const handleStatusChange = async () => {
    if (!seminarId || !isStatusChanged || !selectedStatus) return;

    try {
      await updateMutation.mutateAsync({
        id: seminarId,
        status: selectedStatus as any,
      });
      toast.success("Status seminar berhasil diperbarui");
      onOpenChange(false); // Close modal on success
    } catch (error) {
      console.error("Failed to update seminar status:", error);
      toast.error("Gagal memperbarui status seminar");
    }
  };

  if (!seminarId) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] rounded-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader className="space-y-1 shrink-0">
          <DialogTitle className="text-lg font-semibold text-slate-800">
            Detail Seminar
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            Informasi lengkap mengenai jadwal seminar tugas akhir.
          </DialogDescription>
        </DialogHeader>

        {detailLoading ? (
          <div className="flex-1 flex items-center justify-center py-12">
            <div className="animate-spin h-8 w-8 border-2 border-slate-300 border-t-slate-600 rounded-full" />
          </div>
        ) : seminarData ? (
          <>
            <div className="flex-1 overflow-y-auto py-4">
              <div className="space-y-5">
                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                  {getTypeBadge(seminarData.jenis)}
                  {getStatusBadge(seminarData.status)}
                </div>

                {/* NIM & Nama */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      NIM
                    </Label>
                    <div className="h-10 px-3 flex items-center rounded-xl border border-slate-200 bg-slate-50">
                      <span className="text-sm font-semibold text-slate-800">
                        {seminarData.nim || '-'}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Nama Mahasiswa
                    </Label>
                    <div className="h-10 px-3 flex items-center rounded-xl border border-slate-200 bg-slate-50">
                      <span className="text-sm font-semibold text-slate-800 truncate">
                        {seminarData.namaMahasiswa || '-'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Judul */}
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Judul Tugas Akhir
                  </Label>
                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
                    <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                      {seminarData.judul || '-'}
                    </p>
                  </div>
                </div>

                {/* Jadwal & Ruangan */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Jadwal
                    </Label>
                    <div className="h-10 px-3 flex items-center rounded-xl border border-slate-200 bg-slate-50">
                      <Calendar size={16} className="text-slate-400 mr-2 shrink-0" />
                      <span className="text-sm font-semibold text-slate-800 truncate">
                        {formatDate(seminarData.jadwal)}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Ruangan
                    </Label>
                    <div className="h-10 px-3 flex items-center rounded-xl border border-slate-200 bg-slate-50">
                      <MapPin size={16} className="text-slate-400 mr-2 shrink-0" />
                      <span className="text-sm font-semibold text-slate-800">
                        {seminarData.ruangan || '-'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sumber Dana (if exists) */}
                {seminarData.sumberDana && (
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Sumber Dana
                    </Label>
                    <div className="p-3 rounded-xl border border-slate-200 bg-slate-50">
                      <p className="text-sm font-semibold text-slate-800">
                        {seminarData.sumberDana}
                      </p>
                    </div>
                  </div>
                )}

                {/* Tim Dosen Section */}
                {(seminarData.namaPembimbing1 || seminarData.namaPembimbing2 ||
                  seminarData.namaPenelaah || seminarData.namaWakilKomisi ||
                  seminarData.namaPembimbingAkademik) && (
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Tim Dosen
                    </Label>
                    <div className="space-y-2">
                      {seminarData.namaPembimbing1 && (
                        <div className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 bg-indigo-50/50">
                          <User size={16} className="text-indigo-600" />
                          <div>
                            <p className="text-[10px] text-slate-500 font-semibold">Pembimbing 1</p>
                            <p className="text-sm font-semibold text-slate-800">{seminarData.namaPembimbing1}</p>
                          </div>
                        </div>
                      )}
                      {seminarData.namaPembimbing2 && (
                        <div className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 bg-indigo-50/50">
                          <User size={16} className="text-indigo-600" />
                          <div>
                            <p className="text-[10px] text-slate-500 font-semibold">Pembimbing 2</p>
                            <p className="text-sm font-semibold text-slate-800">{seminarData.namaPembimbing2}</p>
                          </div>
                        </div>
                      )}
                      {seminarData.namaPenelaah && (
                        <div className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 bg-purple-50/50">
                          <CheckCircle size={16} className="text-purple-600" />
                          <div>
                            <p className="text-[10px] text-slate-500 font-semibold">Penelaah</p>
                            <p className="text-sm font-semibold text-slate-800">{seminarData.namaPenelaah}</p>
                          </div>
                        </div>
                      )}
                      {seminarData.namaWakilKomisi && (
                        <div className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 bg-purple-50/50">
                          <CheckCircle size={16} className="text-purple-600" />
                          <div>
                            <p className="text-[10px] text-slate-500 font-semibold">Wakil Komisi</p>
                            <p className="text-sm font-semibold text-slate-800">{seminarData.namaWakilKomisi}</p>
                          </div>
                        </div>
                      )}
                      {seminarData.namaPembimbingAkademik && (
                        <div className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 bg-teal-50/50">
                          <Clock size={16} className="text-teal-600" />
                          <div>
                            <p className="text-[10px] text-slate-500 font-semibold">Pembimbing Akademik</p>
                            <p className="text-sm font-semibold text-slate-800">{seminarData.namaPembimbingAkademik}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Ubah Status Section */}
                <div className="space-y-3 pt-4 border-t border-slate-200">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Ubah Status
                  </Label>
                  <Select
                    value={selectedStatus}
                    onValueChange={(value) => {
                      setSelectedStatus(value);
                      setIsStatusChanged(value !== seminarData.status);
                    }}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Pilih status baru" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="submitted">Diajukan</SelectItem>
                      <SelectItem value="approved">Disetujui</SelectItem>
                      <SelectItem value="scheduled">Terjadwal</SelectItem>
                      <SelectItem value="completed">Selesai</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* DialogFooter */}
            <DialogFooter className="flex gap-3 shrink-0 pt-4 border-t">
              <Button
                onClick={() => onOpenChange(false)}
                variant="ghost"
                disabled={updateMutation.isPending}
              >
                Tutup
              </Button>
              <Button
                onClick={handleStatusChange}
                disabled={!isStatusChanged || updateMutation.isPending}
                className="bg-indigo-600 hover:bg-indigo-700 rounded-xl h-10 font-bold text-xs shadow-sm shadow-indigo-100"
              >
                {updateMutation.isPending ? (
                  <>
                    <div className="animate-spin h-4 w-4 border-2 border-white/20 border-t-white rounded-full mr-2" />
                    Menyimpan...
                  </>
                ) : (
                  <>
                    <Save size={16} className="mr-2" />
                    Simpan Perubahan
                  </>
                )}
              </Button>
            </DialogFooter>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
