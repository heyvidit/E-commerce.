// components/layout/Layout.tsx

import React from "react";
import Sidebar from "@/components/ui/sidebar"; // Adjust this path to your sidebar component
import Navbar from "@/components/layout/Navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-neutral-950 text-white">
      {/* Sidebar on the left */}
      <aside className="w-64 border-r border-neutral-800">
        <Sidebar />
      </aside>

      {/* Right side: Navbar at top + content below */}
      <div className="flex-1 flex flex-col">
        <header>
          <Navbar />
        </header>

        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
