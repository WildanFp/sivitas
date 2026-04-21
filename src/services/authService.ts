import axiosInstance from "./axiosInstance";

export interface LoginRequest {
    email: string;
    password?: string;
    remember?: boolean;
}

export interface LoginResponse {
    email: string;
    accessToken: string;
    rememberToken?: string;
}

export const authService = {
    login: async (data: LoginRequest): Promise<LoginResponse> => {
        // This will route to /api/auth/login which next.config rewrites to backend
        const response = await axiosInstance.post<{ data: LoginResponse }>("/auth/login", data);
        return response.data.data;
    },

    logout: async (): Promise<void> => {
        await axiosInstance.post("/auth/logout");
    },

    verify: async (): Promise<any> => {
        const response = await axiosInstance.get("/auth/verify");
        return response.data.data;
    },
};
