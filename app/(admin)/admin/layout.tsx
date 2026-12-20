import React from "react";
import AdminSidebar from "./_components/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-7xl md:flex md:gap-8 md:px-6 md:py-10">
      <AdminSidebar />
      <main className="min-w-0 flex-1 space-y-8 px-4 py-6 md:px-0 md:py-0">
        {children}
      </main>
    </div>
  );
}
