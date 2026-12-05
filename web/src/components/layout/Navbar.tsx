"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plane, Compass, Heart, Bell, Briefcase, User as UserIcon, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthModalStore, useCurrentUserQuery, useLogout } from "@/features/auth";
import { cn } from "cn";

export function Navbar() {
  const pathname = usePathname();
  const { openLoginModal } = useAuthModalStore();
  const { data: user } = useCurrentUserQuery();
  const { mutate: logout } = useLogout();

  const navLinks = [
    { href: "/flights", label: "Flights", icon: Plane },
    { href: "/explore", label: "Explore", icon: Compass },
    { href: "/trips", label: "Trips", icon: Briefcase },
    { href: "/saved", label: "Saved", icon: Heart },
    { href: "/price-alerts", label: "Price Alerts", icon: Bell },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 font-heading font-extrabold text-xl text-foreground">
          <div className="size-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-xs">
            <Plane className="size-5 rotate-45" />
          </div>
          <span>
            Shifa<span className="text-primary">Travels</span>
          </span>
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold transition-all",
                  isActive
                    ? "bg-primary/10 text-primary font-bold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                )}
              >
                <Icon className="size-3.5" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Auth / Account Controls */}
        <div className="flex items-center gap-2">
          {user ? (
            <div className="flex items-center gap-3">
              <Link
                href="/account"
                className="flex items-center gap-2 py-1.5 px-3 rounded-full hover:bg-muted/60 transition-colors"
              >
                <div className="size-7 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">
                  {user.full_name?.charAt(0) || user.email.charAt(0).toUpperCase()}
                </div>
                <span className="text-xs font-semibold text-foreground hidden sm:inline max-w-28 truncate">
                  {user.full_name || user.email.split("@")[0]}
                </span>
              </Link>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={() => logout()}
                title="Sign out"
                className="text-muted-foreground hover:text-destructive"
              >
                <LogOut className="size-3.5" />
              </Button>
            </div>
          ) : (
            <Button
              size="sm"
              variant="outline"
              onClick={() => openLoginModal(pathname)}
              className="font-bold gap-1.5 rounded-full"
            >
              <UserIcon className="size-3.5" />
              <span>Sign in</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
