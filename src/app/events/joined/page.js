"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import RequireAuth from "@/components/auth/require-auth";
import PageHeading from "@/components/page-heading";
import EventCard from "@/components/events/event-card";
import EventCardSkeleton from "@/components/events/event-card-skeleton";
import { apiPrivate } from "@/lib/api";

function JoinedEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    apiPrivate("/api/joins/mine")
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
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageHeading
        title="Joined Events"
        subtitle="The events you have signed up for, soonest first."
      />

      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <EventCardSkeleton key={index} />
          ))}
        </div>
      ) : error ? (
        <p className="rounded-lg border border-destructive/40 p-6 text-center text-destructive">
          {error}
        </p>
      ) : events.length === 0 ? (
        <div className="rounded-lg border border-dashed p-10 text-center">
          <p className="text-lg font-medium">You have not joined any event yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Pick an event that matters to you and be part of it.
          </p>
          <Button asChild className="mt-4">
            <Link href="/events">Browse Upcoming Events</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function JoinedEventsPage() {
  return (
    <RequireAuth>
      <JoinedEvents />
    </RequireAuth>
  );
}