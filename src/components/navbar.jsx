"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  CalendarCheck,
  ClipboardList,
  Menu,
  Plus,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ThemeToggle from "@/components/theme-toggle";
import { authClient } from "@/lib/auth-client";

const memberLinks = [
  { href: "/events/create", label: "Create Event", icon: Plus },
  { href: "/events/manage", label: "Manage Events", icon: ClipboardList },
  { href: "/events/joined", label: "Joined Events", icon: CalendarCheck },
];

const linkClass =
  "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";

function UserAvatar({ user }) {
  return (
    <Avatar className="size-9">
      <AvatarImage src={user.image || undefined} alt={user.name} />
      <AvatarFallback>{user.name?.charAt(0).toUpperCase() || "U"}</AvatarFallback>
    </Avatar>
  );
}

export default function Navbar() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const user = session?.user;

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    await authClient.signOut();
    toast.success("You have been logged out.");
    closeMenu();
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-2xl font-semibold tracking-tight text-primary">
          Shohayota
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/events" className={linkClass}>
            Upcoming Events
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <div className="hidden items-center gap-3 md:flex">
            {isPending ? (
              <Skeleton className="h-9 w-28 rounded-full" />
            ) : user ? (
              <>
                <DropdownMenu>
                  <div className="group relative">
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        aria-label="Open profile menu"
                      >
                        <UserAvatar user={user} />
                      </button>
                    </DropdownMenuTrigger>
                    <span className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background opacity-0 transition-opacity group-hover:opacity-100">
                      {user.name}
                    </span>
                  </div>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <p className="truncate text-sm font-medium">{user.name}</p>
                      <p className="truncate text-xs font-normal text-muted-foreground">
                        {user.email}
                      </p>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {memberLinks.map(({ href, label, icon: Icon }) => (
                      <DropdownMenuItem key={href} asChild>
                        <Link href={href}>
                          <Icon size={16} />
                          {label}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button variant="outline" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <Button asChild>
                <Link href="/login">Login</Link>
              </Button>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t bg-background md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            <Link href="/events" className={`${linkClass} py-2`} onClick={closeMenu}>
              Upcoming Events
            </Link>

            {user &&
              memberLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`${linkClass} py-2`}
                  onClick={closeMenu}
                >
                  {label}
                </Link>
              ))}

            <div className="pt-2">
              {isPending ? null : user ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <UserAvatar user={user} />
                    <span className="truncate text-sm font-medium">{user.name}</span>
                  </div>
                  <Button variant="outline" onClick={handleLogout}>
                    Logout
                  </Button>
                </div>
              ) : (
                <Button asChild className="w-full">
                  <Link href="/login" onClick={closeMenu}>
                    Login
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}