// src/components/ui/ClientNavbar.js
"use client";

import Navbar from "@/components/ui/Navbar";

export default function ClientNavbar() {
  return (
    <SessionProvider>
      <Navbar />
    </SessionProvider>
  );
}