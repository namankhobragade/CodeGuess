"use client";

import { useState } from "react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { GoogleIcon } from "../icons/GoogleIcon";
import { LayoutDashboard, LogOut, User } from "lucide-react";
import placeholderImages from "@/lib/placeholder-images.json";

export function UserNav() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const userAvatar = placeholderImages.placeholderImages.find(p => p.id === "user-avatar")?.imageUrl || "https://picsum.photos/seed/1/40/40";

  if (!isLoggedIn) {
    return (
      <Button onClick={() => setIsLoggedIn(true)}>
        <GoogleIcon className="mr-2 h-4 w-4" />
        Login with Google
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarImage src={userAvatar} alt="User Avatar" data-ai-hint="avatar person"/>
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">Alex Doe</p>
            <p className="text-xs leading-none text-muted-foreground">
              alex.doe@example.com
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <Link href="/profile" passHref>
             <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
            </DropdownMenuItem>
          </Link>
          <Link href="/leaderboard" passHref>
             <DropdownMenuItem>
                <LayoutDashboard className="mr-2 h-4 w-4" />
                <span>Leaderboard</span>
            </DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => setIsLoggedIn(false)}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
