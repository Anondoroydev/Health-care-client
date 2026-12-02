"use client";

import type { UserInfo } from "@/types/user.interface";
import { HeartPulse, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface NovaCareNavbarProps {
  isAuthenticated: boolean;
  dashboardRoute: string;
  userInfo: UserInfo | null;
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Specialists", href: "/specialists" },
  { label: "Services", href: "/services" },
  { label: "Telehealth", href: "/telehealth" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function NovaCareNavbar({ isAuthenticated, dashboardRoute, userInfo }: NovaCareNavbarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const loginHref = isAuthenticated ? dashboardRoute : "/login";
  const loginLabel = isAuthenticated ? "Dashboard" : "Login";

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#112A2E] text-white shadow-sm">
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" aria-label="NovaCare Health home" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400"><HeartPulse className="h-5 w-5" /></span>
          <span className="whitespace-nowrap text-sm font-bold tracking-tight sm:text-base">NovaCare <span className="font-medium text-slate-300">Health</span></span>
        </Link>

        <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 lg:flex">
          {navLinks.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined} className={`relative whitespace-nowrap px-3 py-6 text-[13px] font-medium transition-colors ${active ? "text-white" : "text-slate-300 hover:text-white"}`}>
              {link.label}
              {active && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[#10B981]" />}
            </Link>;
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <Button asChild variant="ghost" className="text-slate-200 hover:bg-white/10 hover:text-white"><Link href={loginHref}>{loginLabel}</Link></Button>
          <Button asChild className="rounded-full bg-[#10B981] px-5 font-semibold text-white shadow-[0_5px_16px_rgba(16,185,129,0.22)] hover:bg-emerald-600"><Link href="/consultation">Book Appointment</Link></Button>
        </div>

        <Button type="button" variant="ghost" size="icon" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="text-white hover:bg-white/10 lg:hidden">
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {menuOpen && <div className="border-t border-white/10 bg-[#112A2E] px-4 pb-4 pt-2 lg:hidden">
        <nav aria-label="Mobile main navigation" className="flex flex-col">
          {navLinks.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} aria-current={active ? "page" : undefined} className={`rounded-lg px-3 py-2.5 text-sm font-medium ${active ? "bg-emerald-500/15 text-emerald-200" : "text-slate-200 hover:bg-white/10 hover:text-white"}`}>{link.label}</Link>;
          })}
        </nav>
        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
          <Button asChild variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"><Link href={loginHref} onClick={() => setMenuOpen(false)}>{loginLabel}</Link></Button>
          <Button asChild className="bg-[#10B981] text-white hover:bg-emerald-600"><Link href="/consultation" onClick={() => setMenuOpen(false)}>Book Appointment</Link></Button>
        </div>
      </div>}
      {isAuthenticated && userInfo && <span className="sr-only">Signed in as {userInfo.name}</span>}
    </header>
  );
}
