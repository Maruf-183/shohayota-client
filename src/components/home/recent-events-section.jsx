"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/section-heading";
import EventCard from "@/components/events/event-card";
import EventCardSkeleton from "@/components/events/event-card-skeleton";
import { apiPublic } from "@/lib/api";

export default function RecentEventsSection() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    apiPublic("/api/events/upcoming?limit=6")
      .then((data) => {
        if (!cancelled) setEvents(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="bg-muted/40 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          title="Recent Upcoming Events"
          subtitle="The next events coming up in the community. Pick one and show up."
        />

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <EventCardSkeleton key={index} />
            ))}
          </div>
        ) : error ? (
          <p className="rounded-lg border border-destructive/40 p-6 text-center text-destructive">
            {error}
          </p>
        ) : events.length === 0 ? (
          <div className="rounded-lg border border-dashed p-10 text-center">
            <p className="text-lg font-medium">No upcoming events yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Be the first to organise one for your neighbourhood.
            </p>
            <Button asChild className="mt-4">
              <Link href="/events/create">Create an Event</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/events">View All Events</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}