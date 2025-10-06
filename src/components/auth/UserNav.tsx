
"use client";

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
import { LogOut, User as UserIcon, LayoutDashboard, Trophy } from "lucide-react";
import placeholderImages from "@/lib/placeholder-images.json";
import { useAuth } from "@/contexts/AuthContext";

export function UserNav() {
  const { user, login, logout } = useAuth();
  const userAvatar = placeholderImages.placeholderImages.find(p => p.id === "user-avatar")?.imageUrl || "https://picsum.photos/seed/1/40/40";
  
  const handleLogin = () => {
    login({
        name: "Alex Doe",
        email: "alex.doe@example.com",
        avatar: userAvatar,
    });
  };


  if (!user) {
    return (
      <Button onClick={handleLogin} size="lg">
        <GoogleIcon className="mr-2 h-4 w-4" />
        Login with Google
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full">
          <Avatar className="h-10 w-10 border-2 border-primary/50">
            <AvatarImage src={user.avatar} alt="User Avatar" data-ai-hint="avatar person"/>
            <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <Link href="/dashboard" passHref>
             <DropdownMenuItem>
                <LayoutDashboard className="mr-2 h-4 w-4" />
                <span>Dashboard</span>
            </DropdownMenuItem>
          </Link>
          <Link href="/profile" passHref>
             <DropdownMenuItem>
                <UserIcon className="mr-2 h-4 w-4" />
                <span>Profile</span>
            </DropdownMenuItem>
          </Link>
          <Link href="/leaderboard" passHref>
             <DropdownMenuItem>
                <Trophy className="mr-2 h-4 w-4" />
                <span>Leaderboard</span>
            </DropdownMenuItem>
          </Link>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={logout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
