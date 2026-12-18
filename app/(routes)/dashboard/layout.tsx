import AppHeader from "./_components/AppHeader";
import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-gray-50 text-gray-900 font-sans min-h-screen flex flex-col">
      <AppHeader />
      <main className="flex-1 w-full px-4 sm:px-6 md:px-8 py-6">
        {children}
      </main>
    </div>
  );
}
