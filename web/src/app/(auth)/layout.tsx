"use client";

import React from "react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FDF9F1] px-6 py-12 text-[#2A1E17]">
      <div className="mb-8 text-center">
        <Link href="/" className="font-serif text-3xl font-bold tracking-tight text-[#971739]">
          Cake Planet
        </Link>
        <p className="mt-1 text-xs font-bold uppercase tracking-[0.08em] text-[#786557]">
          Customer &amp; Staff Sign In
        </p>
      </div>
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
