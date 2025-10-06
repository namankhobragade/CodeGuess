import Link from "next/link";
import { Button } from "../ui/button";
import { UserNav } from "../auth/UserNav";
import { Gamepad2, LayoutDashboard, User } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
            <Gamepad2 className="h-7 w-7 text-primary"/>
            <span className="text-xl font-bold tracking-tight font-headline">CodeGuess</span>
        </Link>
        <nav className="hidden md:flex items-center gap-4">
            <Button variant="ghost" asChild>
                <Link href="/leaderboard">
                    <LayoutDashboard className="h-4 w-4 mr-2"/>
                    Leaderboard
                </Link>
            </Button>
            <Button variant="ghost" asChild>
                <Link href="/profile">
                    <User className="h-4 w-4 mr-2"/>
                    Profile
                </Link>
            </Button>
        </nav>
        <UserNav />
      </div>
    </header>
  );
}
