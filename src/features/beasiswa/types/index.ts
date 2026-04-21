export interface Beasiswa {
  id: string;
  title: string;
  provider: string;
  deadline: string;
  status: "Open" | "Closed" | "Coming Soon";
  description: string;
  imageUrl?: string;
  category: "Prestasi" | "Bantuan" | "Ikatan Dinas" | "Lainnya";
  // New detailed fields
  minSks: number;
  minIpk: number;
  semesterStart: number;
  semesterEnd: number;
  registrationRequirement: string[];
  startDate: string;
  endDate: string;
  isActive: boolean;
  organizer: string;
}

export interface BeasiswaResponse {
  result: string;
  detail: string;
  code: number;
  data: Beasiswa[];
}

export interface BeasiswaParams {
  limit?: number;
  page?: number;
}
