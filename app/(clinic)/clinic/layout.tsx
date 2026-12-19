import React from "react";
import ClinicSidebar from "./_components/ClinicSidebar";

// TODO: protect /clinic in your middleware and check the user has a clinic role.
export default function ClinicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-7xl md:flex md:gap-8 md:px-6 md:py-10">
      <ClinicSidebar />
      <main className="min-w-0 flex-1 space-y-8 px-4 py-6 md:px-0 md:py-0">
        {children}
      </main>
    </div>
  );
}
