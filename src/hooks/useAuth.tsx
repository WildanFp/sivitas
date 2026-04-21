"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
    email: string;
    name: string;
    role: "mahasiswa" | "dosen" | "pegawai" | "admin";
}

interface AuthContextType {
    user: User | null;
    setUser: (user: User | null) => void;
    isAuthenticated: boolean;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        window.location.href = "/login";
    };

    const value = {
        user,
        setUser: (u: User | null) => {
            setUser(u);
            if (u) {
                localStorage.setItem("user", JSON.stringify(u));
            } else {
                localStorage.removeItem("user");
            }
        },
        isAuthenticated: !!user,
        logout,
    };

    return <AuthContext.Provider value={value}> {children} </AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
