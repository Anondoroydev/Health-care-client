"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell } from "lucide-react";

export default function NotificationDropdown({ dark = false }: { dark?: boolean }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={dark ? "ghost" : "outline"}
          size="icon"
          className={dark ? "relative text-white hover:bg-white/10 hover:text-white" : "relative"}
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel>Notifications</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <p className="px-3 py-5 text-center text-sm text-muted-foreground">
          Notifications are not available yet.
        </p>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
