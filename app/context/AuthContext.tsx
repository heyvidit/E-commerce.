"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";

type User = {
  email: string;
  role: "admin" | "user";
};

type LoginData = {
  email: string;
  password: string;
  role: "admin" | "user";
};

type RegisterData = {
  email: string;
  password: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (data: LoginData) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  register: (data: RegisterData) => Promise<{ success: boolean; message?: string }>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Simulated database using localStorage
const USERS_KEY = "users_db";
const CURRENT_USER_KEY = "current_user";
const ADMIN_CREDENTIALS = { email: "admin@example.com", password: "admin123" };

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Load user from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedUser = localStorage.getItem(CURRENT_USER_KEY);
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const getUsersFromStorage = (): RegisterData[] => {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  };

  const saveUsersToStorage = (users: RegisterData[]) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  };

  const saveCurrentUser = (user: User | null) => {
    if (user) localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(CURRENT_USER_KEY);
  };

  const login = async ({ email, password, role }: LoginData) => {
    // Admin login
    if (role === "admin") {
      if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        const adminUser: User = { email, role };
        setUser(adminUser);
        saveCurrentUser(adminUser);
        router.push("/admin"); // Redirect admin to /admin
        return { success: true };
      } else if (email !== ADMIN_CREDENTIALS.email) {
        return { success: false, message: "Admin not found, try user login" };
      } else {
        return { success: false, message: "Invalid admin credentials" };
      }
    }

    // User login
    const users = getUsersFromStorage();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return { success: false, message: "User not found or wrong password" };

    const normalUser: User = { email, role };
    setUser(normalUser);
    saveCurrentUser(normalUser);
    router.push("/"); // Redirect normal user to home
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    saveCurrentUser(null);
    router.push("/login"); // Redirect to login page after logout
  };

  const register = async ({ email, password }: RegisterData) => {
    const users = getUsersFromStorage();
    const exists = users.find((u) => u.email === email);
    if (exists) return { success: false, message: "User already exists" };

    const newUsers = [...users, { email, password }];
    saveUsersToStorage(newUsers);
    return { success: true };
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
