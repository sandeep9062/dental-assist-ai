"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { UserDetailContext } from "@/context/UserDetailContext";

export type UserDetails = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "clinic_staff" | "user";
  credits: number;
  image?: string | null;
};

const Provider = ({ children }: { children: React.ReactNode }) => {
  const [userDetail, setUserDetail] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // The JWT is in an httpOnly cookie, so the browser can't read it and must
  // not verify it. The server verifies it and returns the user.
  const loadUser = useCallback(async (signal?: AbortSignal) => {
    try {
      const res = await axios.get<UserDetails>("/api/users/me", {
        withCredentials: true,
        signal,
      });
      setUserDetail(res.data);
    } catch (error) {
      if (axios.isCancel(error)) return;
      // 401 simply means "not logged in"
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        setUserDetail(null);
      } else {
        console.error("Failed to load user:", error);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadUser(controller.signal);
    return () => controller.abort();
  }, [loadUser]);

  const signOut = useCallback(async () => {
    try {
      const res = await axios.get("/api/auth/signout", { withCredentials: true });
      if (res.data.success) {
        setUserDetail(null);
        toast.success("Signed out successfully");
        router.push("/sign-in");
        router.refresh();
      }
    } catch (error) {
      console.error("Failed to sign out:", error);
      toast.error("Failed to sign out. Please try again.");
    }
  }, []);

  const value = useMemo(
    () => ({ userDetail, setUserDetail, loading, refreshUser: loadUser, signOut }),
    [userDetail, loading, loadUser, signOut],
  );

  return (
    <UserDetailContext.Provider value={value}>
      {children}
    </UserDetailContext.Provider>
  );
};

export default Provider;
