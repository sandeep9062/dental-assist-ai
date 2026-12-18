import React from "react";
import Image from "next/image";
import Link from "next/link";

const AppHeader = () => {
  const menuOptions = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "History", path: "/history" },
    { id: 3, name: "Pricing", path: "/pricing" },
    { id: 4, name: "Profile", path: "/profile" },
  ];

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white shadow-md border-b border-[#F07832]">
      <Link href="/" className="flex items-center gap-2.5">
        <div className="size-8 rounded-full bg-[#F07832] shadow-sm" />
        {/* span, not h1: the page already has one h1 */}
        <span className="text-lg font-bold tracking-tight text-slate-700 md:text-2xl dark:text-slate-200">
          PearlDesk
        </span>
      </Link>

      <nav className="hidden md:flex space-x-6">
        {menuOptions.map((option) => (
          <Link
            key={option.id}
            href={option.path}
            className="text-[#F07832] hover:bg-[#F07832] hover:text-white hover:font-bold cursor-pointer text-base font-medium transition-colors"
          >
            {option.name}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default AppHeader;
