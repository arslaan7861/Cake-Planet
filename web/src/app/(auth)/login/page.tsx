"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <Card className="shadow-xl">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Sign In to Cake Planet</CardTitle>
        <CardDescription>
          View your cake orders, saved addresses, and reminder dates.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-[#453429]">
            Phone Number or Email
          </label>
          <Input placeholder="e.g. +91 98200 12345" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-[#453429]">
            Password or OTP
          </label>
          <Input type="password" placeholder="••••••••" />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-3">
        <Button className="w-full" size="lg">
          Sign In
        </Button>
        <Link href="/" className="text-xs text-[#786557] hover:text-[#971739] text-center">
          ← Back to Store
        </Link>
      </CardFooter>
    </Card>
  );
}
