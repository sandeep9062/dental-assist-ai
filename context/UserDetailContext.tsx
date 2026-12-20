"use client";

import { createContext, useState } from "react";

interface UserDetail {
  name: string;
  phone?: string;
  email?: string;
  role?: string;
  imageUrl?: string | null;
}

export const UserDetailContext = createContext<any>(undefined);

export function UserDetailProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [userDetail, setUserDetail] = useState<UserDetail>({
    name: "",
    email: "",
  });

  return (
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      {children}
    </UserDetailContext.Provider>
  );
}
