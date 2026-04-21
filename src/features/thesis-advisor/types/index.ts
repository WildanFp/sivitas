export interface AssignPAData {
    idMahasiswa: number;
    idDosenPa: number;
}

export interface DeletePAData {
    idMahasiswa: string | number;
}

export interface DefaultResponse {
    result: string;
    detail: string;
    path: string;
    date: string;
    code: number;
    version: string;
}
