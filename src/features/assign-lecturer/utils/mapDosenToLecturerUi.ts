import type { Dosen, LecturerUi } from "../types";

export function mapDosenToLecturerUi(d: Dosen): LecturerUi {
  const seed = d.nip || String(d.idDosen);

  const avatar =
    d.foto && /^https?:\/\//.test(d.foto)
      ? d.foto
      : `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(seed)}`;

  return {
    id: String(d.idDosen),
    name: d.namaDosen,
    title: d.jabatanStruktural,
    department: d.lokasiKantor,
    activeCourses: 0,
    totalCredits: 0,
    rating: 0,
    avatar,
    status: d.penjadwalanStatus ? "Aktif" : "Cuti",
  };
}

