export interface TugasAkhirBiodata {
    idTugasAkhirBiodata?: number;
    idMahasiswa?: number;
    fullName?: string | null;
    gender?: "laki-laki" | "perempuan" | null;
    birthPlace?: string | null;
    birthDate?: string | null;
    originAddress?: string | null;
    scientificActivities?: string | null;
    selfDevelopmentActivities?: string | null;
    awards?: string | null;
    sdName?: string | null;
    sdGradYear?: string | null;
    smpName?: string | null;
    smpGradYear?: string | null;
    hsName?: string | null;
    hsGradYear?: string | null;
    universityName?: string | null;
    universityGradYear?: string | null;
    createdAt?: string;
    updatedAt?: string;
}

export interface UpdateBiodataBody {
    fullName?: string | null;
    gender?: "laki-laki" | "perempuan" | null;
    birthPlace?: string | null;
    birthDate?: string | null;
    originAddress?: string | null;
    scientificActivities?: string | null;
    selfDevelopmentActivities?: string | null;
    awards?: string | null;
    sdName?: string | null;
    sdGradYear?: string | null;
    smpName?: string | null;
    smpGradYear?: string | null;
    hsName?: string | null;
    hsGradYear?: string | null;
    universityName?: string | null;
    universityGradYear?: string | null;
}
