import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-emerald-900 bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url(https://images.pexels.com/photos/5029859/pexels-photo-5029859.jpeg?auto=compress&cs=tinysrgb&w=1260)",
      }}
    >
      <div className="absolute inset-0 bg-emerald-950/70" />
      <div className="relative mx-auto flex min-h-[560px] max-w-6xl flex-col justify-center px-4 py-20">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-emerald-200">
          Community service, organised together
        </p>
        <h1 className="max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
          Show up for your neighbourhood this winter.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-emerald-100/90">
          Find clothes drives, plantation days and clean-ups near you, or start
          one yourself and let your community join in.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            asChild
            size="lg"
            className="bg-white text-emerald-900 hover:bg-emerald-50"
          >
            <Link href="/events">Browse Upcoming Events</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="/events/create">Create an Event</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}