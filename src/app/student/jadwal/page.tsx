"use client";

import { useState, useMemo } from "react";
import { Download, BookMarked, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useStudentJadwal, StudentJadwalDetailDialog } from "@/features/jadwal-seminar";
import { JadwalCalendar, JadwalList } from "@/features/jadwal-seminar";
import type { JadwalSeminar } from "@/features/jadwal-seminar/types";
import type { JadwalMahasiswa } from "@/features/jadwal-seminar/types/student";

// ==================
// JWT UTILITY
// ==================

/**
 * Decode JWT token to get user ID
 * NOTE: In production, consider using a validated JWT library
 */
function getStudentIdFromToken(): number {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (!token) return 1; // Default fallback ID

  try {
    // Simple base64 decode for JWT payload (second part)
    const payload = token.split(".")[1];
    const decoded = JSON.parse(atob(payload));
    return decoded.id || 1; // Return ID from token or fallback
  } catch (error) {
    console.error("Failed to decode token:", error);
    return 1; // Fallback ID
  }
}

// ==================
// MAIN PAGE COMPONENT
// ==================

export default function JadwalSeminarPage() {
  // Get student ID from JWT token
  const studentId = useMemo(() => getStudentIdFromToken(), []);

  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJadwal, setSelectedJadwal] = useState<JadwalMahasiswa | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Fetch student schedule data
  const { data: jadwalData, isLoading } = useStudentJadwal({
    idMahasiswa: studentId,
    id_mahasiswa: studentId,
  });

  // Extract data array from API response
  const jadwalList: JadwalMahasiswa[] = jadwalData?.data || [];

  // Filter schedules by search query
  const filteredJadwal = jadwalList.filter((jadwal) => {
    if (searchQuery === "") return true;

    const query = searchQuery.toLowerCase();
    return (
      jadwal.namaMatakuliah?.toLowerCase().includes(query) ||
      jadwal.topikKuliah?.toLowerCase().includes(query) ||
      jadwal.kodeJadwal?.toLowerCase().includes(query) ||
      jadwal.namaDosen?.toLowerCase().includes(query) ||
      jadwal.namaLokasi?.toLowerCase().includes(query)
    );
  });

  // Sort by date and time
  const sortedJadwal = [...filteredJadwal].sort((a, b) => {
    const dateA = new Date(`${a.tanggal.split('T')[0]}T${a.jamMulai}`);
    const dateB = new Date(`${b.tanggal.split('T')[0]}T${b.jamMulai}`);
    return dateA.getTime() - dateB.getTime();
  });

  // Transform to seminar format for calendar/list components
  const seminarsForComponents: JadwalSeminar[] = sortedJadwal.map((j) => {
    // Extract date part only (before T) and combine with time
    const datePart = j.tanggal.split('T')[0];
    const jadwalDateTime = `${datePart}T${j.jamMulai}`;
    return {
      idTugasAkhirSeminar: j.idJadwal,
      idJudulTugasAkhir: j.idBlok,
      jenis: j.jenisKuliah.toLowerCase().includes("praktikum")
        ? "usulan"
        : "hasil",
      ruangan: j.namaLokasi,
      jadwal: jadwalDateTime,
      status: j.status === 1 ? "scheduled" : "pending",
      namaMahasiswa: "",
      nim: "",
      judul: j.topikKuliah || j.namaMatakuliah,
    };
  });

  const handleEventClick = (jadwal: JadwalMahasiswa) => {
    setSelectedJadwal(jadwal);
    setIsDetailModalOpen(true);
  };

  const handleDownload = () => {
    toast.success("Mengunduh jadwal...");
  };

  return (
    <div className="min-h-screen bg-[#fafbfc] px-4 py-4">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
            Jadwal Kuliah
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full ring-1 ring-indigo-100">
              <BookMarked size={12} />
              Portal Mahasiswa
            </span>
          </h1>
          <p className="text-sm font-medium text-slate-400">
            Lihat jadwal kuliah dan praktikum Anda
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={handleDownload}
            className="border-slate-100 text-slate-600 font-bold text-xs rounded-xl h-10 gap-2 hover:bg-slate-50 transition-all"
          >
            <Download size={14} />
            Unduh Jadwal
          </Button>
        </div>
      </div>

      {/* Controls Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm mb-4">
        <div className="flex items-center gap-2">
          <div className="relative w-64">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={16}
            />
            <Input
              placeholder="Cari matakuliah, dosen, atau ruangan..."
              className="pl-9 h-10 bg-slate-50 border-none rounded-xl focus-visible:ring-indigo-600/20 text-sm font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hidden md:block">
            {selectedDate.toLocaleDateString("id-ID", {
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Calendar */}
        <div className="lg:col-span-12 xl:col-span-8 space-y-6">
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000">
            <JadwalCalendar
              seminars={seminarsForComponents}
              onEventClick={(seminar) => {
                // Find the actual jadwal object
                const jadwal = sortedJadwal.find(
                  (j) => j.idJadwal === seminar.idTugasAkhirSeminar
                );
                if (jadwal) handleEventClick(jadwal);
              }}
              onDateSelect={setSelectedDate}
              variant="mahasiswa"
            />
          </div>
        </div>

        {/* Right Column: Upcoming Schedules */}
        <div className="lg:col-span-12 xl:col-span-4 space-y-6">
          <div
            className="animate-in fade-in slide-in-from-right-6 duration-1000"
            style={{ animationDelay: "300ms" }}
          >
            <JadwalList
              seminars={seminarsForComponents}
              isLoading={isLoading}
              onEventClick={(seminar) => {
                // Find the actual jadwal object
                const jadwal = sortedJadwal.find(
                  (j) => j.idJadwal === seminar.idTugasAkhirSeminar
                );
                if (jadwal) handleEventClick(jadwal);
              }}
              selectedDate={selectedDate}
              variant="mahasiswa"
            />
          </div>
        </div>
      </div>

      {/* Detail Dialog */}
      <StudentJadwalDetailDialog
        open={isDetailModalOpen}
        onOpenChange={setIsDetailModalOpen}
        jadwal={selectedJadwal}
      />
    </div>
  );
}
