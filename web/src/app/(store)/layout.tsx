"use client";

import React from "react";
import { StorefrontNavbar } from "@/components/storefront/navigation/StorefrontNavbar";
import { StorefrontFooter } from "@/components/storefront/navigation/StorefrontFooter";
import { LazyGSAPAnimator } from "@/components/motion/LazyGSAPAnimator";

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FDF9F1] text-[#2A1E17]">
      <StorefrontNavbar />
      <div className="flex-1">{children}</div>
      <StorefrontFooter />
      <LazyGSAPAnimator />
    </div>
  );
}
