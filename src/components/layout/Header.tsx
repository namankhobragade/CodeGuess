import Link from "next/link";
import { UserNav } from "../auth/UserNav";
import { Gamepad2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
            <Gamepad2 className="h-8 w-8 text-primary"/>
            <span className={cn("text-2xl font-extrabold tracking-tight font-headline")}>CodeGuess</span>
        </Link>
        <UserNav />
      </div>
    </header>
  );
}
