import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GithubIcon, XIcon } from "@/components/social-icons";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Upcoming Events" },
  { href: "/login", label: "Login" },
  { href: "/register", label: "Register" },
];

const memberLinks = [
  { href: "/events/create", label: "Create an Event" },
  { href: "/events/manage", label: "Manage Events" },
  { href: "/events/joined", label: "Joined Events" },
];

const socialClass =
  "flex size-9 items-center justify-center rounded-full bg-emerald-900 text-emerald-100 transition-colors hover:bg-emerald-800";

const linkClass = "text-sm text-emerald-200/80 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="mt-16 bg-emerald-950 text-emerald-100">
      <div className="mx-auto max-w-6xl px-4">
        <div className="-translate-y-1/2 rounded-2xl bg-primary px-6 py-8 text-primary-foreground shadow-lg sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-10">
          <div>
            <h2 className="text-2xl font-semibold">
              Be the reason someone smiles this winter.
            </h2>
            <p className="mt-1 text-sm opacity-90">
              Find a drive near you and join your neighbours this weekend.
            </p>
          </div>
          <Button asChild variant="secondary" className="mt-4 sm:mt-0">
            <Link href="/events">Browse Upcoming Events</Link>
          </Button>
        </div>

        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <p className="text-2xl font-semibold text-white">Shohayota</p>
            <p className="text-sm text-emerald-200/80">
              A community platform where neighbours organise and join social
              service events, from winter clothes drives to plantation days.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Shohayota on X"
                className={socialClass}
              >
                <XIcon className="size-4" />
              </a>
              <a
                href="https://github.com/Maruf-183"
                target="_blank"
                rel="noreferrer"
                aria-label="Shohayota on GitHub"
                className={socialClass}
              >
                <GithubIcon className="size-4" />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-white">Explore</h3>
            <ul className="space-y-2">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-white">For Members</h3>
            <ul className="space-y-2">
              {memberLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-white">Contact</h3>
            <ul className="space-y-2 text-sm text-emerald-200/80">
              <li>Dhaka, Bangladesh</li>
              <li>hello@shohayota.org</li>
              <li>Open to volunteers of every age</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-emerald-900 py-6 text-center text-sm text-emerald-200/70">
          © {new Date().getFullYear()} Shohayota. All rights reserved.
        </div>
      </div>
    </footer>
  );
}