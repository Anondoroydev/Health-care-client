"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NavSection } from "@/types/dashboard.interface";
import { UserInfo } from "@/types/user.interface";
import { Activity, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import NotificationDropdown from "./NotificationDropdown";
import UserDropdown from "./UserDropdown";

interface DashboardNavbarContentProps {
  userInfo: UserInfo;
  navItems?: NavSection[];
  dashboardHome?: string;
}

const DashboardNavbarContent = ({ userInfo, navItems = [], dashboardHome = "/" }: DashboardNavbarContentProps) => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const links = navItems.flatMap((section) => section.items).filter((item) => item.roles.includes(userInfo.role));
  const isActive = (href: string) => pathname === href || (href !== dashboardHome && href !== "/consultation" && pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#112A2E] text-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 px-4 md:px-6">
        <Link href={dashboardHome} className="flex shrink-0 items-center gap-2.5" aria-label="PH Health Care dashboard home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-white">
            <Activity className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="hidden text-[15px] font-semibold tracking-tight sm:inline">PH Health Care</span>
        </Link>

        <nav aria-label="Dashboard navigation" className="hidden min-w-0 flex-1 items-center justify-center gap-1 overflow-x-auto px-2 lg:flex">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative whitespace-nowrap px-3 py-5 text-[13px] font-medium transition-colors ${
                isActive(item.href) ? "text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              {item.title}
              {isActive(item.href) && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[#10B981] shadow-[0_0_10px_#10B981]" />}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white lg:hidden" aria-label="Open navigation menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="border-white/10 bg-[#112A2E] p-0 text-white">
              <SheetTitle className="border-b border-white/10 px-5 py-5 text-left">PH Health Care</SheetTitle>
              <nav aria-label="Mobile dashboard navigation" className="flex flex-col gap-1 p-3">
                {links.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`rounded-xl px-4 py-3 text-sm font-medium ${isActive(item.href) ? "bg-emerald-500 text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
                  >
                    {item.title}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
          <NotificationDropdown dark />
          <UserDropdown userInfo={userInfo} dark />
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbarContent;
