'use client';

import useSWR from "swr";

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  avatarUrl?: string;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function useAuth() {
  const { data, error, isLoading, mutate } = useSWR<{ user: User | null }>(
    "/api/auth/me",
    fetcher
  );

  const login = async (email: string, password: string) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    await mutate();
    return data;
  };

  const register = async (
    email: string,
    password: string,
    name: string,
    role?: string
  ) => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name, role }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    await mutate();
    return data;
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    await mutate({ user: null }, false);
  };

  return {
    user: data?.user,
    isLoading,
    isError: error,
    login,
    register,
    logout,
    mutate,
  };
}
