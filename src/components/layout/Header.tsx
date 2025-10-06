import Link from "next/link";
import { UserNav } from "../auth/UserNav";
import { Gamepad2 } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
            <Gamepad2 className="h-7 w-7 text-primary"/>
            <span className="text-xl font-bold tracking-tight font-headline">CodeGuess</span>
        </Link>
        <UserNav />
      </div>
    </header>
  );
}
