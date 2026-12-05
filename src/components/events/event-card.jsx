"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, ImageOff, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatEventDate } from "@/lib/format";

export default function EventCard({ event }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Card className="flex h-full flex-col gap-0 overflow-hidden py-0">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        {imageFailed ? (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <ImageOff size={32} />
          </div>
        ) : (
          <img
            src={event.thumbnail}
            alt={event.title}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover"
            onError={() => setImageFailed(true)}
          />
        )}
        <Badge className="absolute left-3 top-3">{event.eventType}</Badge>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="line-clamp-2 min-h-14 text-lg font-semibold leading-snug">
          {event.title}
        </h3>

        <div className="space-y-1.5 text-sm text-muted-foreground">
          <p className="flex items-center gap-2">
            <MapPin size={16} className="shrink-0" />
            <span className="line-clamp-1">{event.location}</span>
          </p>
          <p className="flex items-center gap-2">
            <CalendarDays size={16} className="shrink-0" />
            <span>{formatEventDate(event.eventDate)}</span>
          </p>
        </div>

        <Button asChild className="mt-auto w-full">
          <Link href={`/events/${event._id}`}>View Event</Link>
        </Button>
      </div>
    </Card>
  );
}