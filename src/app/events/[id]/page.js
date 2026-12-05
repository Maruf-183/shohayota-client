"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  ImageOff,
  MapPin,
  User,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import JoinEventButton from "@/components/events/join-event-button";
import { apiPublic } from "@/lib/api";
import { formatEventDate } from "@/lib/format";

function InfoRow({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-3">
      <Icon size={18} className="mt-0.5 shrink-0 text-primary" />
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          {label}
        </p>
        <p className="break-words font-medium">{children}</p>
      </div>
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <Skeleton className="aspect-[16/9] w-full rounded-xl" />
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-9 w-3/4" />
        <Skeleton className="h-24 w-full" />
      </div>
      <Skeleton className="h-80 w-full rounded-xl" />
    </div>
  );
}

function EventDetailsContent() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [ended, setEnded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    apiPublic(`/api/events/${id}`)
      .then((data) => {
        if (cancelled) return;
        setEvent(data);
        setEnded(new Date(data.eventDate) <= new Date());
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
  }, [id]);

  if (loading) {
    return <DetailsSkeleton />;
  }

  if (error || !event) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="text-lg font-medium">{error || "Event not found."}</p>
        <Button asChild className="mt-4">
          <Link href="/events">Back to Upcoming Events</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link
        href="/events"
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft size={16} />
        Back to events
      </Link>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="aspect-[16/9] overflow-hidden rounded-xl bg-muted">
            {imageFailed ? (
              <div className="flex h-full items-center justify-center text-muted-foreground">
                <ImageOff size={40} />
              </div>
            ) : (
              <img
                src={event.thumbnail}
                alt={event.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
                onError={() => setImageFailed(true)}
              />
            )}
          </div>

          <div className="space-y-3">
            <Badge>{event.eventType}</Badge>
            <h1 className="text-3xl font-semibold tracking-tight">{event.title}</h1>
            <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
              {event.description}
            </p>
          </div>
        </div>

        <aside>
          <Card className="sticky top-24 gap-5 p-6">
            <InfoRow icon={CalendarDays} label="When">
              {formatEventDate(event.eventDate)}
            </InfoRow>
            <InfoRow icon={MapPin} label="Where">
              {event.location}
            </InfoRow>
            <InfoRow icon={User} label="Organised by">
              {event.organizerName}
            </InfoRow>
            <InfoRow icon={Users} label="Volunteers joined">
              {event.joinedCount}
            </InfoRow>

            <JoinEventButton
              eventId={event._id}
              ended={ended}
              onJoined={() =>
                setEvent((prev) => ({ ...prev, joinedCount: prev.joinedCount + 1 }))
              }
            />
            {ended && (
              <p className="text-center text-sm text-muted-foreground">
                This event has already taken place.
              </p>
            )}
          </Card>
        </aside>
      </div>
    </div>
  );
}

export default function EventDetailsPage() {
  return (
    <Suspense fallback={<DetailsSkeleton />}>
      <EventDetailsContent />
    </Suspense>
  );
}